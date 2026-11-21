# Project map

Found by `design-harness/setup/scan-project.mjs` on 2026-11-21.
Scanned `animocaminds-frontend` (branch `full-redesign`). Corrected by hand where marked **Confirmed**.
Agents working inside the frontend repo use these paths. Agents outside it use the copies in `styles-and-components/`.

## Tokens

Files with 10 or more CSS variables, most first:

- `src/assets/styles/tokens.css` — 347 variables (206 colour, 42 spacing, 85 type), has a Tailwind `@theme` block
- `src/assets/styles/tokens-v2.css` — 244 variables (70 colour, 0 spacing, 12 type)
- `src/assets/styles/index.css` — 122 variables (34 colour, 5 spacing, 5 type), has a Tailwind `@theme` block

Tailwind config:

- None found

Theme or token files:

- None found

**Confirmed:** `src/assets/styles/tokens-v2.css` is the source of truth for new UI. `tokens.css` is the older system, kept for the scale (spacing, type sizes) and legacy pages. `index.css` wires both into Tailwind.

## Components

- `src/components/ui/` — 31 components
- `src/app/components/billing/` — 23 components
- `src/app/components/` — 16 components
- `src/app/components/dialog/` — 13 components
- `src/app/components/card/` — 9 components
- `src/app/components/card/common/` — 9 components
- `src/app/pages/Profile/components/` — 8 components
- `src/app/components/HeroComposerV2/` — 7 components
- `src/app/components/LaunchMindModal/` — 7 components
- `src/app/components/telegram/` — 3 components

**Confirmed:** new UI uses `src/components/ui/` (shadcn-based), the Profile kit `src/app/pages/Profile/components/kit.jsx`, `Action` in `src/app/components/billing/ui.jsx`, and `src/app/components/glass/`. `src/components/ui/button.jsx` is the v1 button; don't use it for new UI.

## Style guide and Storybook

- Storybook: no
- **Confirmed:** the `/style-guide` route (dev only), from `src/app/pages/StyleGuide/`. Snapshot in `styles-and-components/style-guide.html`.
- `src/app/pages/StyleGuide/ButtonStates.jsx`
- `src/app/pages/StyleGuide/Components.jsx`
- `src/app/pages/StyleGuide/Foundations.jsx`
- `src/app/pages/StyleGuide/Tokens.jsx`
- `src/app/pages/StyleGuide/index.jsx`
- `src/app/pages/StyleGuide/parts.jsx`

## Libraries

- @phosphor-icons/react ^2.1.10
- motion ^12.38.0
- react ^19.2.4
- react-icons ^5.6.0
- class-variance-authority ^0.7.1
- lucide-react ^1.7.0
- tailwindcss ^4.2.2
- @radix-ui/* (12 packages)

## Fonts

- Space Mono
- SF Mono
- Manrope
- Inter

## Existing design docs

- `AGENTS.md`
- `CLAUDE.md`

## Best pages

See [sample-screens/](sample-screens/README.md).
