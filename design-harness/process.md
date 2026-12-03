# Design process

How to build a page so it comes out designed, not just assembled. A designer
doesn't go straight from brief to code: they settle the content, plan the
layout, build, then look at it with fresh eyes. Follow the same steps.

**When to use it:** a new page, or a new or redesigned section.
**Small changes** (a button, a copy edit, one component): do steps 5–6 only.

## 1. Brief

Write three lines and show them to the user:

- **Goal:** what the page is for, in one sentence.
- **Reader:** who lands on it and what they already know.
- **The one action:** the single thing the page asks the reader to do.

If real content is missing (dates, prices, names, numbers), ask for it.
Never invent stats, quotes, logos or user counts.

## 2. Copy first

Write the headline, section headlines, body and button labels before any
layout, following [spec/voice-and-copy.md](spec/voice-and-copy.md). Layout is
easier to judge with the real words in place.

## 3. Section plan

Pick a pattern from [patterns/](patterns/README.md) for each section. Look at
the closest page in [sample-screens/](sample-screens/README.md) for rhythm and
density. Then show the user:

```
1. Scene hero        — headline, lede, primary CTA        [patterns/scene-hero.md]
2. Proof strip       — 2 numbers + app logos               [patterns/proof-strip.md]
3. Split story       — image right, steps left             [patterns/split-story.md]
4. Closing band      — one line + the same primary CTA     [patterns/closing-band.md]
```

Add a rough ASCII sketch for any section that isn't a straight copy of a
pattern. Say how each one changes on mobile. **Wait for the user's OK.**

If no pattern fits a section, say so in the plan. Propose a layout and flag it
as new, so a designer can turn it into a pattern later.

## 4. Concept image (optional)

If an image-generation skill is installed (for example `generate-concept-ui`),
offer to make a concept image of the planned page. If the user approves an
image, it becomes the visual target for steps 5–8. Skip this step if no image
tool is installed.

## 5. Build

Build with the tokens and components named in [DESIGN.md](../DESIGN.md) and
the values in each pattern. Use real assets from [assets/](assets/README.md).
If an asset is missing, ask; don't leave a placeholder box.

## 6. Checks

Run the check scripts listed in CLAUDE.md on the files you changed. Fix
everything they report.

## 7. Screenshots

Take full-page screenshots at **1440px** and **390px** wide.

- **Claude or Codex:** use the built-in browser.
- **Any other agent:** `node design-harness/checks/screenshot.mjs <url-or-file>`.
  It also reports if the page scrolls sideways.

## 8. Review

Get an independent review of the screenshots, following
[review/reviewer.md](review/reviewer.md):

- **If your tool can start a subagent** (for example Claude Code's
  `design-reviewer` agent), hand it the screenshots, the brief, the section plan,
  and the concept image if there is one. Don't hand it your opinion of the page.
- **If it can't,** do the review yourself as a separate pass. Re-read
  `reviewer.md` and the rubric, look only at the screenshots, and score them
  as if someone else built the page.

## 9. Fix and repeat

Fix what the review found, then repeat steps 6–8. Stop after **2 review
rounds**. Report anything still failing to the user instead of looping.

## 10. Hand over

Tell the user: what you built, the screenshots, the review scores, and anything
that needs their decision (missing assets, labels too long for mobile, new
patterns or tokens you had to add).
