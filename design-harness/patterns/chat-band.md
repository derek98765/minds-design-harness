# Chat band

> **Draft.** Taken from the shipped homepage; waiting for design team review.

![Chat band](chat-band.png)

- **Seen in:** Conversation.jsx
- **Use it for:** showing what talking to a Mind feels like, as the page's mid-way change of air.
- **Don't use it for:** more than once per page, or for listing features. It holds one idea and one demo.
- **Structure:**
```
██████ blue gradient band, faint night photo behind ██████████████████
█ TALK TO THEM (white)               ┌────────────────────────┐ █
█ Say hello, and someone             │ (◉) Chef   ● Online    │ █
█ answers.   (display, white)        │────────────────────────│ █
█ Lede (body-xl, blue-200)           │          user bubble ▐█│ █
█                                    │ ▐ Mind bubble          │ █
█                                    └────────────────────────┘ █
█                                               ━ •             █
```
  - Eyebrow: Kicker in white.
  - Headline: `text-display` 800 white, max 20ch. That is one step bigger than the `text-h1` used on the wash sections.
  - Lede: `text-body-xl` in `--blue-200`, max 58ch. No CTA.
  - Chat panel, 460px wide:
    - Header: a 72px round avatar, the name in `text-body-lg` 800, and a green "Online" dot.
    - Bubbles: the user's in `--blue` on the right, the Mind's in white on the left. Radius 16 with one 4px corner, px 16, py 12, gap 12.
    - Messages arrive one at a time behind a typing indicator. Threads rotate every 10.5s, with dots below.
- **Spacing and size:**
  - py 24 / 64 (md, off-scale) / 84 (xl). Max width 1210.
  - Copy and panel sit side by side from 1024, gap 48. Stacked, the gap is 36. Copy gap 12 / 20 (md).
  - Panel header: px 20, py 12. Thread: px 20, py 16. The thread is fixed at 280px tall from md (min 360 on phones) so the band doesn't jump.
- **Colour and surface:**
  - `--gradient-blue` band. The photo layer sits at 30% opacity and 136% height. A soft-light radial (peach to sky) lies over everything.
  - Panel: white at 0.14 with backdrop blur and saturate, an inset white top edge, and a deep blue drop. The code calls it "a lighter wash of the section's own indigo rather than a white card".
  - Text is white or `--blue-200`. The active dot is orange.
- **Mobile:**
  - Copy stacks over a full-width panel; the text stays left-aligned.
  - The photo switches to a mobile crop at ≤1023, and the thread keeps a 360px minimum height.
- **Assets:**
  - Background: `assets/artwork/illustrations/with-human/girl-on-phone-in-bed-with-mind-at-night.webp` (matches the homepage background).
  - Chat avatar: `assets/artwork/avatars/minds/avatar-mind-personal-chef.webp`.
  - There is no mobile crop in the harness; anchor the image object-top (guess).
- **Where it breaks the base rules on purpose:**
  - A full-width blue band, against CLAUDE.md rule 7 (sections don't swap backgrounds) and DESIGN.md (no indigo band). It is a gradient with a photo rather than flat navy, and it is the one dark break between two long wash runs.
  - Background parallax (±12% on scroll), against DESIGN.md's "no parallax". It turns off for reduced motion.
  - The radial colours and the panel shadow are hardcoded.
