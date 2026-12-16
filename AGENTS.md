# Minds design harness — agent rules

You are building **Minds** UI: a campaign or landing page, or a product screen.
Follow these exactly. They override your defaults.

## Keep agent instructions mirrored

`CLAUDE.md` and `AGENTS.md` are mirrors. Whenever you change either file, make the
same change to the other file in the same commit so their contents remain identical.

## Before you write any UI

1. Read [DESIGN.md](DESIGN.md). It is the system.
2. For a new page or section, follow [design-harness/process.md](design-harness/process.md):
   brief → copy → section plan from [patterns](design-harness/patterns/README.md) →
   build → checks → screenshots → independent review.
   For a small change (one component, a copy edit), build and run the checks.

## Where to look

| When you need to… | Read |
|---|---|
| Pick a colour, size, space, radius or shadow | [design-harness/tokens.md](design-harness/tokens.md) |
| Pick a component | [design-harness/components.md](design-harness/components.md) |
| Lay out a section | [design-harness/patterns/](design-harness/patterns/README.md) |
| Set widths, gutters, section spacing | [design-harness/layout.md](design-harness/layout.md) |
| Act on "bigger", "more space", "make it pop"… | [design-harness/intent.md](design-harness/intent.md) |
| Find the token and component files in the frontend repo | [design-harness/project-map.md](design-harness/project-map.md) |

Read only what the task needs.

## The brand is "Minds"

Never write "Animoca Minds" in body copy, headlines, or UI. The lockup
"By Animoca Brands" exists only inside the logo artwork — never retype it as text.

## Non-negotiables

1. **Spacing numbers are literal pixels, and only these 21 are valid:**

   `1, 2, 3, 4, 8, 12, 16, 20, 24, 36, 40, 48, 60, 72, 84, 96, 108, 120, 160, 200, 240`

   `gap-8` is 8px, not 32px. A number outside this list **fails silently** — Tailwind
   resolves it against its built-in 4px scale, so `py-10` renders 40px and the layout
   breaks without an error. When a value falls between tokens, round **down**.
   Common mistakes: `py-5`, `gap-6`, `py-10`, `gap-10`, `py-14`, `gap-14`, `gap-28`, `py-28`.

2. **Never hardcode a color, size, radius, or shadow.** Everything lives in
   [design-harness/styles-and-components/tokens.css](design-harness/styles-and-components/tokens.css). Use `var(--orange)`, not `#fd8d1d`. [tokens.md](design-harness/tokens.md) says which token to use.

3. **Never use inline `style={{}}` for anything in the token system.** It overrides
   responsive classes and causes bugs that look like design mistakes.

4. **Reuse the existing components** (see [components.md](design-harness/components.md)). Do not build a
   one-off button, card, or input. **Change sizes by steps:** "bigger" is the next step on the type,
   spacing or button-size scale, never a new value (see [intent.md](design-harness/intent.md)).

5. **Orange is for action only.** Exactly one orange CTA per section. If there are two,
   one of them is wrong. Orange is never a section/large-block background and never a heading
   color. The headline highlight (at most one phrase) is `--blue-lit`, and the eyebrow above a
   headline is cool grey (`--text-muted-cool`). Outside the CTA, orange appears only as a small,
   non-clickable accent — a status badge, an icon-button hover fill. Never a large fill or a
   full-width bar.

   **Checked controls are not orange.** A checked checkbox is lit blue
   (`.checkbox-v2`); a checked radio is a plain blue disc (`.pick-radio-v2`). An on/off switch that means "running" is green
   (`--gradient-switch-on`).

   **Which CTA color:** `primary` (orange) is the default for a CTA sitting directly on the
   section canvas. Use `secondary` (blue) instead when the CTA is inside a card, or when the
   page background is a warm brown/orange photo tone — orange would either disappear into it
   or read as a second orange competing with the section's real CTA. This doesn't relax the
   one-orange-CTA rule; a blue button in a card was never competing for orange to begin with.

6. **Blue marks the selected state in tabs, dropdowns, and filter toggles — not orange.**
   Active tab label + underline, the selected item in a dropdown menu, the selected icon in a
   segmented/toggle-tab filter (e.g. All / Online / Offline) — all `--blue-lit`. Don't
   confuse a toggle-**tab** filter group (a choice among options, blue) with an on/off
   **switch** (a binary "running" state, green) — same word, different color, different
   component. This selected-state blue isn't a CTA and doesn't compete with the one-orange
   rule above.

7. **The ground is one cool wash; sections don't alternate backgrounds.** Every page sits on
   the v2 wash: wrap the content in `<div class="v2">` inside `<body>`. The wash is painted on
   `body:has(.v2)`, so putting `.v2` on `<body>` itself does nothing. A section changes by what
   it contains — a photograph, a glass band — not by swapping beige and white, and never by a
   hairline rule. The v1 warm canvas and indigo
   band are retired.

8. **No dark mode.** Do not add `prefers-color-scheme` blocks or dark variants.

9. **Mobile inputs must render at ≥16px.** iOS Safari auto-zooms below that. Use
   `text-[16px] md:text-body` on any `input`, `textarea`, or `select`.

10. **Button text is always one line.** Every button carries `whitespace-nowrap` — never
    remove it. Since the label then overflows instead of wrapping, the row has to give:
    put two side-by-side buttons in
    `flex flex-col items-stretch gap-12 sm:flex-row sm:flex-wrap sm:items-center`
    so they stack on mobile. If a stacked button still overflows at 390px, the label is
    too long — **stop and propose shorter wording to the user** instead of picking it
    yourself. Never shrink padding, type, or the size variant to fit a long label.

11. **Never leave a placeholder box where a page needs a real image.** Check
    `design-harness/assets/` first — `artwork/` has info-graphics, avatars, and
    illustrations, `minds-mascot/` has clean Mind cutouts and toy cards, `brand/` has the
    logos and icons. If nothing fits, **stop and ask the user**: say what the page needs
    and which files came closest. Do not generate an image yourself. If the user then
    asks for a new icon or toy card, use the `generate-minds-icons` or
    `generate-minds-figurines` skill, and save the result to the consuming
    project's own `src/images/` (not into `design-harness/assets/`, which is the fixed
    brand library). Both skills need the `image-gen` skill installed
    (https://github.com/derek98765/image-gen); if it's missing, point the user there.

12. **Outline icons use stroke 2, not the Lucide default 1.5.** Set `strokeWidth={2}` on
    every outline icon (2.4 for small chevrons/checks at 14–16px, where 2 still reads thin).
    1.5 renders too thin at UI sizes. Never leave an icon at the library default.

13. **Tags are light solid fills, never gradients.** Status tags, category tags and any
    ordinary label use the kit's `Pill` (tones neutral / cool / success / blue / warning /
    error): a `-soft` wash with matching ink. The gradient `.badge-gradient-v2`
    ("Customizable") is a one-off special badge that marks a configurable Mind. Do **not**
    use it as a tag unless the user explicitly asks for that special tag.

14. **Buttons hug their content.** A button is as wide as its label plus padding; never
    `w-full`, `flex-1` or `w-[...]` on a button by default. Make it full-width only when
    the user asks. On mobile the stacked-row pattern in rule 10 uses `items-stretch`; keep
    that only for the stacked pair, and never stretch a lone button.

**Required skills.** Building pages needs the `responsive-design`
(https://github.com/derek98765/responsive-design) and `image-optimization`
(https://github.com/derek98765/image-optimization) skills installed. Use
`responsive-design` when adapting a layout to tablet or mobile, and `image-optimization`
before shipping any new image. If either is missing, point the user to its repo.

## Before you say you're done

Run the checks and fix anything they report:

```bash
node design-harness/checks/check-spacing.mjs <your-file-or-dir>
node design-harness/checks/check-hardcoded.mjs <your-file-or-dir>
node design-harness/checks/check-button-text.mjs <your-file-or-dir>
node design-harness/checks/check-brand.mjs <your-file-or-dir>
node design-harness/checks/check-doc-refs.mjs <your-file-or-dir> --class-pattern '-v2$' \
  --css design-harness/styles-and-components/tokens.css design-harness/styles-and-components/harness.css
```

`check-brand` catches breaks of DESIGN.md's rules: orange on a headline, all-caps or
mid-weight headlines, a lit button without its shadow, more than one lit orange action in
a file, manual letter-spacing, and legacy appendix tokens. Errors fail; warnings mean
"look at this" (two lit orange buttons can be fine in different views).

`check-doc-refs` catches a `-v2` class that doesn't exist (a made-up or misspelled name
renders unstyled with no error). After syncing from the frontend, also run it on the
harness's own docs: `CLAUDE.md DESIGN.md design-harness`.

Point them at the page or folder you changed (e.g. `src`), not the whole project.

Then walk [design-harness/checks/review-checklist.md](design-harness/checks/review-checklist.md) — it covers what a
script cannot judge. For a new page or section, finish steps 7–9 of the process:
screenshots at 1440px and 390px, then the independent review.

## Which lane to build in

| Situation | Lane |
|---|---|
| Static one-pager, no form logic, needs to open in a browser | `design-harness/styles-and-components/html/starter.html` (loads `tokens.css` and `harness.css`) |
| Has forms, state, routing, or data | `design-harness/styles-and-components/react/` |
| Working inside the `animocaminds-frontend` repo | The repo's own tokens and components. The copies here are for projects outside it. |

## Read these only when the task calls for it

Do not read these by default — they are situational.

| If the page involves… | Read |
|---|---|
| The Minds logo — placement, sizing, a header/footer | [design-harness/spec/brand-logo.md](design-harness/spec/brand-logo.md) |
| The Master Mind or a one-click Mind character | [design-harness/spec/brand-mascot.md](design-harness/spec/brand-mascot.md) |
| Choosing a hero, scene, or character image | [design-harness/spec/brand-imagery.md](design-harness/spec/brand-imagery.md) |
| A specific Mind's icon, or drawing a new icon | [design-harness/spec/brand-iconography.md](design-harness/spec/brand-iconography.md) |
| Writing or rewriting headlines and body copy | [design-harness/spec/voice-and-copy.md](design-harness/spec/voice-and-copy.md) |

## What "good" looks like

[design-harness/styles-and-components/style-guide.html](design-harness/styles-and-components/style-guide.html) shows every token and every component in
`design-harness/styles-and-components/react/`, with how to use each one. When unsure whether your output is
on-brand, compare it against the style guide rather than guessing.

For how sections compose into a page, see [design-harness/patterns/](design-harness/patterns/README.md)
and the annotated shipped pages in [design-harness/sample-screens/](design-harness/sample-screens/README.md).
