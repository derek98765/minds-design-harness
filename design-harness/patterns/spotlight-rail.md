# Spotlight split + card rail

> **Draft.** Taken from the shipped homepage; waiting for design team review.

![Spotlight split + card rail](spotlight-rail.png)

- **Seen in:** MeetThem.jsx, plus UseCases.jsx rendered `embedded`.
- **Use it for:** introducing a cast of Minds. The pitch sits on the left, one Mind "speaks" on the right, then a scrollable row of every Mind to launch.
- **Don't use it for:** fewer than about 5 items (the rail has to overflow), or items people need to compare side by side (use a grid).
- **Structure:**
```
MEET THEM                          ┌──────────────────────────────┐
Specialists who handle…  (h1)   🧍 │ General Assistant  (h3 blue) │
Lede (body-xl, 52ch)               │ "Saturday's booked…"         │
                                   └──────────────────────────────┘
                                              ━ • •
                                                       (‹) (›)
[toy][toy][toy][toy][toy][toy ░ fades out →
        Not sure who you'd get on with?  Take the Mindprint quiz →
```
  - Eyebrow: Kicker in `--blue-lit`.
  - Headline: `text-h1` 800 in `--text-title-cool`, max 20ch. Lede: `text-body-xl` in `--text-body-cool`, max 52ch.
  - Spotlight card: `.glass-card-v2`, radius 16, p 24, 161px tall.
    - A Mind cutout (288×240 box) bleeds out of its top-left.
    - Speaker in `text-h3` 800 `--blue-lit`. The quote is `text-body-lg` in `--text-title-cool` and types out.
    - It rotates every 6s. Dots sit below; the active one is a 36×10 orange pill.
  - Rail: toy cards 209px wide, gap 16, scroll-snap, a 120px fade mask on the right edge, and two 40px round arrow buttons (`.btn-outline-blue-v2`) top-right. Each card shows a 17px semibold name and a `text-body-xs` description; the whole card opens the launch flow.
  - Closer: a centred `text-body-lg` line with an orange text link.
- **Spacing and size:**
  - py 24 / 64 (md, off-scale) / 84 (xl). Max width 1210. Column gap 12 / 36 (md).
  - The split is two equal columns only from 1024, gap 48. The spotlight column is max 589, its text inset left by 280 (46% at lg).
  - Copy gap 12 / 20 (md). Dots: margin-top 20, gap 4. Rail block gap 16.
- **Colour and surface:**
  - Page ground, with the glass card as the only surface.
  - Cool text tokens throughout, except the toy-card text, which is warm (`--text-title-warm`, `--text-body-warm`).
  - The only orange is the quiz link (`--btn-text-orange`) and the active dot. The "Customizable" corner badge is a hardcoded `#FF7F00`.
- **Mobile:**
  - Single column until 1024, copy above the spotlight. Gap 56 (off-scale) on phones, 96 at md.
  - The spotlight centres: the cutout sits above the text (244×203 image), speaker 28px, quote 15px. Swipe to change (40px threshold).
  - The closer stacks; from sm it is a row.
- **Assets:**
  - Spotlight: `assets/minds-mascot/dynamic-pose/mind-general-assistant-action.webp`, `mind-email-manager-action.webp` and `mind-bizz-action.webp` (the three homepage spotlight Minds).
  - Rail: `assets/minds-mascot/toy-card/card-<id>.webp`. No name is printed on the card; set it in HTML.
- **Where it breaks the base rules on purpose:**
  - The eyebrow is `--blue-lit`, not `--text-muted-cool` (CLAUDE.md rule 5). Every homepage eyebrow does this, so treat it as the marketing eyebrow (guess).
  - The active dot is orange, but rule 6 says a selected state is blue.
  - The section's ask is an orange text link, not a pill, so the clickable rail cards don't compete with a button (guess).
