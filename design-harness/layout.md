# Layout

How Minds pages are framed and how space is used. Section layouts are in
[patterns/](patterns/README.md); this file is the frame around them.
Values are from the shipped homepage and Profile pages.

## Page types

| Type | Frame | Density | Example |
|---|---|---|---|
| Marketing / landing | Full-width sections stacked on the wash | Airy: `text-display` / `text-h1`, one idea per section | Homepage |
| Product / app | Floating nav, glass rail from `lg`, content column up to `--max-w` (1680px) | Denser: `text-h4` page titles, lists and rows | Profile pages |
| Modal / sheet | `Modal` or `SplitModal`: a centred card from `md`, a bottom sheet on phones | One task | Launch a Mind |

Pick one per page. Don't put marketing sections inside an app page.

## Widths (marketing)

| What | Value |
|---|---|
| Content max width | 1210px (`max-w-page` in the starter) |
| Side gutters | 20 / 40 (sm) / 60 (md) / 120 (xl) |
| Headline max width | 12–24ch (see each pattern) |
| Lede and body max width | 52–80ch; reading text `max-w-prose` (60ch) |

## Vertical spacing (marketing)

Three levels. Keep each level the same across the page.

| Level | Between | Value |
|---|---|---|
| Inside a group | eyebrow → headline → lede | 12, then 20 from `md` |
| Between groups | header → section body, columns | 36 (stacked) to 48 (side by side) |
| Between sections | section top and bottom padding | 24 / 60 (md) / 84 (xl) |

The rhythm comes from the content of each section, not from changing these values.

## Alignment

- Left-align by default. Centre only the hero on mobile, one airy section
  mid-page (see [Centred hub](patterns/centred-hub.md)), and the closing band.
- Splits are two equal columns from 1024px, gap 48. Below that they stack,
  text first, image second.

## Breakpoints

| Name | Width | What changes |
|---|---|---|
| Mobile | ≤767px | Smallest type step. One column. Inputs 16px. Modals become bottom sheets. Button rows stack. |
| Tablet | 768–1023px | Middle type step. Grids open. Splits still stacked. |
| Desktop | ≥1024px | Full type. Splits side by side. The Profile rail appears. |
| Wide | ≥1536px | Content stops growing; the wash keeps going. |

Always check 390px.
