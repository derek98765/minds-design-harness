# Proof strip

> **Draft.** Taken from the shipped homepage; waiting for design team review.

![Proof strip](proof-strip.png)

- **Seen in:** ProofBar.jsx and AppsSection.jsx, mounted back to back as one strip. PromoCarousel slots between them on tablet only.
- **Use it for:** quick credibility straight after the hero: two big numbers and a drifting row of the apps Minds work in.
- **Don't use it for:** a pitch or a story. There is no headline and no CTA. If a number needs explaining, it belongs in a real section.
- **Structure:**
```
      #1   in entertainment, roleplay…   │   4,506+   Skills live and earning
                     *footnote (muted, centred)
 [◎ OpenRouter] [◎ Perplexity] [◎ Slack] [◎ Spotify] [◎ Steam] …  ← drifts
                  Working inside the apps you already use
```
  - No eyebrow and no headline.
  - Two stats in a 2-column grid, split by a 1px `--line-strong-warm` rule.
    - Value: `text-display` 800 in `--blue-lit`. Numbers count up on scroll.
    - Label: `text-body-xl` semibold, max 30ch, beside the value.
  - Footnote: `text-body-md` in `--text-muted-warm`, centred, max 80ch.
  - Marquee tiles are 172×88: a 24px icon over a `text-body-md` medium label, radius 12 (`--r-md`), gap 16. The list is rendered twice so the loop is seamless, and it drifts left at 0.5px per frame.
  - Caption: 14px `leading-body` in `--text-muted-warm`, centred.
- **Spacing and size:**
  - ProofBar: py 48 / 60 (md) / 72 (xl), with the bottom cut to 32 from 1024 (off-scale). Max width 1100, inner gap 36. Inside each stat: gap 12, side padding 12.
  - AppsSection: py 24 / 64 (md, off-scale) / 84 (xl), with the top cut to 32 from 1024 (off-scale). Caption margin-top 12 / 40 (md).
- **Colour and surface:**
  - No background of its own; it sits on the page ground.
  - Values are `--blue-lit`. Labels, footnote and caption are warm grey.
  - Tiles are hardcoded inline (white at 0.6, label `#595966`). Build them with `--glass-ctl` fill, a `--line-cool` edge and `--elev-card`.
  - No CTA.
- **Mobile:** The stats stack, and the rule becomes a top border with 24 above and below. Tiles keep their size. Padding drops to 48 (stats) and 24 (apps), and the caption gap to 12.
- **Assets:**
  - Third-party app logos (Gmail, Slack, Telegram…) are not in the harness.
  - `assets/brand/icons/icon-*.webp` are Mind skill icons. They could fill a "skills" strip instead (guess).
- **Where it breaks the base rules on purpose:**
  - Warm-grey text on the cool page. The blooms tint the right side peach, so it reads there. On the plain harness wash, use cool tokens (guess).
  - The marquee is ambient motion, against DESIGN.md's "motion does not perform". If you build one, stop it under `prefers-reduced-motion` (the homepage version doesn't, which is a bug).
