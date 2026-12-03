"""Shared plumbing for the two scene scripts: refs, upload cache, manifest."""
import json
import os
import re
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from wavespeed import call, upload  # noqa: E402,F401

REFS = Path(__file__).resolve().parent.parent / "refs"
MAX_REFS = 8

# A shop noun is a label to the model: it letters the sign despite the no-text
# lock. Describe what is in the window instead.
NAMED_PLACE = re.compile(
    r"\b(bookshop|bookstore|bakery|caf[eé]|coffee shop|hotel|pharmacy|"
    r"restaurant|supermarket|cinema|station)\b",
    re.I,
)


def log(msg):
    print(time.strftime("%H:%M:%S"), msg, flush=True)


def ref_path(name):
    """`skins/skin-checker-vest`, or any path to a style/location image."""
    p = Path(name).expanduser()
    if not p.is_absolute():
        p = REFS / name
    candidates = [p]
    if not p.suffix:
        candidates = [p.with_suffix(".webp"), p.with_suffix(".png")]
    elif p.suffix == ".png" and not Path(name).expanduser().is_absolute():
        candidates.append(p.with_suffix(".webp"))

    for candidate in candidates:
        if candidate.is_file():
            return candidate
    looked_at = ", ".join(map(str, candidates))
    sys.exit(f"Reference not found: {name}\nLooked at: {looked_at}\n"
             f"Valid names are on refs/sheet-*.jpg.")


def upload_retry(path, attempts=4):
    for i in range(attempts):
        try:
            return upload(str(path))
        except Exception as e:  # the upload endpoint drops connections routinely
            log(f"upload failed ({i + 1}/{attempts}) {path.name}: {e}")
            time.sleep(5)
    raise RuntimeError(f"upload gave up: {path}")


def upload_refs(names, out):
    """Upload once per output folder, so a relaunch after a crash is cheap."""
    cache_path = Path(out) / "ref-urls.json"
    cache = json.loads(cache_path.read_text()) if cache_path.exists() else {}
    for name in names:
        if name in cache:
            continue
        cache[name] = upload_retry(ref_path(name))
        log(f"uploaded {name}")
        cache_path.write_text(json.dumps(cache, indent=1))
    return cache


def already_made(out, base):
    """Kept versions are never overwritten; a revision takes a new --suffix."""
    return sorted(p.name for p in Path(out).glob(f"{base}.*")) + sorted(
        p.name for p in Path(out).glob(f"{base}_*.*")
    )


def warnings_for(scene, prompt, ref_names):
    found = []
    if len(ref_names) > MAX_REFS:
        found.append(f"{len(ref_names)} refs: over the {MAX_REFS} proven per image")
    hit = NAMED_PLACE.search(scene["story"])
    if hit:
        found.append(f'names "{hit.group(0)}": the model will letter the sign. '
                     "Describe the window contents instead")
    return found


def run_batch(scenes, out, suffix, dry_run, plan):
    """`plan(scene)` returns (base, model, ref_names, prompt, inputs, timeout)."""
    planned = [plan(s) for s in scenes]
    for s, (base, model, names, prompt, _, _) in zip(scenes, planned):
        for w in warnings_for(s, prompt, names):
            log(f"WARN  {base}: {w}")
        for name in names:
            ref_path(name)
    if dry_run:
        for base, model, names, prompt, inputs, _ in planned:
            print(f"\n=== {base}  ({model}, {len(prompt.split())} words)")
            print("refs:", ", ".join(names))
            print(prompt)
        print(f"\nDry run: {len(planned)} image(s), nothing uploaded or spent.")
        return

    os.makedirs(out, exist_ok=True)
    keys = sorted({n for p in planned for n in p[2]})
    urls = upload_refs(keys, out)
    manifest_path = Path(out) / f"manifest{'-' + suffix if suffix else ''}.json"
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else []
    failed = 0
    for base, model, names, prompt, inputs, timeout_s in planned:
        existing = already_made(out, base)
        if existing:
            log(f"SKIP  {base}: {existing[0]} exists. Use --suffix v2 for a revision")
            continue
        inputs = {**inputs, "images": [urls[n] for n in names]}
        log(f"START {base} ({model}) words={len(prompt.split())}")
        entry = {"scene": base, "model": model, "refs": names, "prompt": prompt}
        try:
            r = call(model=model, inputs=inputs, basename=base, output_dir=out,
                     timeout_s=timeout_s, quiet=True)
            if r.get("status") == "completed":
                entry["paths"] = r["paths"]
                log(f"DONE  {base} -> {r['paths']}")
            else:
                entry["error"] = f"timed out, job {r.get('job_id')}"
                failed += 1
                log(f"FAIL  {base}: {entry['error']}")
        except Exception as e:
            entry["error"] = str(e)
            failed += 1
            log(f"FAIL  {base}: {e}")
        manifest.append(entry)
        manifest_path.write_text(json.dumps(manifest, indent=1, ensure_ascii=False))
    log(f"ALL DONE ({failed} failed)")
    if failed:
        sys.exit(1)
