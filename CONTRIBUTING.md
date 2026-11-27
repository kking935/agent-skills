# Contributing

Thanks for looking. This is a small personal collection, so the bar for adding a skill is that it has been used for real and comes with its evidence.

## Adding or changing a skill

1. Copy `skills/_template/` to `skills/your-skill-name/` and fill it in.
2. Put only instructions in `SKILL.md`: the agent loads all of it every time. The skill's `README.md` is for people and needs two sections:
   - **How this came about**: the problem, what was tried, the evidence, and the limits of that evidence.
   - **Sources**: what the skill borrows ideas from, and each source's terms.
3. Add a row to the skills table in the README, and a row to "Sources and credit" for any new source.
4. Run every script from this folder on a real input.
5. Run the check, and fix what it reports:

   ```bash
   node scripts/check.mjs
   ```

## The rules, briefly

- **Nothing private.** No local paths, emails, keys, or names of people, clients or other projects.
- **Neutral voice.** No "I" or "we" in the skills or the README.
- **Your own words.** Borrow ideas, credit them, copy no text.
- **No dependencies** unless the README explains why.
- **Say what the evidence does not show.**

The full version, written for coding agents, is in [AGENTS.md](AGENTS.md).

## Licence

By contributing you agree that your contribution is released under the repo's [MIT licence](LICENSE).
