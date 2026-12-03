# Component guide

Pick a component by **the situation**. Every row names the component, its
file, the class to use in plain HTML (pages built from `html/starter.html`),
and when *not* to use it. Paths are under `styles-and-components/`. "HTML: —"
means there is no class for it; use React or ask. See each one rendered in
[style-guide.html](styles-and-components/style-guide.html).

Every `-v2` class needs a `.v2` ancestor. Menus, dialogs and toasts portal
to `<body>`, outside it (DESIGN.md §2 Scope).

## Actions

| Situation | Use | Not when |
|---|---|---|
| The one thing a product view asks for | `Action look="primary"` (react/components/v2/action.jsx) · HTML: `.btn-lit-orange-v2` | There's already an orange action in this view. The CTA sits in a card or on a warm photo (use blue) |
| The one ask on a marketing page | `.btn-grad-orange-v2` (harness.css, 48px), add `inline-flex` · same class in React | Product UI (use `Action`) |
| A filled action when several share a view (Chat, confirm), or a CTA inside a card | `Action look="primary-blue"` · HTML: `.btn-lit-blue-v2`, marketing `.btn-grad-blue-v2` | It's the view's one main ask on the open canvas (use orange) |
| A quiet action beside a lit one | `Action look="secondary"` · HTML: `.btn-outline-blue-v2`, marketing `.btn-outline-blue-v2 .btn-marketing-v2` | |
| Destructive, quiet ("Cancel plan") | `Action look="secondary" className="btn-danger-v2"` · HTML: `.btn-outline-blue-v2 .btn-danger-v2` | |
| Destructive, filled | `.btn-lit-red-v2` (tokens.css) | |
| Cancel, dismiss, "Not now" | `Action look="text"` · HTML: — | |
| Inline link in a sentence | `Action look="link"` · HTML: `.text-link-v2` | |
| Upgrade or purchase | `Action look="buy"` (orange or blue, per the buy-colour setting) | |
| A status shaped like a button ("Current plan") | `Action look="muted" disabled` · HTML: — | It can be clicked. It's a status, not an action |
| The same action repeated down a list | `IconBtn label="…"` (react/components/v2/kit.jsx) · HTML: — | Never repeat a text button down a list instead |

- Buttons are pills, bold, sentence case, one line. Stack a row on mobile:
  `flex flex-col items-stretch gap-12 sm:flex-row sm:flex-wrap sm:items-center`.
  Never shrink padding or type to fit a label.
- A lit button is gradient **and** shadow. The kit's `Btn variant="primary"`
  alone is a flat fill. Use `Action`, which adds the lit class.
- `Button` (react/components/ui/button.jsx) is the v1 button. Don't use it for new v2 UI.

## Choosing

Selection (tabs, dropdowns, filters, checked boxes) is `--blue-lit`, never orange.

| Situation | Use | Not when |
|---|---|---|
| On or off, meaning "running" (a Mind online) | `Switch` (react/components/ui/switch.jsx), with an `aria-label` · HTML: `.switch-v2` + `.switch-knob-v2`, labels in `.switch-shell-v2` | A choice among options (use a segmented filter). It's green when on, never blue or orange |
| Agree to something, or tick several items | `Checkbox className="checkbox-v2"` (react/components/ui/checkbox.jsx) inside a `<label>` · HTML: `.checkbox-v2` | |
| Pick one of a few, as tiles or rows with a radio | `.pick-tile-v2` + `.pick-radio-v2`, selection on `aria-pressed` (tokens.css) · same in React | |
| Pick any number of short answers ("Daily briefing") | `ChoiceChip` (react/components/ui/choice-chip.jsx) in a `flex flex-wrap gap-8` row · HTML: — | It's pick-one from larger options (use a pick tile) |
| Filter a list by one choice (All / Online / Offline) | Segmented filter: `ToggleGroup type="single"` (react/components/ui/toggle-group.jsx) · HTML: — | It's a binary "running" state (use `Switch`) |
| Switch between views of the same page | Tabs in one of three shapes: pill (`LaunchTabs`), segment (`Segmented`), line (`ModeTabs`); base is `Tabs` (react/components/ui/tabs.jsx) · HTML: — | You'd mix shapes within one group |
| Sort order, or one status filter ("Recently Created") | `SortDropdown` (react/components/ui/sort-dropdown.jsx) · HTML: `.glass-ctl-v2` trigger + `.menu-v2` / `.menu-item-v2` | There are several filter groups (use `FilterDropdown`) |
| Several filter groups behind one trigger (Status, Auth) | `FilterDropdown` (react/components/ui/filter-dropdown.jsx) · HTML: as above, with `.menu-label-v2` per group | There's only one group (use `SortDropdown`) |
| Pick one from a menu with custom rows (avatar, sublabel) | `GlassTrigger` + `GlassMenuRow` (react/components/v2/glass-menu.jsx) · HTML: `.glass-ctl-v2` + `.menu-v2` | You'd style the panel with tokens. It portals outside `.v2`; use the literals in react/components/v2/glassMenuStyles.js |
| Pick one from a long list, with search (country, timezone) | `SearchSelect` (react/components/ui/search-select.jsx); `openDirection="up"` above a sticky footer · HTML: — | |

## Entering text

Fields are 16px on mobile, 14px from md up: `text-[16px] md:text-[14px]`.

| Situation | Use | Not when |
|---|---|---|
| One line | `Input` (react/components/ui/input.jsx) is a bare field: wrap it white or `--bg-field-cool`, `--line-cool` edge, pill, 1px `--blue-lit` ring on focus (DESIGN.md §4 Inputs) · HTML: — | The fill is `--grey-cool-50` (it vanishes into the wash). Focus is an outline (it squares the radius) |
| One line with left/right slots, in an existing v1 form | `MindInput` (react/components/ui/mind-input.jsx) | New v2 UI. Its 8px corners and dark focus edge break DESIGN.md §4 Inputs |
| Several lines | `Textarea` (react/components/ui/textarea.jsx) · HTML: — | |
| Search | `SearchBar` with `v2` (react/components/v2/search-bar.jsx) · HTML: — | |

## Showing content

| Situation | Use | Not when |
|---|---|---|
| A group of related content that needs a boundary | `Card` (react/components/v2/kit.jsx) · HTML: `.glass-card-v2` | A `Divider` would do ("dividers over cards"). It sits on a flat colour (glass needs the wash) |
| A glass card holding blended media (Mind portraits) | Add `.glass-noblur-v2` to the card | |
| An opaque white card on the wash | `.card-elev-v2`, plus a `--line-cool` edge if needed | You'd alternate beige and white cards (v1) |
| Many similar rows (activity, connections) | Rows in one `Card`, split by `Divider` (kit.jsx); row actions are `IconBtn` · HTML: — | |
| A product page title | `PageTitle size="md"` (kit.jsx, `text-h4`) · HTML: `text-h4` in `--text-title-cool` | A marketing page (use `text-display`) |
| A heading inside a card | `SectionHead` (kit.jsx) · HTML: — | |
| A status on an item | `Pill tone="…"` (kit.jsx): neutral, cool, success, blue, warning, error · HTML: — | |
| Collapsible Q&A (FAQ) | `Accordion` (react/components/ui/accordion.jsx), items with `.faq-item-v2 .glass-card-v2` · same in HTML | |
| Nothing to show on a page or section | `Empty` (kit.jsx) with an `action` for the next step; `EMPTY_ART` for the searching-Mind art · HTML: — | |
| Nothing to show inside a small card | `CardEmpty` (react/components/ui/card-empty.jsx) · HTML: — | |
| Loading content that has a shape | A box shaped like the real content with `.skel-v2` (`Skeleton`, react/components/ui/skeleton.jsx, is the base) · HTML: `.skel-v2` | There's nothing to draw yet (use `LoadingMark`) |
| A view waiting on one thing, no shape yet | `LoadingMark` (react/components/ui/loading-mark.jsx) · HTML: — | The content has a shape (use a skeleton) |
| A Mind in a list or on a card (small) | `MindAvatar` (kit.jsx); `MindStillAvatar` / `MindVideoAvatar` for a head in a circle · HTML: — | |
| A Mind's full figure (card tile, hero) | `MindPortrait` (kit.jsx), in a `.glass-noblur-v2` card | It's a small circle avatar (the figure squashes; use `MindVideoAvatar`) |
| The Master Mind's avatar | `MasterMindAvatar` (kit.jsx) | |
| The user's initial | `.avatar-initial-v2` (harness.css), the lit blue disc | |
| An app or service logo | `LogoTile` (kit.jsx), initial fallback · HTML: — | |
| Numbered steps ("1 Enter your code") | `.step-disc-v2` · same in React | You'd add checkmarks. Every disc looks the same |
| Progress through a multi-step flow | `Stepper` (react/components/ui/stepper.jsx) · HTML: — | |
| Many pages of results | `Pagination` (kit.jsx), windowed · HTML: — | |
| The site header | `Nav` (react/components/ui/nav.jsx) · HTML: `.nav-v2` > `.nav-bar-v2` with `.nav-link-v2`, `.nav-cta-v2 .btn-lit-orange-v2` | |
| A panel that scrolls | `.scroll-cool-v2` (dialogs) or `.scroll-neutral-v2` (rail) on the scrolling element | |

## Feedback and overlays

| Situation | Use | Not when |
|---|---|---|
| Confirm something the user just did | `toast`, `toast.success`, `toast.error`, `toast.info`, `toast.warning`, `toast.loading` (react/components/v2/toast.jsx), optional `action`. Needs `Toaster` (react/components/ui/sonner.jsx) mounted · HTML: — | It's a state the reader should know about on this screen (use an inline notice) |
| A state on this section that stays ("Payment failed") | HTML and React: `.inline-notice-v2` with `.inline-notice-info-v2` / `.inline-notice-success-v2` / `.inline-notice-warning-v2` / `.inline-notice-error-v2` | It's the result of something they just did (use a toast) |
| The same, as a component, warning or info only | `Notice tone="warning"` (react/components/ui/notice.jsx) · HTML: `.notice-v2` | It's the result of something they just did (use a toast) |
| Confirmation, short form, or picker that blocks the page | `Modal` (react/components/ui/modal.jsx); `BillingDialog` (react/components/v2/action.jsx) is the same Modal · HTML: — | |
| Choose on the left, configure on the right | `SplitModal` (react/components/ui/modal.jsx) · HTML: — | |
| Extra info on hover or focus | `Tooltip` (react/components/ui/tooltip.jsx) · HTML: — | |
| A short list of actions | `DropdownMenu` (react/components/ui/dropdown-menu.jsx) with `GlassTrigger` + `GlassMenuRow` · HTML: `.menu-v2` + `.menu-item-v2` | |

## Old and new

Where two do the same job, build new work with the left one.

| Job | Use | Not for new v2 UI |
|---|---|---|
| Button | `Action` | `Button` (react/components/ui/button.jsx), v1 |
| Checkbox row | `Checkbox` + `.checkbox-v2` in a `<label>` | `CheckboxField` (react/components/ui/checkbox-field.jsx): orange, and checked controls are never orange |
| Radio, radio card | `.pick-tile-v2` + `.pick-radio-v2` | `RadioGroup` (react/components/ui/radio-group.jsx): orange checked |
| Chip | `ChoiceChip` | `MindChip` (react/components/ui/mind-chip.jsx): orange selected |
| Status | `Pill` (kit.jsx) | `Badge` (react/components/ui/badge.jsx), shadcn base |
| Card | `Card` (kit.jsx) | `Card` (react/components/ui/card.jsx), shadcn base |
| Pagination | `Pagination` (kit.jsx) | `Pagination` (react/components/ui/pagination.jsx), built on the v1 `Button` |
| Dialog | `Modal` / `SplitModal` | `Dialog` (react/components/ui/dialog.jsx) on its own; it's the base under `Modal` |
| Toast | `toast` (react/components/v2/toast.jsx) | sonner's `toast` directly: the shared Toaster paints its close button orange |
| One-line field | Wrapped `Input`, `SearchBar` `v2` | `MindInput` |

## Never build your own

These get re-made by hand most often. Use the real one.

- Buttons and links: `Action`, `IconBtn`
- Glass card: `Card` / `.glass-card-v2`
- Dropdowns and menus: `GlassTrigger` + `GlassMenuRow`, `SortDropdown`, `FilterDropdown`
- Switch, checkbox, radio tile: `Switch`, `.checkbox-v2`, `.pick-tile-v2`
- Modal (bottom sheet on phones, only the body scrolls): `Modal`
- Toast and inline notice: `toast`, `.inline-notice-v2`
- Search field: `SearchBar` `v2`
- Status pill, empty state, pagination: `Pill`, `Empty`, `Pagination`

## No component fits

1. Check [style-guide.html](styles-and-components/style-guide.html).
2. Compose existing components.
3. Add a variant to the closest one.
4. Only then make a new component: from tokens, with every state (hover,
   focus-visible, active, disabled, loading, empty, error). Add it to the
   library and a row here. Ask the user first.
