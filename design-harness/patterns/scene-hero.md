# Scene hero

> **Draft.** Taken from the shipped homepage; waiting for design team review.

![Scene hero](scene-hero.png)

- **Seen in:** Hero.jsx. Skipped as product plumbing: the tour, the Say Hello zoom and composer, HeroNameField, HeroHotspots and SceneBubble.
- **Use it for:** opening a page with one living scene of the Minds and the page's main ask.
- **Don't use it for:** mid-page sections, or a page without a strong wide illustration to carry it.
- **Structure:**
```
┌──────────────────────────────────────────────────────────────┐
│▓▓▓▓▓▓▒▒░░   full-bleed scene, navy fade from the left         │
│ Life with Minds (display)        ●      ●         ●          │
│ Sub-line (h5)                         ●       ●              │
│ Lede (body-lg, 75% white)                                    │
│ [ Say Hello ]  ( Take a tour → )                             │
│ ┌ glass promo card ┐                                         │
└──────────────────────────────────────────────────────────────┘
```
  - No eyebrow.
  - H1 is `text-display`, 800, white, max 12ch.
  - Sub-line is bold `text-h5`, white. The lede is `text-body-lg` in white at 75%, max 34ch.
  - CTA row, gap 12: an orange lit pill, then a glass outline pill (white/15 fill, white/50 border, backdrop blur, arrow icon).
  - Optional glass promo card at the bottom left (PromoCarousel, 440px wide, 480px at xl).
  - The scene fills the box (object-cover, anchored right 30%).
- **Spacing and size:**
  - Box height: min(100dvh, 56.25vw) from md, 540px at 768–1023, at least 768px from 1024.
  - Copy column: px 40 (md), 80 (lg, off-scale). Width 440 (lg) / 480 (xl). Gap 16 (md) / 24 (lg). It sits 120px above centre (104px at xl).
  - Promo card sits 72 from the bottom and 80 from the left (80 is off-scale).
  - The whole hero caps at 1680px (`--max-w`).
- **Colour and surface:**
  - The box is `--blue` with a navy overlay (`--color-brand-blue-01`) running from 0% to transparent at 50%, so the copy sits on flat navy.
  - Text is plain white; no cool-grey tokens.
  - CTA: `Button` + `.btn-lit-orange-v2`. In the harness use `.btn-grad-orange-v2`.
- **Mobile:**
  - The scene becomes a 3:4 box (max-h min(640px, 100dvh − 66px)) under a 66px nav offset, with a navy fade over its bottom.
  - Copy stacks centred below it: px 20, pt 24, gap 12.
  - Type drops to raw sizes: H1 clamp(28px, 7vw, 40px), sub-line 18px, lede 14px.
  - Buttons stay side by side (nowrap): 52px tall, 24 side padding, 17px text.
  - Tablet: the copy is pinned bottom-left, max 320px wide, 32 from the bottom (off-scale).
- **Assets:**
  - Needs a 16:9 scene with the Minds right of centre and quiet space on the left.
  - Use `assets/artwork/illustrations/with-human/man-welcoming-master-mind-into-living-room.webp` (the hero still, 1278×720) or `assets/artwork/illustrations/minds-only/master-mind-waving-in-living-room-with-minds-behind.webp`.
  - The video loops, tour clips and blur backdrop are not in the harness. At 1278px wide the stills may look soft full-bleed on large screens (guess).
- **Where it breaks the base rules on purpose:**
  - Navy ground plus white text, against DESIGN.md's "no flat navy section" and cool-text rules. The navy only shows as the fade under the copy and the photo carries the section. White type and the orange pill need a dark ground to read.
  - Raw-px mobile type instead of the type classes.
