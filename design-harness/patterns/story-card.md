# Story card

> **Draft.** Taken from the shipped homepage; waiting for design team review.

![Story card](story-card.png)

- **Seen in:** RollaAndSticks.jsx
- **Use it for:** one real-life case study: a short story on the left and a cinematic scene on the right, with the outcome numbers set on the image.
- **Don't use it for:** product features, or anything without a concrete story and one or two hard numbers.
- **Structure:**
```
WHAT IT LOOKS LIKE…    ┌─────────────────────────────────────────┐
Rolla and Sticks       │ scene                   ░▒▓ Four of them │
book a gig. (36px)     │                         ░▒▓ ended up on  │
Story (body-xl,        │                         ░▒▓ one thread.  │
343px column)          │                         ░▒▓ <2hrs 2 Minds│
                       └─────────────────────────────────────────┘
```
  - Eyebrow: Kicker in `--blue-lit`.
  - Headline: hardcoded 36px, 800, line-height 1.2, `#111`. Use `text-h1` in `--text-title-cool` (guess).
  - Story: `text-body-xl` in `--text-body-cool`. A full paragraph (about 80 words) works here.
  - Image card: radius 24, photo cover, with a brown fade coming in from the right.
    - Pull-quote: bold 28px white, right-aligned, max 284px.
    - Two stats: value in `text-h2` 800 white, label in `text-body-md` semibold, white at about 80%.
  - No CTA.
- **Spacing and size:**
  - py 24 / 64 (md, off-scale) / 84 (xl). Max width 1210.
  - Side by side only from 1440px: a fixed 343px text column, gap 56 (off-scale), and the image fills the rest at the text's height.
  - Below 1440 it stacks with gap 40.
  - Text gap 4 (20 from 1440).
  - Overlay inset from sm: top 35, right 24, bottom 20.
- **Colour and surface:**
  - Page ground. The image card brings its own warm fill: `#ac6831` fading to transparent (hardcoded; the retired Accelerator brown).
  - White type sits on the brown.
- **Mobile:**
  - Below 640: the image is 551px tall with a mobile crop, the fade runs up from the bottom, and the quote and stats sit bottom-left (stats in a 159px / 1fr grid).
  - 640–1439: the image is 386px tall, the fade comes from the right, and the overlay sits top-right.
- **Assets:**
  - `assets/artwork/illustrations/with-human/two-men-and-minds-planning-on-map-in-music-studio.webp` (the homepage scene, 2000×812).
  - There is no portrait crop in the harness, so set object-position (the homepage uses center 30%).
- **Where it breaks the base rules on purpose:**
  - Hardcoded brown, `#111` headline, off-scale 36px type, and a 24px radius (the largest radius token, `--r-xl`, is 20).
  - The brown is the photo's own light, so white type reads on it.
  - CLAUDE.md rule 5 (no orange CTA on a warm photo ground) is likely why there is no CTA here (guess).
