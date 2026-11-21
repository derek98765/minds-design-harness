# Centred hub

> **Draft.** Taken from the shipped homepage; waiting for design team review.

![Centred hub](centred-hub.png)

- **Seen in:** BetterWithFriends.jsx. The retired WhatAreMinds.jsx uses the same layout: info columns either side of a centre image.
- **Use it for:** one idea with three or four sides to it, set around a central image (community, "what makes a Mind").
- **Don't use it for:** ordered steps (use Steps + art), or more than about four facets.
- **Structure:**
```
                        BETTER WITH FRIENDS
                 Your Minds have neighbours.  (h1)
             Lede (body-xl, centred, max 74ch)
   The group chat (h3)    ╭───────────╮    Great Minds think alike
   right-aligned body     │  circle   │    left-aligned body
                          ╰───────────╯
                      The team room (centred)
```
  - Centred header: Kicker in `--blue-lit`, `text-h1` 800 in `--text-title-cool`, and a `text-body-xl` lede in `--text-body-cool`, max 74ch.
  - Three-column grid, `1fr | 360–480px | 1fr`:
    - Left caption is right-aligned, the image is in the middle, and the right caption is left-aligned.
    - The third caption is centred under the image.
  - Captions: title in `text-h3` 800 `--blue-lit`; body in `text-body-xl` semibold `--text-body-cool`, max 30ch.
  - Image: a circle with a 16px `--orange-tint` ring.
  - No CTA. The WhatAreMinds version ended with one orange "Launch a Mind".
- **Spacing and size:**
  - py 24 / 64 (md, off-scale) / 84 (xl). Max width 1210 outside, 1080 inside.
  - Header gap 12 / 20 (lg). Header to hub 24 / 48 (lg).
  - Grid gap 20 / 48 (lg) / 60 (xl). Caption title to body 8.
  - Image max 320 / 360 (sm) / 400 (md) / 480 (lg).
- **Colour and surface:** Page ground with no surface. Cool text tokens, with caption titles in `--blue-lit`. The ring is a decorative orange, not a CTA.
- **Mobile:** Below 1024 the header goes left-aligned. The image comes first, then the three captions stack, all left-aligned. The ring drops to 8px.
- **Assets:**
  - Square art of several Minds that survives a circle crop: `assets/artwork/illustrations/minds-only/minds-looking-down-at-camera-against-sky.webp` (the homepage art). It is only 500×500, so it may look soft at 480px on 2× screens (guess).
  - For the WhatAreMinds version: `assets/artwork/info-graphics/minds-toolkit-01.webp` to `-04.webp` (the same 866×522 canvas).
- **Where it breaks the base rules on purpose:**
  - No rule bans centring, but this is the only centred header between the hero and the close, which is what makes it read as a pause (guess).
  - The orange ring is a large orange stroke, more than rule 5's "small accent". It ties the art to the brand's warm side (guess).
