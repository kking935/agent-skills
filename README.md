# agent-skills

Skills for coding agents such as Claude Code. Each skill is a folder with a `SKILL.md` that tells the agent when to use it and what to do, plus any scripts it needs.

Every skill here has a "How this came about" section: what problem led to it, what was tried, and what evidence it rests on, including the limits of that evidence.

These skills are written and tested with Claude Code.

## Skills

| Skill | What it does |
|---|---|
| [sighted-design](skills/sighted-design/SKILL.md) | Design or improve a web screen by looking at it: screenshot the real page at phone and desktop size in light and dark, make one considered design move, look again, then run a measured accessibility audit. |

## Install

Copy a skill's folder into your skills directory.

For every project on your machine:

```bash
git clone https://github.com/kking935/agent-skills.git
cp -R agent-skills/skills/sighted-design ~/.claude/skills/
```

For one project only, copy it into that project's `.claude/skills/` folder.

The agent picks a skill up from its description. You can also ask for it by name: "use the sighted-design skill on the settings page".

## sighted-design

### What you need

- Node 22 or newer.
- Chrome, Chromium or Edge. Set `CHROME_PATH` if it is installed somewhere unusual.
- A page you can run locally.

No packages to install. The screenshot tool talks to the browser's debugging port directly.

### The tools on their own

Screenshot a page at phone and desktop size, in light and dark:

```bash
node skills/sighted-design/scripts/shot.mjs http://localhost:3000/ /tmp/shots/home
```

Only the phone view, only dark, at 320px wide to check reflow:

```bash
node skills/sighted-design/scripts/shot.mjs http://localhost:3000/ /tmp/shots/narrow phone dark --width=320
```

Measure a contrast ratio, optionally with the foreground at reduced opacity:

```bash
node skills/sighted-design/scripts/contrast.mjs '#6B6258' '#FBF7F0'
node skills/sighted-design/scripts/contrast.mjs '#6B6258' '#FBF7F0' 0.6
```

### How this came about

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

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Coding agents working in this repo follow [AGENTS.md](AGENTS.md). Both come down to one command, which checks for private details, voice, and that every skill states its evidence and its sources:

```bash
node scripts/check.mjs
```

## Sources and credit

The skills in this repo are written from scratch. They borrow ideas from the sources below, and copy no text from any of them.

| Source | What it informed | Its terms |
|---|---|---|
| Anthropic's `frontend-design` skill | The approach to the design step in sighted-design: choices grounded in the subject, one risk, restraint, avoiding templated defaults | Apache 2.0 |
| *Refactoring UI*, by Adam Wathan and Steve Schoger | Hierarchy, and making secondary actions look secondary | A commercial book, all rights reserved. Worth buying. |
| Apple's Human Interface Guidelines | Text sizes and touch targets for a phone | Apple's copyright; published free to read |
| WCAG 2.2, from the W3C | The audit checklist. Success criteria are cited by number and described in this repo's own words. | W3C document licence |

sighted-design works alongside a dedicated design skill such as `frontend-design`. It does not include or replace one.

## Licence

MIT, for the text and code in this repo. See [LICENSE](LICENSE). The sources above keep their own terms.
