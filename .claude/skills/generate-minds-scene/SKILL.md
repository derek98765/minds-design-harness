---
name: generate-minds-scene
description: >
  Generate on-brand Minds character images in the two settled art styles:
  (A) vinyl-toy product shots, with Minds as small collectible figures in a
  life-size world (discovery use-case cards), and (B) cinematic film stills,
  with Minds as child-height cast beside the stylised human characters
  (marketing, story scenes, video stills). Runs on WaveSpeed using the bundled
  character references. Use when someone asks for a discovery card, a Minds
  scene, "a picture with the Minds", "like a movie", or any image in the Minds
  art style.
---

# Minds Scene Generation

The style calls here were settled by Gwen over several production rounds. They
are the brand's taste, so reuse them as written. Only the scene story changes
per image.

Everything lives in this folder. Below, `$SKILL` means
`~/.claude/skills/generate-minds-scene` and `$PY` means `$SKILL/.venv/bin/python`.
Run `$PY $SKILL/scripts/check_setup.py` if a call fails on auth or a model.

## 0. Pick a style first

| | A · Vinyl-toy product shot | B · Cinematic film still |
|---|---|---|
| Use for | discovery cards, product visuals | marketing, stories, video stills |
| Minds are | small collectible figures in a life-size world | child-height cast, waist-high to humans |
| Humans | none | the stylised human characters |
| Frame | 4:3, low hero angle, product-shot light | 16:9, movie frame, warm key, cool fill |
| Script | `scripts/discovery_card.py` | `scripts/film_still.py` |
| Bar to match | `examples/card-*.jpg` | `examples/film-*.jpg` |

If the person says "like a movie", it's B. Discovery cards are A. Open the
matching examples before writing a prompt.

## 1. Working rhythm

1. **One image first, never a batch.** Generate number 1 with `--only 1`, check
   it (§5), then run the rest. Each image costs money, and a wrong prompt is
   wrong in every image of a batch.
2. **`--dry-run` before spending.** It prints the final prompts and warnings and
   uploads nothing.
3. State a new direction in one line before spending. Don't launch and ask
   together: a running job can't be taken back.
4. **Add files, never replace them.** A revision takes `--suffix v2`. The scripts
   skip any image that already exists.
5. The person judges taste. You check for defects (§5), then list the files.

A Nano image takes 1 to 3 minutes and GPT about 1 minute, one at a time, so run
more than two in the background.

Uploads go to WaveSpeed. Don't add unreleased or personal images as references
unless the person confirms that's fine.

## 2. Character references

All 2048px, ready to upload. **Identify characters from the contact sheets,
never by guessing from a name.** The label under each picture is the exact ref
name to use.

| Set | Ref names | Contact sheet |
|---|---|---|
| Minds in casual outfits | `skins/skin-*` (21) | `refs/sheet-skins.jpg` |
| Official role Minds | `roles/*` (24): chef, game, master, scrum, email… | `refs/sheet-roles.jpg` |
| Human characters | `humans/*` (28), style B only | `refs/sheet-humans.jpg` |

`master`, `scrum`, `generalassis` and `followup` sound alike and look different.
The `-groupfit` humans are the poses picked for group scenes, so prefer them.

## 3. Style A: vinyl-toy shot

```bash
$PY $SKILL/scripts/discovery_card.py scenes.json --out ~/Desktop/<round> --only 1
```

```json
[{"num": 1, "slug": "plan-my-party",
  "refs": ["skins/skin-checker-vest", "skins/skin-fluffy-duck", "roles/chef"],
  "story": "Three toys throw a surprise party on a life-size dining table. The character in the red knit beanie and checkered vest blows a party horn; the character in the fluffy duck costume is caught mid-jump; the character in the chef's toque carries a cake twice its size."}]
```

The script appends the style and lock blocks, so `story` holds only two things:

- **Scene and story:** one or two sentences naming the place and what is
  happening.
- **One action per character:** name each BY ITS OUTFIT, never by role, because
  the model only sees pixels. Give each a different action. Static lineups were
  rejected.

Up to 8 refs per image is proven. Set `"camera": "town"` for town and city
scenes, the one exception to the low hero angle: it gives an elevated
city-builder view with a tilt-shift look.

**Shipping a discovery card:** the output is a 4K PNG. The app uses 4:3 at about
1024×768 and crops the left and right edges, so keep the subject centred.

### Taste rules

- **Lively storytelling beats static poses.** Every character is mid-action with
  its own beat. `examples/card-whats-trending.jpg` is the benchmark.
- **No pastel for celebrations.** Use a rich palette: deep red, warm orange,
  teal, navy, gold confetti, warm string lights. No pink or baby blue.
- **Comedy must read as a real stand-up club:** spotlight, brick wall, red
  curtain, handheld mic, a front-row target reacting, audience falling off
  chairs. A polite smile on a stage is a rejected image.
- **Screens and pages show pictures only, never words.** Model text comes out
  garbled.
- **Never name a shop type.** "Bookshop" gets lettered on the sign despite the
  no-text lock. Write "a little shop with books stacked in its window" and say
  the fascia is plain unpainted wood. The same goes for cafés, stations and
  hotels. The scripts warn on the common ones.

## 4. Style B: film still

```bash
$PY $SKILL/scripts/film_still.py scenes.json --out ~/Desktop/<round> --only 1
```

```json
[{"num": 1, "slug": "elevator-stuck", "model": "gpt",
  "cast": ["oscar", "warmbraids", "mindA", "chef"],
  "story": "{oscar} and {warmbraids} are stuck in a lift while {mindA} presses every button and {chef} offers everyone soup. Low angle with a slight tilt, the lift panel huge and out of focus in the foreground."}]
```

Cast keys expand into outfit descriptions. Available: `cherryred goth matcha
oscar redhood rosette warmbraids zenbeard`, `mindA mindB mindC mindD`, `chef
master fitness decision gtm plaid checker`. Add anyone else per scene:

```json
"extra_cast": {"aiko": {"ref": "humans/aiko", "desc": "the girl in the ..."}}
```

Describe them from `refs/sheet-humans.jpg`. `{cat}` is a described cat with no
reference, so it varies per image, and `{rain}` is the rain-on-glass wording.

### The look

A Pixar-grade feature-film frame. Stylised humans have oversized heads, glossy
eyes, sculpted hair and smooth skin. Minds react to the story like cast members.
Real materials, an authentic specific place, one story beat caught mid-action,
warm key on faces against a cool environment, shallow depth of field.

**Human × Mind benchmark:** `examples/film-human-mind-*.jpg`. Open two or three
close to the scene and match how humans and Minds share the frame: the same
moment, connected eye-lines, each with their own action.

- Look at these, never upload them as references. GPT copies whoever is in a
  reference image.
- Their signs are atmosphere, not a target. Check any lettering in your own
  image: garbled words and real company logos aren't ready to share.

### Two presets, never mixed

| | `nb` Nano Banana edit-ultra | `gpt` GPT Image 2.5 edit |
|---|---|---|
| Prompt | Long; 650 words total is fine | **Short: 450 words max with cast, ideally ~300** |
| Camera | Handled by the script's block | ONE sentence in your story: angle, tilt, foreground object |
| Resolution | `4k` native | `2k`; "4k" is a soft upscale |
| Strong at | bold blocking, wind, water, fire | prettiest, most Pixar, consistent materials |
| Weak at | camera goes flat if not pushed | more words = worse; takes "film grain" literally |

**Default to GPT.** For video stills use GPT only: Nano lost every comparison
with flat lineups, a matte look and flipped antennas. When a GPT prompt runs
long, cut cast and set nouns. Never add rules: past the limit the watercolour
smear and speckle come back.

### Direction

- **Camera:** never a wide lineup. Low angle, one character big in the
  foreground, Dutch tilt, a huge out-of-focus foreground object, near / middle /
  far layering.
- **Cast:** 3 or 4 Minds per frame, one clear action each. More reads as a toy
  commercial.
- **Humans:** chunky sculpted hair with no individual strands. Keep each
  character's attitude. Vary pairs across a set.
- **`matcha`'s reference wears sunglasses:** add "no sunglasses" to her story.
- **Minds:** glossy pearlescent vinyl with a slight sheen, not chrome. "Too
  metallic" and "too warm" were both rejected.
- **Mind world:** dim room, walnut consoles, brass lamps, polished dark floor,
  one giant screen wall.
- **Human world:** bright morning, warm neutrals, white walls, oak, daylight key.
  No pink, no pastel, no lamp-lit night.
- **Aerial toy town:** high city-builder angle, tilt-shift, soft daytime, pale
  blue sky, cream rounded buildings, matte clay surfaces.

### Reference rules

- **A shot with no characters takes no character reference.** GPT copies whoever
  is in a style or set reference even if the prompt says not to. Use a crop that
  shows objects only.
- **Human-only shots:** include the words `No Minds` in the story. The script
  then removes the Mind wording from the prompt, which otherwise makes GPT invent
  one.
- **Keep a room across shots:** pass a kept frame as an `extra_cast` ref with a
  file path, and write in `desc` that it's a location reference. Use a new
  output folder or edit `ref-urls.json` if that file changes.

### Screens to composite in later

Use flat, evenly lit, bright chroma-key green with nothing covering it and a
level, near-frontal angle so a corner pin works. Fingers stay on phone edges.

### Rain on glass (GPT)

"Rain-streaked glass" gives painted-on dots. Put `{rain}` in the story and light
the glass from the front. Add "fewer drops, near the frame edges" if faces get
covered.

## 5. Quality check

Check the FIRST image of every new prompt before spending on the rest. For each
character in the frame:

- **Outfit** matches its reference.
- **Action:** it has its own beat.
- **Antenna: count the balls.** Exactly three, on the Mind's own right side,
  which is the viewer's left when it faces the camera. A Mind turned to the
  viewer's left keeps them toward the back of its head, so they show on the
  viewer's right: that's fine, as in `examples/card-daily-quest.jpg`. A Mind
  facing the camera with them on the viewer's right is a regenerate.
- **Hands:** chubby, four fingers, same blue as the body.
- **Presence:** nobody missing, duplicated or invented.

A wrong antenna count is always a regenerate. Don't hand it over. If a character
drifts, regenerate that image with its beat sharpened, using `--suffix v2`.
Never hand-fix pixels. Regenerating always shifts the layout, so change one
sentence and accept the rest moves.

## 6. Output

Use one folder per round on the Desktop. Each image is `NN-slug[-suffix].png`,
and the folder's `manifest*.json` records the exact prompt and references. If a
batch stops, run the same command again: finished images are skipped and uploads
are cached.

If WaveSpeed returns a 400, read the error body. It names the valid values.
