#!/usr/bin/env python3
"""Confirms the key works and both models are still on offer. Free to run."""
import requests

from wavespeed import API_BASE, find_api_key

MODELS = ["google/nano-banana-pro/edit-ultra", "openai/gpt-image-2.5-sunburst/edit"]

r = requests.get(f"{API_BASE}/models", timeout=30,
                 headers={"Authorization": f"Bearer {find_api_key()}"})
if r.status_code != 200:
    raise SystemExit(f"WaveSpeed refused the key (HTTP {r.status_code}).")
body = r.json()
ids = {m.get("model_id") for m in (body.get("data") or body)}
missing = [m for m in MODELS if m not in ids]
if missing:
    raise SystemExit(f"Key works, but these models are gone: {missing}")
print("OK: key works, both models available.")
