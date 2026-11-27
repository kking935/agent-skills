# agent-skills

Skills for coding agents such as Claude Code. Each skill is a folder with a `SKILL.md` that tells the agent when to use it and what to do, plus any scripts it needs.

Each skill folder also has a `README.md` for people, with a "How this came about" section: what problem led to the skill, what was tried, and what evidence it rests on, including the limits of that evidence. That stays out of `SKILL.md` on purpose, so the agent only loads what it needs to do the work.

These skills are written and tested with Claude Code.

## Skills

| Skill | What it does |
|---|---|
| [sighted-design](skills/sighted-design/README.md) | Design or improve a web screen by looking at it: screenshot the real page at phone and desktop size in light and dark, make one considered design move, look again, then run a measured accessibility audit. |

## Install

Copy a skill's folder into your skills directory.

For every project on your machine:

```bash
git clone https://github.com/kking935/agent-skills.git
cp -R agent-skills/skills/sighted-design ~/.claude/skills/
```

For one project only, copy it into that project's `.claude/skills/` folder.

The agent picks a skill up from its description. You can also ask for it by name: "use the sighted-design skill on the settings page".

## How this repo is kept

Coding agents working here follow [AGENTS.md](AGENTS.md): nothing private, a neutral voice, every skill stating its evidence and its sources, and nothing pushed without the owner saying so. One command checks most of it:

```bash
node scripts/check.mjs
```

This is a personal collection and is not looking for contributions. Fork it or copy from it freely.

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
