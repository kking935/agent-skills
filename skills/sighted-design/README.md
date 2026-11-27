# sighted-design

Design or improve a web screen by looking at it: screenshot the real page at phone and desktop size in light and dark, make one considered design move, look again, then run a measured accessibility audit.

The instructions the agent follows are in [SKILL.md](SKILL.md). This page is for people: what the skill needs, how to use its tools directly, where it came from and what it borrows.

## What you need

- Node 22 or newer.
- Chrome, Chromium or Edge. Set `CHROME_PATH` if it is installed somewhere unusual.
- A page you can run locally.

No packages to install. The screenshot tool talks to the browser's debugging port directly.

## The tools on their own

From this folder:

Screenshot a page at phone and desktop size, in light and dark:

```bash
node scripts/shot.mjs http://localhost:3000/ /tmp/shots/home
```

Only the phone view, only dark, at 320px wide to check reflow:

```bash
node scripts/shot.mjs http://localhost:3000/ /tmp/shots/narrow phone dark --width=320
```

Measure a contrast ratio, optionally with the foreground at reduced opacity:

```bash
node scripts/contrast.mjs '#6B6258' '#FBF7F0'
node scripts/contrast.mjs '#6B6258' '#FBF7F0' 0.6
```

## How this came about

The question was which design guidance is actually worth following when polishing a screen. Instead of picking one, five agents were asked to improve the same screen of a small web app, each through a different lens: a design skill, a critique and accessibility skill, the principles of the book *Refactoring UI*, Apple's Human Interface Guidelines, and WCAG 2.2 AA.

The first round exposed a bigger problem than the choice of lens: none of the agents could see the screen. They were all reasoning from the code. So the experiment was run a second time with fresh agents, the same lenses and the same brief, plus a small tool that let each one screenshot its own work.

| | From the code | With screenshots |
|---|---|---|
| Everything fit on one phone screen | 1 of 5 | 5 of 5 |
| Changed a dark-mode image by guesswork | 4 of 5 | Most left it alone after looking |
| Put a visible label on the main button | 4 of 5 | 5 of 5 |
| Shortened the intro text | 0 of 5 | 4 of 5 |

Two lenses stood out. The design skill produced the only real idea for the screen, and it was also the one that broke the layout worst when it could not see. The WCAG lens found measurable defects that no other lens caught (placeholder text at 2.5:1, a focus ring at 1.7:1, errors a screen reader never announced), and none of those show in a screenshot.

So the skill is that pairing: one pass that designs, one that audits, and both able to see. The screenshot tool turned out to matter more than any of the rulebooks.

What this rests on, and what it doesn't: one screen and one run per condition. The second round's brief also told the agents to check that everything fit, so part of that result is the instruction and not the screenshots. Treat it as a strong hint, not proof.

## Sources

Ideas only; no text is copied from any of these.

- Anthropic's `frontend-design` skill (Apache 2.0): the approach to the design step.
- *Refactoring UI*, by Adam Wathan and Steve Schoger (a commercial book, all rights reserved): hierarchy and secondary actions.
- Apple's Human Interface Guidelines (Apple's copyright, free to read): text sizes and touch targets on a phone.
- WCAG 2.2, from the W3C (W3C document licence): the audit in `references/audit.md`, cited by success criterion number.
