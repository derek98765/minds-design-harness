# Reading the user's request

People describe design changes in loose words. Turn each one into a move on
the design system, never into a new value.

## The rule

- **Move along a ladder** in [tokens.md](tokens.md#ladders). "Bigger" means the
  next step up, not "a few pixels more".
- **One step by default.** "A bit" or "slightly" = one step. "Much" = two steps,
  at most.
- **Say what you did:** "Headline `text-h3` → `text-h2`."
- **At the end of a ladder?** Say so and suggest another way (weight,
  position, space). Don't invent a value.
- **Not sure which element they mean?** Ask, and name the two likeliest.

## Common requests

| They say | Do | Don't |
|---|---|---|
| Bigger / smaller (text) | Type one step up or down | Set a px size |
| Bigger / smaller (button) | Button size one step (`sm` 32 → `md` 38 → `lg` 44; marketing buttons are 48) | Change its padding or type |
| More space / breathing room | Gap between groups one step up the spacing scale (e.g. 36 → 40 → 48) | Change the space inside a group, or use a number off the scale |
| Tighter / more compact | Gap one step down; consider a denser pattern | Go below the smallest step |
| Rounder / sharper | Radius one step | Make a new radius |
| Bolder | Headlines are already 800 (the top). For body, 400 → 700 on a word or phrase. | 500/600 on headlines or body |
| Darker / lighter (text) | The next text role: `--text-muted-cool` → `--text-body-cool` → `--text-title-cool` | Pick a hex, or switch to warm grey |
| Make it pop / stand out | Raise hierarchy: size, position or more space around it. For one phrase in a headline, `--blue-lit`. | Make it orange (orange is only for the action), add a glow or a gradient |
| More important / the main thing | Make it the view's primary action, and demote the old one | Have two primaries |
| Cleaner / less busy | Remove things: borders, badges, icons, extra text. Then add space. | Shrink everything |
| Make it more modern / premium / fun | Ask for an example they like. Map it to patterns and tokens. More Minds art is usually the answer for "fun". | Restyle from your own taste, or add emoji |
| Like the homepage / like page X | Reuse that page's [patterns](patterns/README.md) and components | Copy its values by hand |
| Move it up / down | Change the order. Keep the spacing levels. | Nudge with margins |
| Make it orange / more brand | Orange only if it becomes the view's one primary action. Selection is `--blue-lit`. | Orange headings, fills or a second orange button |

## When the request breaks a rule

Do what they asked only if it doesn't break DESIGN.md. If it does, say which
rule and offer the closest version that fits. Example: "Two orange buttons
breaks the one-orange-action rule. I've made the second one secondary. Want
it orange anyway?"
