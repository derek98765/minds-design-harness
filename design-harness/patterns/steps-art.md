# Steps + art

> **Draft.** Taken from the shipped homepage; waiting for design team review.

![Steps + art](steps-art.png)

- **Seen in:** Flywheel.jsx. The retired CreateSteps.jsx is the same idea on a blue band with an orange CTA.
- **Use it for:** explaining a process or loop in three or four ordered steps beside one diagram.
- **Don't use it for:** facets with no order (use Centred hub), or more than about five steps.
- **Structure:**
```
THE FLYWHEEL
What's good for your Mind… (h1, 24ch)
Lede (body-xl, 80ch)
 ① You launch a Mind              ┌─────────────────┐
 │  body                          │                 │
 ② Builders teach it              │   square art    │
 │  body                          │   on glass      │
 ③ Your Skill spreads, you earn   │                 │
 ④ Progress builds confidence     └─────────────────┘
```
  - Header, stacked full width: Kicker in `--blue-lit`, then `text-h1` 800 in `--text-title-cool` (max 24ch), then a `text-body-xl` lede (max 80ch).
  - Ordered list:
    - A 28px round disc filled `--orange`, with a white digit.
    - A 2px `--orange` line joins the discs; there is none after the last one.
    - Step title in `text-h5` 800 `--blue`; body in `text-body-lg` medium `--text-body-cool`.
  - Art: square, in a `.glass-card-v2` with `--r-xl` corners, image cover.
  - No CTA in this block. The homepage follows it straight away with the inset panel from Blue ask.
- **Spacing and size:**
  - py 24 / 64 (md, off-scale) / 84 (xl). Max width 1210.
  - Header gap 12 / 20 (md). Header to body 36.
  - Steps: a `28px | 1fr` grid with a 16 column gap. 24 below each step, 4 between title and body.
  - Steps and art: two equal columns from 1024 with gap 48. At 768–1023 they form a flex row with gap 36.
- **Colour and surface:** Page ground, with a glass card for the art. The discs and the line are flat `--orange`.
- **Mobile:** Single column, steps then art, with no gap between them (`gap-0`).
- **Assets:** `assets/artwork/info-graphics/minds-ecosystem-flywheel.webp` (four Minds in a loop, 1024 square; matches the homepage art).
- **Where it breaks the base rules on purpose:**
  - The discs are orange. `_shared.jsx` says step badges are blue on light grounds, and Flywheel overrides that. This matches DESIGN.md's `.step-disc-v2` lit-orange ordinal, but flat rather than lit.
  - Step titles are `--blue` (navy) rather than `--text-title-cool`.
