---
name: sighted-design
description: Design or improve a web screen by looking at it. Screenshot the real page at phone and desktop size in light and dark, make one considered design move, look again, fix what the picture shows, then run a measured accessibility audit. Use when asked to design, redesign, polish, restyle or review a page or component in a web app that can be run locally, especially when the change will be judged by eye or used on a phone.
---

# Sighted design

Reasoning about a layout from its code produces confident changes that break on screen: buttons pushed below the first screen, lines that wrap badly, an image that vanishes in dark mode. This skill is a loop that keeps a picture of the real page in front of you while you work, and an audit that catches what a picture cannot show.

It has three parts, in this order: **look, design, audit**. Do not skip the first look and do not skip the last one.

## 1. Look before you touch anything

Get the page running locally (the project's own dev server; do not deploy anything). Then take the baseline:

```bash
node <this skill>/scripts/shot.mjs http://localhost:3000/the-page /tmp/shots/before
```

That writes four pictures: phone light, phone dark, desktop light, desktop dark. Open every one. Read them the way a first-time user would, on the phone views first, and write down:

- What is the one thing this screen wants the person to do? Is it the most obvious thing on the screen, and does it say what it does in words?
- What can be seen without scrolling on the phone? What important thing is cut off?
- What is said twice (a paragraph listing the buttons that sit right under it)?
- What looks wrong only in dark mode?
- What looks like a template: a small all-caps label over a heading, identical cards, decoration that says nothing about the subject?

If the page needs sign-in and you cannot see it, say so. Do not design a screen you have not seen and then describe it as checked.

## 2. Design: one move, then restraint

Decide what the screen is for and who uses it before deciding how it looks. An older first-time user on a phone needs different things from an analyst at a desk.

- **Make one considered move.** Find the single change that would make the screen feel made for its subject (two separate elements becoming one scene, the primary action finally labelled, type doing real work) and take your one risk there. Keep everything around it quiet.
- **Design the primary action first.** Make it unmistakable and give it a visible label that says what happens when it is pressed. An icon alone leaves people guessing.
- **Make secondary actions look secondary.** Fewer borders, less weight, not smaller text. A plain text button is often enough.
- **Cut words.** Each sentence does one job. Delete text that repeats what the controls already say. Write from the user's side: what they can do, not how the system works.
- **Remove template habits.** No all-caps eyebrow labels, no ornament for its own sake, no numbered steps for things that are not a sequence.
- **Size for a phone.** Body text around 16 to 18px, tap targets at least 44px with space between them, everything important on the first screen.
- **Stay inside the project's design system.** Use its existing colours, type and spacing tokens. Do not introduce new colours or fonts to solve a layout problem.

## 3. Look again, and believe the picture

After each round of changes, screenshot again (at least phone light and phone dark; desktop at least once) and open the pictures. Check, specifically:

- Does everything important still fit on the first phone screen?
- Did any line wrap to leave one word alone? Did anything overlap or fall off an edge?
- Is every image and icon still legible in dark mode?
- Is the primary action still the first thing the eye lands on?
- Did a change you were confident about actually improve it? If the picture says no, undo it.

Fix what you see. Two or three rounds is normal. Stop when it is good, not when it is different. If something already looks right in the screenshot, leave it alone: do not adjust what you cannot show to be broken.

Use `--width=320` to check that nothing needs sideways scrolling on a narrow phone.

## 4. Audit what a screenshot cannot show

A screen can look finished and still fail people. Work through `references/audit.md`. The short version:

- **Measure contrast, do not eyeball it.** `node <this skill>/scripts/contrast.mjs '#text' '#background' [opacity]`. Body text needs 4.5:1; large text, icons, control boundaries and focus rings need 3:1. Check placeholder text, text at reduced opacity, and dark mode separately.
- **Keyboard:** every control reachable, in a sensible order, with a focus ring you can actually see against what is behind it.
- **Names:** every control has a name, and the name a screen reader says starts with the words on screen. Decorative images are hidden from it.
- **Changes are announced:** errors and status messages that appear later are announced, not just shown.
- **Motion:** anything that pulses or moves stops under the reduced-motion setting, and nothing loops forever.

Fix every failure you can. List the ones you could not fix and why.

## 5. Report honestly

Say what you changed and why, what you looked at (which sizes and modes), and what you did not check. Name any decision you made or reversed because of a screenshot. Attach or point to the before and after pictures. If you never saw the page, say that plainly.

## How this came about

It came out of a small experiment: five agents improved the same screen, each through a different design lens (a design skill, a critique and accessibility skill, the principles of the book *Refactoring UI*, Apple's Human Interface Guidelines, and WCAG 2.2 AA), first working only from the code and then again with screenshots. Working blind, four of the five pushed controls off the first phone screen and four altered a dark-mode image by guesswork. With screenshots, all five fit the screen, and most left the image alone once they had looked at it. The lens that designed best took the most risk and gained the most from seeing; the WCAG lens found real defects no other lens measured, none of which show in a picture. That is one screen and one run per condition, so treat it as a strong hint, not proof.

This skill is the combination the experiment pointed to: one lens that designs, one that audits, and both able to see. It pairs well with a dedicated design skill for the creative step; it does not replace one.

## Sources

Ideas only; no text is copied from any of these.

- Anthropic's `frontend-design` skill (Apache 2.0): the approach to the design step.
- *Refactoring UI*, by Adam Wathan and Steve Schoger (a commercial book, all rights reserved): hierarchy and secondary actions.
- Apple's Human Interface Guidelines (Apple's copyright, free to read): text sizes and touch targets on a phone.
- WCAG 2.2, from the W3C (W3C document licence): the audit in `references/audit.md`, cited by success criterion number.
