# Token guide

Look up a token by **what you want**, not by what it looks like. If two tokens
seem to fit, take the one whose name matches the role.

Tokens live in [styles-and-components/tokens.css](styles-and-components/tokens.css)
(synced from the frontend, don't edit) and
[styles-and-components/harness.css](styles-and-components/harness.css).
[DESIGN.md](../DESIGN.md) is the rulebook; this file only maps intent to a name.

## How tokens are named

Four layers. Pages use layers 2–4. Never layer 1.

| Layer | Looks like | Who uses it |
|---|---|---|
| 1. Scale (ramps) | `--grey-cool-600`, `--grey-warm-*`, `--grey-neutral-*`, `--blue-600`, `--orange-500`, `--primary-red-01` | Only the tokens file. A step says *how light*, not *what for*. |
| 2. Aliases (roles) | `--text-title-cool`, `--line-cool`, `--bg-modal`, `--blue-lit`, `--success`, `--r-lg`, `--elev-card`, `--glass-card` | Pages and components. |
| 3. Component tokens | `--btn-primary-orange-bg`, `--btn-primary-orange-shadow`, `--btn-secondary-ink`, `--btn-text-blue`, `--gradient-switch-on` | Pages, when building that control. |
| 4. Classes | `.glass-card-v2`, `.btn-lit-orange-v2`, `text-h1` | Pages. Prefer a class when one exists. |

**Spacing** is the one scale pages touch, and only through Tailwind: `gap-12` = `--space-12` = 12px.

**Temperature.** Grey aliases end in `-cool`, `-warm` or `-neutral`. Pick it from the surface the thing sits on.

| Temperature | Use on |
|---|---|
| `-cool` | The default. The wash, glass, white cards, modals. |
| `-warm` | Only content on a warm surface (a warm photo tone, `--bg-subtle-warm` tile). Reads brown on glass. |
| `-neutral` | Things that must carry no tint: the flat canvas, offline and disabled text, the switch's off state. |

**Text roles** per temperature, quietest to loudest: `label` (hints, placeholders; sub-AA) → `muted` → `body` → `title`.

**Lines:** `--line-light-*` (inside a bordered box) → `--line-*` (card edge, row divider) → `--line-strong-*` (input edge, open canvas).

**Scope.** Ramps and aliases are on `:root`. Glass tokens (`--glass-card`, `--glass-pill`, `--canvas`) and most `-v2` classes only work under a `.v2` ancestor.

**Tailwind form.** The starter wires four colours: `text-title-cool`, `text-body-cool`, `text-muted-cool`, `text-blue-lit`. Everything else uses an arbitrary value, as the kit does: `bg-[var(--bg-card)]`, `border-[var(--line-cool)]`, `rounded-[var(--r-lg)]`.

**New tokens** get a role name, never a colour or a value. They go into the frontend's `tokens-v2.css` (this copy is overwritten on sync). Ask first.

## I want… → use

| I want… | Use |
|---|---|
| Page ground | `<div class="v2">` inside `<body>`. The wash paints on `body:has(.v2)`. Don't paint or edit it. |
| A section with a different ground | A photo or glass band on that section. Not a new page colour. |
| Flat canvas colour (rare) | `--canvas` (= `--bg-page-neutral`) |
| Content card | `.glass-card-v2` + `rounded-[var(--r-lg)]` + `border border-[var(--line-cool)]` (the kit's `Card`) |
| Card over `mix-blend-multiply` media | add `.glass-noblur-v2` |
| Opaque white card | `--bg-card` + `.card-elev-v2`, edge `--line-cool` |
| Nested glass shell (rail, menu) | `--glass-outer` + `--glass-rim` around `--glass-inner`, 3px gap, drop `--glass-shadow` |
| Small frosted control | `.glass-ctl-v2` (`--glass-ctl`, hover `--glass-ctl-hover`) |
| Cool panel or hover fill | `--bg-panel-cool` |
| Modal surface | `--bg-modal` |
| Headline, name (cool) | `--text-title-cool` · `text-title-cool` |
| Body copy (cool) | `--text-body-cool` · `text-body-cool` |
| Supporting copy, meta, icons (cool) | `--text-muted-cool` · `text-muted-cool` |
| Placeholder, hint, separator (cool) | `--text-label-cool`. Never for copy that carries information. |
| Uppercase group heading in a card or menu | `--text-section-cool` |
| Text on a warm surface | `--text-title-warm`, `--text-body-warm`, `--text-muted-warm`, `--text-label-warm` |
| Offline or disabled text | `--text-muted-neutral` (names), `--text-label-neutral` |
| Text on a lit fill | `--white` |
| Headline highlight (one phrase) | `--blue-lit` · `text-blue-lit`. Never orange. |
| Eyebrow | `text-label` in `--text-muted-cool` (marketing: `text-body-lg uppercase`) |
| Inline link, text button | `.text-link-v2` (`--btn-text-blue`, hover `--btn-text-blue-hover`) |
| The one primary ask (product) | `.btn-lit-orange-v2` = `--btn-primary-orange-bg` **and** `--btn-primary-orange-shadow` |
| The one primary ask (marketing, 48px) | `inline-flex` + `.btn-grad-orange-v2` |
| Other filled action | `.btn-lit-blue-v2` = `--btn-primary-blue-bg` **and** `--btn-primary-blue-shadow`; marketing `.btn-grad-blue-v2` |
| Quiet button beside a lit one | `.btn-outline-blue-v2` (`--btn-secondary-*`); marketing add `.btn-marketing-v2` |
| Destructive action | quiet: `.btn-outline-blue-v2` + `.btn-danger-v2`; filled: `.btn-lit-red-v2` (`--btn-primary-red-bg` + `--btn-primary-red-shadow`) |
| Lit look on a non-button (badge, chip) | `--gradient-blue` + `--shadow-lit-blue` (or the orange pair) directly; ordinal disc `.step-disc-v2` |
| Selected tab, menu item, filter | `--blue-lit` ink; active row fill `--glass-pill` |
| Selected card or tile | `.pick-tile-v2` with `aria-pressed="true"`: `--blue-tint` border + `--elev-card-selected` |
| Checked radio | `.pick-radio-v2` inside the pressed tile (blue disc) |
| Checked checkbox | `.checkbox-v2` (checked = the `--btn-primary-blue-*` pair) |
| Running / on switch | `--gradient-switch-on` (off: `--gradient-switch-off`); harness `.switch-v2` |
| Field fill | white `--bg-card`; on open canvas `--bg-field-neutral`; search on cool `--bg-field-cool` |
| Field edge | `--line-strong-cool` or `--line-cool`; hover `--line-hover-cool` |
| Field focus ring | 1px `--blue-lit` box-shadow (`ring-1 ring-[var(--blue-lit)]`), never an outline |
| Divider | `--line-cool`; inside a bordered box `--line-light-cool`; inside nested glass `--glass-divider` |
| Success / error | `--success` / `--error`, wash `--success-soft` / `--error-soft` |
| Warning | `--warning` (an orange), wash `--warning-soft`; amber badge `--yellow` / `--yellow-soft` |
| Info wash | `--blue-soft` (orange wash: `--orange-soft`) |
| Inline notice | `.inline-notice-v2` + `.inline-notice-info-v2` / `.inline-notice-success-v2` / `.inline-notice-warning-v2` / `.inline-notice-error-v2` |
| Card shadow: rest → hover → selected | `--elev-card` → `--elev-card-hover` → `--elev-card-selected` |
| Popover or menu drop | `--elev-lg` |
| Radius: button, chip, avatar, one-line field | `--r-pill` |
| Radius: large shell / card / image, tile / icon button | `--r-xl` / `--r-lg` / `--r-md` / `--r-sm` |
| Page title: product / marketing | `text-h4` in `text-title-cool` / `text-display font-extrabold` |
| Scrolling panel | `.scroll-cool-v2` (Profile rail: `.scroll-neutral-v2`) |
| Loading bar | `--bg-skeleton-cool` |
| Numbers that line up | `.t-num` |
| Bigger hit area, same look | `.touch-target-v2` |
| Content column cap | `--max-w` (1680px) |

## Ladders

Each list is ordered smallest to largest. "One step bigger" means the next item.

| Property | Steps |
|---|---|
| Type: body | `text-label` 11 → `text-body-xs` 12 → `text-body-sm` 13 → `text-body-md` 14 → `text-body-lg` 16 → `text-body-xl` 18 (pair with `leading-body`) |
| Type: headings | `text-item-title` 15 → `text-h6` 19 → `text-h5` 22 → `text-h4` 24 → `text-h3` 28 → `text-h2` 32 → `text-h1` 44 → `text-display` 56 |
| Spacing | `--space-1` → `--space-2` → `--space-3` → `--space-4` → `--space-8` → `--space-12` → `--space-16` → `--space-20` → `--space-24` → `--space-36` → `--space-40` → `--space-48` → `--space-60` → `--space-72` → `--space-84` → `--space-96` → `--space-108` → `--space-120` → `--space-160` → `--space-200` → `--space-240` (Tailwind: `gap-12`, `py-48`…) |
| Radius | `--r-sm` 8 → `--r-md` 12 → `--r-lg` 16 → `--r-xl` 20 → `--r-pill` |
| Elevation | `--elev-card` → `--elev-card-hover` → `--elev-card-selected`; floating layers: `--glass-shadow` (shell), `--elev-lg` (menus) |
| Button size | `sm` 32px · 13px → `md` 38px · 13px (default) → `lg` 44px · 15px → marketing 48px · 15px (`.btn-grad-orange-v2`) |
| Text emphasis (cool) | `--text-section-cool` → `--text-label-cool` → `--text-muted-cool` → `--text-body-cool` → `--text-title-cool` |
| Text emphasis (warm) | `--text-label-warm` → `--text-muted-warm` → `--text-body-warm` → `--text-title-warm` |
| Text emphasis (neutral) | `--text-label-neutral` → `--text-muted-neutral` → `--text-body-neutral` → `--text-title-neutral` |
| Font weight | `--font-weight-light` 300 (rare) → 400 body (`font-normal`, no token) → `--font-weight-medium` 500 / `--font-weight-semibold` 600 (eyebrows, small labels) → `--font-weight-bold` 700 (buttons, small headings) → `--font-weight-extrabold` 800 (headlines) |

Heading classes carry their own line height; `text-h2`, `text-h4`, `text-h6`,
`text-item-title` and `text-label` also carry their weight. Give the others a
weight at the call site. Type steps down at 1024px and 767px by itself.

## Naming problems in this project

Names come from the product repo and stay. Use this table to read them right.

| Token | Problem | Use it for |
|---|---|---|
| `--orange` | A colour, not a role. Tempts use as text or a fill. | Only inside the primary ask (via `--btn-primary-orange-bg`) and small status accents. |
| `--blue` vs `--blue-lit` | Both "blue"; the plain name is the one you rarely want. | `--blue-lit`: CTAs, links, selection, headline highlight. `--blue`: deep navy text on white. |
| `--blue-tint`, `--orange-tint` | "Tint" says nothing about the job. | A receding accent: the selected tile's border, quiet emphasis. |
| `--btn-primary-blue-*` | Says "primary", but blue is the *other* filled action when orange is present. | The blue lit button and the checked checkbox. |
| `--r-md` | A size, not a use; "md" is not the card radius. | Images and small tiles (12px). Cards are `--r-lg`. |
| `--elev-sm`, `--elev-md` | Look like a ladder but are `none`. | Nothing. Use `--elev-card`. |
| `--text-label-*` | Sounds like the eyebrow colour; it is the faintest, sub-AA step. | Placeholders and hints. Eyebrows use `--text-muted-cool`. |
| `--warning` vs `--yellow` | `--warning` is an orange (= `--orange-hover`); `--yellow` is a hue name used as a status. | `--warning` for warning text and icons; `--yellow` for the amber badge. |
| `--canvas`, `--bg-page-neutral` | Two names for `#fafafa`, and neither is the page ground (the wash is). | Only a flat fallback behind content. |
| `--primary-red-01`, `--secondary-green-02`, `--light-yellow-01` | Ramp steps with "primary/secondary" in the name, which aren't roles. | Nothing directly. Use `--error`, `--success`, `--yellow` and their `-soft`. |
| `--color-brand-*`, `--color-neutral-*`, `--color-semantic-*` | Legacy v1 names in the appendix. `--color-semantic-modal-bg` is beige. | Nothing new. Use the v2 aliases (`--orange`, `--blue`, `--bg-modal`, `--text-title-cool`). |
| `--shadow-glow` | Legacy orange glow; not in the v2 elevation set. | Nothing new. |
