# UI craft

General UI rules for when the project's DESIGN.md doesn't cover something.
**Where the project's rules disagree with this file, the project wins.** If the
system is built on glass or gradient buttons, those are the system, not slop.

## Start from the content

- Know the screen's one job and its primary action before you lay anything out.
- Use real content from the brief or the product, at realistic lengths. Long
  names, empty fields, 0 items, 500 items.
- Never make things up: no lorem ipsum, invented stats, fake logos, fake
  testimonials, fake user counts or ratings. If content is missing, ask.
- Design every state the screen can be in: empty, loading, error, partial,
  very long content, disabled, success.

## Hierarchy

- One primary action per view. Everything else looks quieter (secondary,
  text button, link).
- Squint test: blur your eyes. You should still see what matters most, what
  matters second, and how things group.
- Use size, weight, colour and space together. Two or three levels of text
  emphasis are usually enough.
- Not everything needs a heading, an icon or a badge.

## Layout and spacing

- Spacing shows grouping. Tight inside a group, more between groups, the most
  between sections. The same gap everywhere means no hierarchy.
- Line things up. Keep shared left edges. Left-align most text. Centre only
  short, single-focus content, like a hero or an empty state.
- Cap reading width at about 60–75 characters, and cap content width on wide
  screens.
- Don't box everything. Try space, then a divider or plain rows, before you
  reach for a card. Never put a card inside a card.
- Let the content pick the layout. Comparable records go in a table, a
  sequence in a list, and only truly 2D content in a grid.
- Match density to use. Tools are denser, marketing pages are airier.

## Type

- Use only the project's type scale. Three or four sizes per screen is plenty.
- Mostly two weights: one for headings, one for body.
- Headings get tighter line height. Body text sits around 1.5.
- Use sentence case in UI. Never use all-caps headlines. Small uppercase labels
  are fine if the system has them.
- Use tabular figures for numbers that line up in columns.

## Colour

- Start neutral. Colour needs a job: action, selection, status or brand moment.
- Use the accent sparingly. If everything is accented, nothing is.
- Status colours only mean status (success, warning, error).
- Contrast: at least 4.5:1 for body text, and 3:1 for large text and control edges.
- Never use colour alone to carry meaning. Add a label or an icon.

## Shape, depth, motion

- Use one radius family. A nested corner should be the outer radius minus the padding.
- Two or three elevation levels, from tokens. Don't stack shadows to show
  hierarchy that spacing should be doing.
- Motion confirms that something changed or arrived. About 150–250ms. Respect
  `prefers-reduced-motion`. No bounce, parallax or scroll-jacking unless the
  system asks for it.

## Controls and interaction

- Every interactive element has hover, focus-visible, active and disabled states.
- Use real `<button>` and `<a>` elements. Every input has a visible label, not
  just placeholder text. Show errors next to the field, in plain words.
- Touch targets are at least 44px. Inputs are at least 16px on mobile so iOS
  doesn't zoom.
- Use the project's one icon set, at consistent sizes. Icons support labels.
  They replace a label only for well-known actions (close, search, menu).

## Copy

- Be specific and short. A button says what happens: "Save changes", not
  "Submit". An error says what to do next.
- No filler subheadings that repeat the headline. No marketing fluff in product UI.

## AI-slop tells

These make UI look machine-made. Avoid them unless the project's system
actually asks for one.

- Purple, indigo or violet-to-blue gradients. Gradient text. Glowing orbs or
  blurred blobs used as decoration.
- Everything in a rounded card with a soft shadow. Cards inside cards.
- A coloured stripe down the left edge of cards or callouts.
- Emoji used as icons or bullets. An icon in a tinted circle next to every heading.
- ✨ sparkle icons and "AI-powered" badges on anything with AI in it.
- The stock landing page: centred hero ("Unlock / Supercharge your…"), a
  three-column grid of icon, title and two lines, a logo strip, testimonials,
  a CTA band. Use these only when the content really calls for them.
- Made-up numbers and social proof: "10x faster", "Trusted by 10,000+ teams", 4.9★.
- Default dashboards: four KPI tiles with green and red arrows and sparklines,
  whether or not anyone needs them.
- Badges and pills everywhere ("New", "Beta", "Pro").
- Every button in the same strong colour. Two or more primary actions competing.
- The same padding and gap on everything. Everything centred.
- Framework defaults instead of the project's look: Inter with Tailwind
  slate/indigo, shadcn's stock theme, Bootstrap blue.
- Light grey text on a tinted background. Thin, light-weight body text.
- Backdrop blur on a flat background, where there is nothing to blur. Neon on
  near-black.
- Hover effects that lift or scale everything. An entrance animation on every element.
- Decorative filler: dot grids, divider flourishes, random abstract shapes.
- Placeholder boxes or generic stock-style art where the project has real assets.

## Final look

Answer these before calling a screen done:

- Can someone tell in two seconds what this screen is for and what to do next?
- Is there exactly one primary action?
- Does every colour, size and space come from a token?
- Does every part use a library component, or a new one added to the library?
- Would this look at home next to the project's existing pages?
- Did anything from the AI-slop list sneak in?
- Are the empty, loading and error states designed?
- Does it hold up at 390px: no horizontal scroll, no wrapped button labels,
  touch targets ≥44px?
