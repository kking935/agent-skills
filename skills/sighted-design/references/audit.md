# Accessibility audit

Run this after the design looks right. Each item names the WCAG 2.2 success criterion it comes from. Level AA unless marked. "Measure" means run `scripts/contrast.mjs`, not judge by eye.

Check light and dark mode separately: a pair that passes in one often fails in the other.

## Contrast

- **Text, 1.4.3.** Measure every text and background pair the screen uses. 4.5:1 for body text; 3:1 for large text (24px, or 19px bold).
  - Include placeholder text. Framework defaults for placeholders usually fail.
  - Include text at reduced opacity. Pass the opacity as the third argument.
  - Include text sitting on a button fill, and each state of that button (hover, pressed, disabled is exempt).
- **Controls and graphics, 1.4.11.** 3:1 for anything needed to find or understand a control: an icon that is the only label, a text field's border, a toggle's state, a focus ring.
  - A border around a button with visible text inside is exempt, because the text identifies it.
- **Text over a gradient or an image.** Measure against the worst spot behind the text, which a screenshot will show you and the code will not.

## Keyboard and focus

- **Everything works by keyboard, 2.1.1.** Tab to every control. Enter or Space activates it.
- **Order makes sense, 2.4.3.** Focus moves in reading order. When a control disappears after it is used, focus goes somewhere sensible (the new heading, the next control), not back to the top of the page.
- **Focus is visible, 2.4.7.** Measure the focus ring against what is behind it: 3:1 (1.4.11). A browser's default ring can be near-white in dark mode and disappear against a pale control.
- **Focus is not hidden, 2.4.11.** A sticky header or a floating button must not cover the focused control.

## Names and structure

- **Every control has a name, 4.1.2.** An icon-only button needs one. Prefer a visible label; a first-time user needs it as much as a screen-reader user does.
- **The name starts with the visible words, 2.5.3.** If the button shows "Record", its accessible name must start with "Record", or voice control cannot press it.
- **The name tracks the state.** A button that is disabled while something is sending should not still announce "Start".
- **Images, 1.1.1.** Decoration is hidden from screen readers (empty alt, aria-hidden). Informative images have a text alternative.
- **Structure, 1.3.1.** One h1, headings in order, lists marked up as lists, inputs tied to their labels.
- **Inputs have labels or instructions, 3.3.2.**

## Changes on the page

- **Status messages are announced, 4.1.3.** An error that appears later needs `role="alert"`; a progress or success line needs `role="status"`. A region that is added to the page at the same moment as its text is missed by some screen readers, so prefer one that is already present and gets filled in.
- **Nothing unexpected on focus or input, 3.2.1 and 3.2.2.** Focusing or typing must not navigate or submit by surprise.

## Size, reflow and spacing

- **Tap targets, 2.5.8.** At least 24 by 24 CSS px to pass; aim for 44 by 44 on anything used on a phone, with space between neighbours.
- **Reflow, 1.4.10.** At 320px wide, no sideways scrolling. `shot.mjs --width=320` shows it.
- **Text can grow, 1.4.4.** At 200% text size nothing is clipped or overlaps.
- **Text spacing, 1.4.12.** Wider line, letter and word spacing must not cut text off. Fixed heights on text containers are the usual cause.

## Motion

- **Moving content, 2.2.2.** Anything that starts by itself and runs longer than five seconds can be paused or stops by itself. A pulse that loops forever next to something the person is reading fails.
- **Reduced motion.** Under the system's reduced-motion setting, turn off animation that is not essential (`prefers-reduced-motion`). 2.3.3 is level AAA, but honouring the setting is cheap and expected.

## Report

For each failure: the criterion, the measured number or what you observed, and the fix. List separately anything you found but could not fix, and anything that is AAA only.
