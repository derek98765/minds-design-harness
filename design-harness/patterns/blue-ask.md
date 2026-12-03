# Blue ask

> **Draft.** Taken from the shipped homepage; waiting for design team review.

![Blue ask](blue-ask.png)

- **Seen in:**
  - InvestmentPanel.jsx: an inset panel, nested inside Flywheel.
  - CloseBanner.jsx: a full-bleed band.
  - The retired Accelerator.jsx and CTABanner.jsx are older versions of the same two.
- **Use it for:** the page's ask. Use the panel for a mid-page offer with a headline figure, and the band for the last word before the footer.
- **Don't use it for:** more than one of each per page. Never put a second orange button inside.
- **Structure:**
```
Inset panel (inside a wash section):
╭────────────────────────────────────────────────────────────╮
│ Become part of the Minds story (h2)        ░▒▓ photo, right │
│ Two paragraphs (body-lg, blue-50, 48ch)    ░▒▓              │
│ [ Apply now ]   Up to US$10M (h3) / caption                 │
╰────────────────────────────────────────────────────────────╯
Closing band (full bleed):
████ Life with Minds starts with a message.  (h1, centred) ████
████                 [ Say Hello ]                         ████
```
  - Panel:
    - No eyebrow. Headline in `text-h2` 800 white, max 18ch.
    - Two `text-body-lg` paragraphs in `--blue-50`, max 48ch.
    - A row with the orange CTA and a figure: `text-h3` 800 white, with a caption in `text-body-sm` semibold `--blue-50`. Both carry a soft text-shadow.
  - Band: no eyebrow and no lede. `text-h1` 800 white, centred, max 20ch, then one orange CTA (Button size lg).
  - CTA: `.btn-lit-orange-v2`. In the harness use `.btn-grad-orange-v2`.
- **Spacing and size:**
  - Panel: `--r-xl` corners, p 24 / 36 (md), gap 16. The CTA row has a 24 gap. The panel sits 36 below the steps.
  - Band: py 24 / 64 (md, off-scale) / 84 (xl), plus an inner py 24 on phones. Max width 1210. Gap 36 between headline and button.
- **Colour and surface:**
  - Panel: flat `--blue`. The photo is pinned right at full height, under a `--color-brand-blue-01` overlay that is solid from 0 to 48% and transparent by 82%. Inset white top edge plus `--elev-card-hover`.
  - Band: `--gradient-blue`, with no image and no rim.
  - Text is white or `--blue-50`. The orange CTA is the only other colour.
- **Mobile:**
  - Panel: the photo moves to the top at full width and fades down into navy. The figure comes before the button, and the button centres.
  - Band: the same centred stack, with type stepping down through `text-h1`.
- **Assets:**
  - The panel needs a wide photo with the subject in the right third. The homepage photo (a man on a sofa with a laptop and Minds) is not in the harness. The closest is `assets/artwork/illustrations/with-human/man-welcoming-master-mind-into-living-room.webp` (guess).
  - The band needs no image.
- **Where it breaks the base rules on purpose:**
  - Large navy fills (DESIGN.md: no flat navy section; the panel is flat `--blue`).
  - An orange CTA inside a card (CLAUDE.md rule 5 says a CTA in a card is blue).
  - The CloseBanner code explains both: it "runs on indigo with the orange reserved for the CTA, which is also what keeps the button reading as the one action here". A blue button would disappear on navy.
