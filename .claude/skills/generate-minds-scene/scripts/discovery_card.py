#!/usr/bin/env python3
"""Register A: Minds as vinyl toys in a life-size world (discovery cards).

Usage:
  discovery_card.py scenes.json --out ~/Desktop/<round> [--only 1 3]
                    [--suffix v2] [--dry-run]

scenes.json:
  [{"num": 1, "slug": "plan-my-party",
    "refs": ["skins/skin-checker-vest", "roles/chef"],
    "camera": "hero" | "town",
    "story": "<scene sentence> <one action beat per character, by outfit>"}]

The style DNA and the lock block are appended here so nobody retypes them: a
round's taste lives in these strings, and only the story changes per image.
"""
import argparse
import json
import os

from kit import run_batch

MODEL = "google/nano-banana-pro/edit-ultra"

MOOD = "Excited, delighted expressions — wide sparkling eyes and big open happy smiles. "
CAMERA = {
    "hero": (
        "DYNAMIC CAMERA: a low hero angle looking slightly up at the group, tilted a few "
        "degrees for energy, the characters filling most of the frame — a tight, close-up "
        "group shot, not a distant wide shot. "
    ),
    # Town and city scenes are the one exception to the low hero angle.
    "town": (
        "CAMERA: an elevated three-quarter city-builder angle with a tilt-shift miniature "
        "look, the characters scattered through the streets, each with its own beat. "
    ),
}
RENDER = (
    "Photorealistic 3D render, shallow depth of field with a softly blurred background, "
    "premium product-shot lighting. The characters are small collectible vinyl toy figures "
    "in a life-size real-world environment, so everyday objects around them are much bigger "
    "than they are. "
)
LOCK = (
    "KEEP EVERY CHARACTER'S DESIGN EXACTLY AS IN ITS REFERENCE IMAGE: same glossy pearlescent "
    "blue vinyl body, same antenna crown of three metallic blue balls on the back of the head, "
    "same big white googly eyes with black pupils, and EXACTLY the same outfit, hat, "
    "accessories, colours and proportions as shown — only the poses, arms and facial "
    "expressions become lively and excited. "
    # Its own sentence on purpose: buried in the line above, the model drew four.
    "ANTENNA RULE: each Mind has EXACTLY THREE metallic blue antenna balls on short cones on "
    "the back of its head, clustered on the Mind's own right side (the viewer's left when it "
    "faces the camera, exactly as in the references, never mirrored) — never four, never two, "
    "never one extra ball anywhere on the head. "
    "Mind hands are chubby with exactly FOUR fingers, same blue as the body. "
    "Include every reference character exactly once — do not drop, duplicate, redesign, "
    "recolour or simplify any of them. Remove the flat green background completely and replace "
    "it with the scene. The group stays CENTRED in the frame; nothing important near the side "
    "edges. No text, no letters, no logos, no watermarks, no extra characters, no extra antenna."
)


def plan(suffix):
    def one(s):
        base = f"{s['num']:02d}-{s['slug']}" + (f"-{suffix}" if suffix else "")
        camera = CAMERA[s.get("camera", "hero")]
        prompt = " ".join([s["story"].strip(), MOOD + camera + RENDER + LOCK])
        inputs = {"prompt": prompt, "aspect_ratio": "4:3", "resolution": "4k"}
        return base, MODEL, s["refs"], prompt, inputs, 900
    return one


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("scenes")
    ap.add_argument("--out", required=True)
    ap.add_argument("--only", nargs="*", type=int)
    ap.add_argument("--suffix", default="", help="e.g. v2; never overwrite a kept version")
    ap.add_argument("--dry-run", action="store_true", help="print prompts, spend nothing")
    a = ap.parse_args()
    scenes = json.load(open(a.scenes))
    if a.only:
        scenes = [s for s in scenes if s["num"] in a.only]
    run_batch(scenes, os.path.expanduser(a.out), a.suffix, a.dry_run, plan(a.suffix))


if __name__ == "__main__":
    main()
