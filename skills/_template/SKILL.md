---
name: your-skill-name
description: One or two sentences on what this skill does, in plain words. Use when the agent is asked to do the specific kind of task this covers, named the way a person would ask for it.
---

# Your skill name

Two or three sentences on the problem this skill solves and what goes wrong without it.

## Steps

Write the instructions to the agent as "you". Put them in the order they are done. Say what to check after each step and what to do when the check fails.

1. First step.
2. Second step.
3. Third step.

If the skill has tools, show the exact command:

```bash
node <this skill>/scripts/your-tool.mjs <argument>
```

Move long checklists and reference material into `references/` and point to them from here.

## Report

Say what the agent should tell the person at the end: what changed, what was checked, and what was not.
