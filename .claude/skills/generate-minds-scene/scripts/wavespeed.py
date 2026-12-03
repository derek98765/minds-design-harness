#!/usr/bin/env python3
"""
WaveSpeed AI backend module — generic wrapper around the WaveSpeed v3 API.

Library usage:
    from wavespeed import call, upload, submit, poll

    result = call(model="google/nano-banana-pro",
                  inputs={"prompt": "...", "aspect_ratio": "16:9"})
    print(result["paths"])

CLI usage:
    python wavespeed.py call --model MODEL --inputs JSON_OR_FILE [...]
    python wavespeed.py upload PATH
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import mimetypes
import os
import re
import sys
import time
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

import requests

API_BASE = "https://api.wavespeed.ai/api/v3"
UPLOAD_PATH = "/media/upload/binary"
DEFAULT_OUTPUT_ROOT = Path.home() / ".claude" / "outputs" / "wavespeed"
DEFAULT_TIMEOUT_S = 300
DEFAULT_POLL_INTERVAL_S = 4
SUBMIT_TIMEOUT_S = 60
UPLOAD_TIMEOUT_S = 120
DOWNLOAD_TIMEOUT_S = 300


# ---------------------------------------------------------------------------
# Auth
# ---------------------------------------------------------------------------


def find_api_key() -> str:
    """Lookup order: env var > ~/.wavespeed/api_key > skill config file."""
    env = os.environ.get("WAVESPEED_API_KEY")
    if env:
        return env.strip()
    home_path = Path.home() / ".wavespeed" / "api_key"
    if home_path.is_file():
        return home_path.read_text().strip()
    config_path = Path(__file__).resolve().parent.parent / "config" / "api_key.txt"
    if config_path.is_file():
        key = config_path.read_text().strip()
        if key:
            return key
    sys.exit(
        "ERROR: no WaveSpeed API key found. Set one of:\n"
        "  - WAVESPEED_API_KEY env var\n"
        "  - ~/.wavespeed/api_key\n"
        "Re-run install.sh from the kit to add one."
    )


def _headers(api_key: str, json_body: bool = False) -> dict:
    h = {"Authorization": f"Bearer {api_key}"}
    if json_body:
        h["Content-Type"] = "application/json"
    return h


# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _slugify(text: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9]+", "-", text).strip("-").lower()
    return s or "wavespeed"


def _model_slug(model: str) -> str:
    """`google/nano-banana-pro/edit-ultra` -> `nano-banana-pro-edit-ultra`."""
    tail = model.rsplit("/", 1)[-1] if "/" in model else model
    return _slugify(tail)


def _ext_for_url(url: str, content_type: str | None = None) -> str:
    parsed = urlparse(url)
    suffix = Path(parsed.path).suffix
    if suffix:
        return suffix
    if content_type:
        ext = mimetypes.guess_extension(content_type.split(";")[0].strip())
        if ext:
            return ext
    return ".bin"


def _default_output_dir() -> Path:
    return DEFAULT_OUTPUT_ROOT / dt.date.today().isoformat()


# ---------------------------------------------------------------------------
# API operations
# ---------------------------------------------------------------------------


def upload(path: str | Path, api_key: str | None = None) -> str:
    """Upload a local file, return the WaveSpeed-hosted URL."""
    p = Path(path).expanduser().resolve()
    if not p.is_file():
        raise FileNotFoundError(f"upload: not a file: {p}")
    key = api_key or find_api_key()
    with p.open("rb") as f:
        files = {"file": (p.name, f.read())}
    r = requests.post(
        f"{API_BASE}{UPLOAD_PATH}",
        headers=_headers(key),
        files=files,
        timeout=UPLOAD_TIMEOUT_S,
    )
    r.raise_for_status()
    body = r.json()
    download_url = (body.get("data") or {}).get("download_url")
    if not download_url:
        raise RuntimeError(f"upload: unexpected response: {body}")
    return download_url


def submit(model: str, inputs: dict, api_key: str | None = None) -> str:
    """Submit a job, return the job_id. Does not poll."""
    key = api_key or find_api_key()
    url = f"{API_BASE}/{model.strip('/')}"
    r = requests.post(
        url,
        headers=_headers(key, json_body=True),
        data=json.dumps(inputs),
        timeout=SUBMIT_TIMEOUT_S,
    )
    r.raise_for_status()
    body = r.json()
    if body.get("code") != 200:
        raise RuntimeError(f"submit failed: {body}")
    job_id = (body.get("data") or {}).get("id")
    if not job_id:
        raise RuntimeError(f"submit: no job_id in response: {body}")
    return job_id


def _fetch_status(api_key: str, job_id: str) -> dict:
    r = requests.get(
        f"{API_BASE}/predictions/{job_id}/result",
        headers=_headers(api_key),
        timeout=30,
    )
    r.raise_for_status()
    return (r.json() or {}).get("data", {}) or {}


def _download(url: str, dest: Path) -> None:
    r = requests.get(url, timeout=DOWNLOAD_TIMEOUT_S, stream=True)
    r.raise_for_status()
    dest.parent.mkdir(parents=True, exist_ok=True)
    with dest.open("wb") as f:
        for chunk in r.iter_content(chunk_size=1024 * 64):
            if chunk:
                f.write(chunk)


def _resolve_paths(
    outputs: list[str],
    output_dir: Path,
    basename: str | None,
    model: str,
    job_id: str,
) -> list[Path]:
    """Decide local filenames for each output URL."""
    output_dir = output_dir.expanduser()
    output_dir.mkdir(parents=True, exist_ok=True)
    if basename:
        stem = basename
    else:
        ts = dt.datetime.now().strftime("%H%M%S")
        stem = f"{_model_slug(model)}_{ts}_{job_id[:8]}"
    paths: list[Path] = []
    multi = len(outputs) > 1
    for idx, url in enumerate(outputs, start=1):
        ext = _ext_for_url(url)
        suffix = f"_{idx}" if multi else ""
        paths.append(output_dir / f"{stem}{suffix}{ext}")
    return paths


def poll(
    job_id: str,
    model: str = "",
    output_dir: str | Path | None = None,
    basename: str | None = None,
    timeout_s: int = DEFAULT_TIMEOUT_S,
    poll_interval_s: int = DEFAULT_POLL_INTERVAL_S,
    api_key: str | None = None,
    quiet: bool = False,
) -> dict:
    """Poll an existing job until completion or timeout.

    Returns one of:
      - {"status": "completed", "paths": [...], "urls": [...], "job_id": ..., "raw": {...}}
      - {"status": "processing", "job_id": ...}     (timeout reached)
    Raises RuntimeError on remote failure.
    """
    key = api_key or find_api_key()
    out_dir = Path(output_dir).expanduser() if output_dir else _default_output_dir()
    deadline = time.time() + timeout_s

    while True:
        data = _fetch_status(key, job_id)
        status = data.get("status")
        if not quiet:
            print(f"  status={status}", file=sys.stderr)

        if status == "completed":
            urls = data.get("outputs") or []
            if not urls:
                raise RuntimeError("job completed but returned no outputs")
            paths = _resolve_paths(urls, out_dir, basename, model, job_id)
            for url, p in zip(urls, paths):
                if not quiet:
                    print(f"[download] {url} -> {p}", file=sys.stderr)
                _download(url, p)
            return {
                "status": "completed",
                "paths": [str(p) for p in paths],
                "urls": urls,
                "job_id": job_id,
                "raw": data,
            }

        if status == "failed":
            err = data.get("error", "unknown error")
            raise RuntimeError(f"job {job_id} failed: {err}")

        if time.time() >= deadline:
            return {"status": "processing", "job_id": job_id}

        time.sleep(poll_interval_s)


def call(
    model: str,
    inputs: dict,
    output_dir: str | Path | None = None,
    basename: str | None = None,
    timeout_s: int = DEFAULT_TIMEOUT_S,
    poll_interval_s: int = DEFAULT_POLL_INTERVAL_S,
    api_key: str | None = None,
    quiet: bool = False,
) -> dict:
    """Submit + poll + download in one call. The main entry point for callers."""
    key = api_key or find_api_key()
    if not quiet:
        print(f"[submit] {model}", file=sys.stderr)
    job_id = submit(model, inputs, api_key=key)
    if not quiet:
        print(f"  job_id={job_id}", file=sys.stderr)
    return poll(
        job_id=job_id,
        model=model,
        output_dir=output_dir,
        basename=basename,
        timeout_s=timeout_s,
        poll_interval_s=poll_interval_s,
        api_key=key,
        quiet=quiet,
    )


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------


def _load_inputs(value: str) -> dict:
    """Accept either a JSON string or a path to a JSON file."""
    p = Path(value).expanduser()
    if p.is_file():
        return json.loads(p.read_text(encoding="utf-8"))
    return json.loads(value)


def _cmd_call(args: argparse.Namespace) -> int:
    inputs = _load_inputs(args.inputs)
    result = call(
        model=args.model,
        inputs=inputs,
        output_dir=args.output_dir,
        basename=args.basename,
        timeout_s=args.timeout,
        poll_interval_s=args.poll_interval,
    )
    print(json.dumps(result, indent=2))
    return 0


def _cmd_poll(args: argparse.Namespace) -> int:
    result = poll(
        job_id=args.job_id,
        model=args.model or "",
        output_dir=args.output_dir,
        basename=args.basename,
        timeout_s=args.timeout,
        poll_interval_s=args.poll_interval,
    )
    print(json.dumps(result, indent=2))
    return 0


def _cmd_upload(args: argparse.Namespace) -> int:
    url = upload(args.path)
    print(url)
    return 0


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(description="WaveSpeed AI backend CLI")
    sub = p.add_subparsers(dest="cmd", required=True)

    pc = sub.add_parser("call", help="Submit + poll + download")
    pc.add_argument("--model", required=True, help="WaveSpeed model ID, e.g. google/nano-banana-pro")
    pc.add_argument("--inputs", required=True, help="JSON string or path to JSON file")
    pc.add_argument("--output-dir", default=None, help="Where to save outputs (default: ~/.claude/outputs/wavespeed/YYYY-MM-DD)")
    pc.add_argument("--basename", default=None, help="Base filename (no extension)")
    pc.add_argument("--timeout", type=int, default=DEFAULT_TIMEOUT_S, help="Seconds to poll before giving up")
    pc.add_argument("--poll-interval", type=int, default=DEFAULT_POLL_INTERVAL_S)
    pc.set_defaults(func=_cmd_call)

    pp = sub.add_parser("poll", help="Resume polling an existing job")
    pp.add_argument("--job-id", required=True)
    pp.add_argument("--model", default=None, help="Used for filename slug if downloaded")
    pp.add_argument("--output-dir", default=None)
    pp.add_argument("--basename", default=None)
    pp.add_argument("--timeout", type=int, default=DEFAULT_TIMEOUT_S)
    pp.add_argument("--poll-interval", type=int, default=DEFAULT_POLL_INTERVAL_S)
    pp.set_defaults(func=_cmd_poll)

    pu = sub.add_parser("upload", help="Upload a local file, print the hosted URL")
    pu.add_argument("path")
    pu.set_defaults(func=_cmd_upload)

    args = p.parse_args(argv)
    return args.func(args)


if __name__ == "__main__":
    sys.exit(main())
