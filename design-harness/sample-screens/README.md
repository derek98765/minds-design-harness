# Sample screens

Full-page screenshots of shipped Minds pages. Use them to match the design
team's density, rhythm and finish. The design reviewer compares new pages
against the closest one.

Desktop only so far. Files 01–03 are 1920×1080 viewport captures; 04–08 are
1440 wide, stitched from scrolled shots. **Mobile (390px) captures are still to
do.**

## 01 Homepage — marketing

`homepage/01-homepage-desktop-20261020-1534.png`

- **Patterns, top to bottom:** [Scene hero](../patterns/scene-hero.md),
  [Proof strip](../patterns/proof-strip.md), [Spotlight + rail](../patterns/spotlight-rail.md),
  [Chat band](../patterns/chat-band.md), [Centred hub](../patterns/centred-hub.md),
  [Story card](../patterns/story-card.md), [Steps + art](../patterns/steps-art.md)
  with the inset [Blue ask](../patterns/blue-ask.md) panel, closing Blue ask band, footer.
- **What makes it work:**
  - Every section leads with real 3D Minds art. No icon grids, no placeholder shapes.
  - Every section has a different layout; the spacing and width stay the same.
  - Blue surfaces at the start, middle and end break up the pale wash.
  - Only three orange buttons on the whole page, and two of them are the same ask.
- **Copy this:** the section order logic, one idea per section, eyebrow +
  `text-h1` + lede on every wash section.
- **Don't copy this:** the hero's tour and composer, the app marquee, the
  count-up numbers. They're product features, not layout.

## 02–03 Launch a Mind — modal flow

`onboarding/02-launch-mind-desktop-20261020-1536.png` (Custom),
`onboarding/03-launch-mind-templates-desktop-20261020-1536.png` (Templates)

- **What makes it work:**
  - A split modal: a large character image on the left, a short form on the right.
    The character makes a form feel friendly.
  - One field group, one orange button, centred under the form.
  - The mode switch (Templates / Custom) is a pill tab group with blue for selected.
- **Copy this:** the split modal (`SplitModal`) for any short sign-up or setup step.
- **Don't copy this:** the blurred homepage behind it; that's just the page under the modal.

## 04–08 Profile — product pages

`profile/04-profile-home-…`, `05-profile-my-minds-…`, `06-profile-mind-detail-…`,
`07-profile-referral-…`, `08-profile-connectors-…`

- **What makes it work:**
  - App frame: floating nav, a glass rail on the left, content in the middle.
  - Denser than marketing: `text-h4` page titles, `text-item-title` rows,
    lists instead of cards where items are alike (Recent activities).
  - One orange action per view (e.g. "Get your link" in the referral card);
    everything else is blue links, icons or quiet buttons.
  - Even product pages use Minds art: the home banner, toy cards, the referral card.
- **Copy this:** for any signed-in or tool-like page, follow these, not the homepage.
- **Don't copy this:** the real account data in the shots (names, email, messages).
