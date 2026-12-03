# Page patterns

The tokens and components say **what** a page is built from. Patterns say
**how the Minds design team puts them together**: the section layouts on the
shipped homepage, with real sizes, and when to use each one.

> **Draft.** Taken from the homepage code (`animocaminds-frontend`,
> `src/app/pages/Home/`, branch `full-redesign`) and its screenshot. Waiting
> for design team review. See [Questions for the design team](#questions-for-the-design-team).

## How to use them

1. Pick a pattern from the index for each section of the page.
2. Open only the patterns you picked. Each has a screenshot of the real section.
3. Follow its structure and sizes. Change the content, not the layout.
4. Order the sections using [Page rhythm](#page-rhythm).

## Index

| Pattern | Use it for |
|---|---|
| [Scene hero](scene-hero.md) | Opening a page with one living scene of the Minds and the page's main ask |
| [Proof strip](proof-strip.md) | Quick credibility after the hero: two big numbers and a row of apps |
| [Spotlight split + card rail](spotlight-rail.md) | Introducing a cast of Minds: pitch left, one Mind speaking right, a scrollable row below |
| [Chat band](chat-band.md) | Showing what talking to a Mind feels like; the page's mid-way change of air |
| [Centred hub](centred-hub.md) | One idea with three or four sides, set around a central image |
| [Story card](story-card.md) | One real case study: short story left, scene right, outcome numbers on the image |
| [Steps + art](steps-art.md) | A process in three or four ordered steps beside one diagram |
| [Blue ask](blue-ask.md) | The page's ask: an inset panel mid-page, or a full-width closing band |

## Applies to every pattern

- **Gutters:** side padding 20 / 40 (sm) / 60 (md) / 120 (xl).
- **Vertical padding:** most sections use 24 / 64 (md) / 84 (xl). 64 is off the
  scale; use 60.
- **Content width:** 1210px (`max-w-page` in the starter).
- **Eyebrow:** on the homepage every eyebrow is `text-body-lg`, bold, uppercase,
  0.24px tracking, in `--blue-lit`.
- **Reveal:** content fades up in 80ms steps (eyebrow 0, headline 80, lede 120, media 160).
- **Ground:** the homepage paints soft blue and peach blooms over the wash. The
  harness wash has none, so prefer cool text tokens over warm ones.

## Page rhythm

- **Order on the homepage:** Scene hero (navy, image) → Proof strip (wash, compact)
  → Spotlight + rail (wash, dense) → Chat band (blue) → Centred hub (wash, airy)
  → Story card (wash, image) → Steps + art with the inset Blue ask panel → closing
  Blue ask band → orange footer.
- **Bands:** blue surfaces sit at the start, middle and end. Each wash run between
  them is two or three sections long. Two bands never touch, except the closing
  band and the footer.
- **Alignment:** dense left-aligned splits, with one airy centred section mid-page.
- **Alternate** image-led and text-led sections.
- **Asks:** the hero and the closing band make the same orange ask, as bookends.
  At most one mid-page ask. Most sections have no button at all.
- **Spacing:** every wash section uses the same padding and width. The rhythm
  comes from the content, not from varying the spacing.
- **Type:** `text-display` at most twice (hero, one band). Wash sections use
  `text-h1` under an eyebrow.
- **Motion:** at most one moving thing per section. Everything else fades up once.

## Questions for the design team

The homepage departs from the written rules in these places. Each answer either
becomes a rule or gets fixed in the homepage.

1. **Eyebrow colour.** Every homepage eyebrow is `--blue-lit`. DESIGN.md says
   `--text-muted-cool`. Which is right for marketing pages?
2. **Carousel dots.** The active dot is orange. The rules say a selected state is blue.
3. **Blue bands.** The Chat band, the Blue ask panel and the closing band are large
   navy/blue fills. DESIGN.md bans "the indigo band". Is a blue band allowed, and
   how many per page?
4. **Orange CTA inside a card.** The Blue ask panel has an orange button inside a
   card. CLAUDE.md says a CTA in a card is blue. Is "orange on a blue panel" the exception?
5. **Off-scale values.** 64px section padding (and 32, 56, 80) appear throughout. Add
   them to the scale, or move the homepage to 60?
6. **Parallax.** The Chat band's background moves on scroll; DESIGN.md says no parallax.
7. **Hardcoded colours.** App tiles, the toy-card badge (`#FF7F00`) and Story card's
   brown and `#111` heading. Should they become tokens?
8. **Missing asset.** The Blue ask panel photo (a man on a sofa with Minds) isn't in
   `assets/`. Add it?

## Adding a pattern

Copy an existing pattern file. Base it on a shipped page, never on a guess. Add
a cropped desktop screenshot (`<name>.png`) and a line in the index. A designer
approves it before it goes in.
