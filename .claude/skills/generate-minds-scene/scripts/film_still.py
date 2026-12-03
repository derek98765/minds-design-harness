#!/usr/bin/env python3
"""Register B: the cinematic film still. Minds as cast beside the humans.

Two model presets, each with the prompt shape that model needs. They are NOT
interchangeable:

  nb   google/nano-banana-pro/edit-ultra   long prompt + bold-camera block, 4k native
  gpt  openai/gpt-image-2.5-sunburst/edit  SHORT prompt (~300 words incl. cast), 2k

Why the GPT prompt stays short: the same rain/neon scene at 644 words came back
with watercolour-smeared environments and speckle; at ~300 words it was clean.
Adding rules makes it worse. Never write "film grain" for GPT, it obeys
literally. WaveSpeed's "4k" for GPT is an upscale of a ~1.5K render, so 2k is
the default.

Usage:
  film_still.py scenes.json --out ~/Desktop/<round> [--only 3 7] [--suffix v2]
                [--gpt-res 2k] [--dry-run]

scenes.json:
  [{"num": 1, "slug": "wrong-wedding", "model": "nb" | "gpt",
    "cast": ["oscar", "warmbraids", "mindA", "chef"],
    "extra_cast": {"aiko": {"ref": "humans/aiko", "desc": "the girl in ..."}},
    "story": "... {oscar} ... {mindA} ... one camera sentence ..."}]

Placeholders are cast keys and expand to outfit descriptions, because the model
only sees pixels. `extra_cast` adds anyone the table below lacks; its `ref` can
also be a path to a style or location image.
"""
import argparse
import json
import os
import re

from kit import run_batch

MODELS = {"nb": "google/nano-banana-pro/edit-ultra", "gpt": "openai/gpt-image-2.5-sunburst/edit"}

# key -> (ref name under refs/, description the model can see). Humans use the
# -groupfit pose where one exists: those were picked for group scenes.
CAST = {
 "cherryred": ("humans/cherryred-groupfit", "the girl with red braided pigtails, big black glasses, a grey bucket hat, black leather jacket, light-blue mini skirt, one black over-knee sock and black high-top sneakers"),
 "goth":      ("humans/goth", "the tall thin pale man with long white hair, all-black leather jacket, black skinny trousers and black harness boots"),
 "matcha":    ("humans/matcha", "the girl with long black hair, curled bangs, a pastel headband, small purple sunglasses, cropped black leather jacket, lilac wide-leg trousers, a small shoulder bag and white platform sneakers"),
 "oscar":     ("humans/oscar", "the young man with short dark curls, cream ribbed sweater, dark trousers, a brown crossbody bag and white sneakers"),
 "redhood":   ("humans/redhood-groupfit", "the girl with auburn wavy hair, a red hooded cape, cream top, red tartan pleated skirt and black lace-up boots"),
 "rosette":   ("humans/rosette-groupfit", "the girl with pink ringlet curls, pale-pink ruffled blouse, dusty-pink dress, white socks and black heels"),
 "warmbraids":("humans/warmbraids-groupfit", "the Black woman with twist braids, teal turtleneck, gold necklaces, light-blue high-waist jeans and brown heeled boots"),
 "zenbeard":  ("humans/zenbeard", "the bearded man with his hair in a bun, sage linen shirt, beaded necklaces, brown trousers and tan chelsea boots"),
 "mindA": ("skins/skin-adventure-crew", "the blue Mind in the burgundy corduroy cap, black sweatshirt with a planet print, black-and-white striped shorts and chunky white sneakers"),
 "mindB": ("skins/skin-beanie-hoodie", "the blue Mind in the yellow knit beanie, sage-green hoodie, pink-and-red striped shorts and white sneakers"),
 "mindC": ("skins/skin-cream-floral-romper", "the blue Mind in the cream bobble-knit cardigan with wooden buttons, lilac floral romper, cream socks and cream mary-jane shoes"),
 "mindD": ("skins/skin-white-lace-dress", "the blue Mind in the white broderie-lace bonnet and white lace-collared dress, sage knit socks and burgundy mary-jane shoes"),
 "chef":    ("roles/chef", "the blue Mind in the tall white chef's toque, white double-breasted chef jacket, green apron and black-and-white houndstooth trousers, with a wooden spoon and a small frying pan"),
 "master":  ("roles/master", "the blue Mind in the olive-green knit beanie with a mountain patch, white puffer jacket under a bright orange utility vest, olive cargo trousers and beige hiking boots, holding a walkie-talkie"),
 "fitness": ("roles/fitnesscoach", "the blue Mind in the black t-shirt with a whistle on a lanyard, lime-green shorts and white sneakers, holding a small dumbbell and an orange shaker bottle"),
 "decision":("roles/decision", "the blue Mind in black-rimmed glasses, a white shirt with rolled sleeves and a wristwatch, grey trousers and brown leather shoes, holding papers with sticky tabs and a glowing tablet"),
 "gtm":     ("roles/gtm", "the blue Mind in a blue blazer over a black turtleneck with a headset and a small LIVE badge, white trousers and white sneakers, holding a phone and a big red button"),
 "plaid":   ("skins/skin-blue-sweater-plaid", "the blue Mind with a white hair bow and round red glasses, blue knit sweater with a white collar, blue tartan pleated skirt, a fluffy red bag and red sneakers"),
 "checker": ("skins/skin-checker-vest", "the blue Mind in the red knit beanie, blue-and-white checkerboard sweater vest over a white tee, light-blue denim shorts and white sneakers"),
}
# No cat reference exists, so {cat} varies between images.
CAT = "a chunky round orange tabby cat with big round eyes, in the same stylised 3D register"

# ---------------------------------------------------------------- Nano Banana
NB_STYLE = (
 "Feature-film 3D animated still, Pixar-grade CG render, 16:9 cinematic frame — a frame grabbed from a movie, NOT a product render. "
 "TIGHT, CLOSE COMPOSITION: a medium shot from a low hero angle, tilted a few degrees for energy, the characters filling most of the frame "
 "with faces large and readable; never a distant wide shot, never a lineup, characters overlapping and interacting in depth. "
 "DRAMATIC CINEMATIC LIGHTING: a single strong warm key light on faces against a cool contrasting environment colour (teal, magenta, "
 "blue), deep shadows, light wrapping off surfaces, practical light sources in shot; never flat even room lighting. Shallow depth of "
 "field with round bokeh, the background softly blurred, a foreground object partly framing the shot, soft vignette. "
 "BIG ACTING: every character caught mid-motion with an extreme, readable expression — mouths wide open, eyebrows flung up, bodies "
 "leaning, hands mid-gesture, hair and clothes moving — squash-and-stretch energy, nobody standing still or posing. "
 "The humans are stylised film characters exactly as in their reference images: oversized heads, big glossy eyes with wet catchlights, "
 "sculpted hair, smooth matte skin. The blue Minds are child-height cast members, about waist-high to the humans, with glossy pearlescent "
 "metallic-sheen blue vinyl bodies, an antenna crown of three metallic blue balls on the back of the head, big white googly eyes with "
 "black pupils and a tiny 'o' mouth — they react to the story like everyone else, never posed for camera. Costumes and props in "
 "realistic materials (knit fibres, leather sheen, glossy plastic, printed stickers). The location is authentic and specific with real "
 "everyday objects. Eye-lines connected, one clear story beat. "
)
# Nano is pretty but its camera and blocking go dull without this block.
NB_CAMERA = (
 "BOLD CAMERA AND BLOCKING, like an action-film storyboard frame: extreme low angle or high angle, a Dutch tilt of "
 "10-15 degrees, a strong diagonal line of action crossing the frame, one element very close to the lens and partly "
 "out of focus, characters layered near / middle / far with big size contrast between them, the fastest-moving thing "
 "with motion blur, the main subject placed off-centre on a third. Nobody is arranged in a row facing the camera; "
 "bodies are twisted, airborne, leaning or falling, and the environment is physically involved in the action (wind, "
 "water, sparks, steam, spilled things). The camera feels handheld and caught in the moment. "
)
NB_LOCK = (
 "KEEP EVERY CHARACTER'S DESIGN EXACTLY AS IN ITS REFERENCE IMAGE — same face, hair, skin tone, outfit, hat, accessories, colours and "
 "proportions; only poses, arms and expressions change. The crown of three antenna balls sits on the Mind's OWN RIGHT side of the head "
 "(the viewer's left when it faces the camera). Include every reference character exactly once — do not drop, duplicate, redesign, "
 "recolour or simplify any of them. Background extras appear only where the scene needs a crowd and stay small, soft and out of focus. "
 "Remove the flat green and the pastel gradient backgrounds completely and replace them with the scene. Keep the group centred; nothing "
 "important near the side edges. Environmental signage may exist but stays small and incidental; no captions, no overlaid text, no "
 "logos, no watermarks."
)

# ----------------------------------------------------------------------- GPT
# Short on purpose. Camera direction goes INSIDE the story as one sentence
# (angle, tilt, a foreground element) — without it the frame goes flat.
GPT_STYLE = (
 "Feature-film 3D animated still in the style of a Pixar movie frame, 16:9. Everything in the frame — characters, "
 "setting, props and background — is rendered in the same solid, glossy, modelled 3D CG material with clean surfaces; "
 "cinematic lighting with a warm key and cool fill, shallow depth of field. "
)
GPT_LOCK = (
 "Keep each reference character exactly as shown (face, hair, outfit, colours), include each exactly once, no extra people. "
 "The blue Minds are child-height, their bodies a glossy pearlescent metallic-sheen blue vinyl with soft reflections, and the "
 "crown of three metallic blue antenna balls sits on the Mind's OWN RIGHT side of the head (the viewer's left when it faces "
 "the camera). Mind hands are chubby with exactly FOUR fingers, same blue as the body. Replace the green and gradient reference backgrounds with the scene. No text, no watermark."
)
# Rain on glass for GPT: "rain-streaked glass" gives painted-on dots. Paste this
# into the story instead, and light the glass from the front.
GPT_RAIN = (
 "Real rain on the glass: physically beaded water drops of different sizes clinging to it, each drop a tiny lens that "
 "refracts and bends the bright lights behind the camera, with a sharp specular highlight, a few drops running down "
 "leaving wet trails; the glass itself is clear where dry."
)


def build_prompt(model_key, story, cast):
    fill = {k: v[1] for k, v in cast.items()}
    fill["cat"] = CAT
    fill["rain"] = GPT_RAIN
    text = story.format(**fill)
    if model_key == "nb":
        prompt = NB_STYLE + NB_CAMERA + text + " " + NB_LOCK
    else:
        prompt = GPT_STYLE + text + " " + GPT_LOCK
    # A human-only shot must not carry the lock's Mind wording: GPT invents an
    # off-model Mind from those words alone.
    if "No Minds" in story:
        prompt = " ".join(x for x in re.split(r"(?<=[.!?])\s+", prompt)
                          if "Mind" not in x or "No Minds" in x)
    return prompt


def plan(suffix, gpt_res):
    def one(s):
        cast = dict(CAST)
        for key, extra in s.get("extra_cast", {}).items():
            cast[key] = (extra["ref"], extra["desc"])
        unknown = [k for k in s["cast"] if k not in cast]
        if unknown:
            raise SystemExit(f"Unknown cast key in scene {s['num']}: {unknown}")
        mk = s["model"]
        base = f"{s['num']:02d}-{s['slug']}" + (f"-{suffix}" if suffix else "")
        prompt = build_prompt(mk, s["story"], cast)
        if mk == "nb":
            inputs = {"prompt": prompt, "aspect_ratio": "16:9", "resolution": "4k"}
        else:
            inputs = {"prompt": prompt, "aspect_ratio": "16:9", "resolution": gpt_res,
                      "quality": "high", "output_format": "png"}
        return base, MODELS[mk], [cast[k][0] for k in s["cast"]], prompt, inputs, 1200
    return one


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("scenes")
    ap.add_argument("--out", required=True)
    ap.add_argument("--only", nargs="*", type=int)
    ap.add_argument("--suffix", default="", help="e.g. v2; never overwrite a kept version")
    ap.add_argument("--gpt-res", default="2k", choices=["1k", "2k", "4k"])
    ap.add_argument("--dry-run", action="store_true", help="print prompts, spend nothing")
    a = ap.parse_args()
    scenes = json.load(open(a.scenes))
    if a.only:
        scenes = [s for s in scenes if s["num"] in a.only]
    run_batch(scenes, os.path.expanduser(a.out), a.suffix, a.dry_run, plan(a.suffix, a.gpt_res))


if __name__ == "__main__":
    main()
