# Rules for agents working in this repo

This repo is public. Everything committed here can be read, copied and cached by anyone, and cannot be reliably taken back. Work as if every line will be read by a stranger evaluating the owner's judgement.

Run the check before every commit and before anything is pushed. It enforces most of what follows:

```bash
node scripts/check.mjs
```

## 1. Nothing private, ever

- No paths from anyone's machine, no email addresses, no keys or tokens, no hostnames or ports of private services.
- No names of the owner's other projects, employers, clients, family members or collaborators. Describe where a skill came from in general terms: "a small web app", not its name.
- No screenshots, logs or transcripts from real work unless the owner has looked at that exact file and said yes.
- Commits use the owner's GitHub no-reply address. Check `git config user.email` before the first commit in a fresh clone. Never set it to a real address.
- If you are unsure whether something is private, treat it as private and ask.

## 2. Nothing is pushed without the owner saying so

- Commit locally as often as you like. Do not push, open a pull request, create a release, change repo settings or change visibility unless the owner has asked for that specific action in this conversation.
- Show the owner any new public-facing wording before it is pushed, quoted in full.
- Never rewrite history that has already been pushed.

## 3. Neutral voice

- Write with no narrator: no "I", no "we", and never from an agent's point of view. State what a skill does, what was tried and what was found.
- Instructions inside a `SKILL.md` address the agent using it as "you". That is fine.
- Plain words, short sentences, no selling. No claim without the evidence beside it.

## 4. Every skill has the same shape

Start from `skills/_template/`. A skill is a folder under `skills/` named in lowercase with hyphens, containing:

- `SKILL.md`: frontmatter (`name` matching the folder, and a `description` that says what the skill does and when to use it), then the instructions and nothing else. Everything in this file is loaded by the agent every time the skill is used, so every line has to earn its place by changing what the agent does.
- `README.md`: for people. What the skill needs, and two required sections:
  - `## How this came about`: the problem that led to it, what was tried, the evidence it rests on, and the limits of that evidence. If the evidence is one run on one case, say so.
  - `## Sources`: every source the skill borrows ideas from, and that source's terms. If there are none, say "None".
- `scripts/` for any tools, and `references/` for longer material the agent reads only when needed.
- A row in the root README's skills table.

Keep `SKILL.md` short enough to read in one go. Move checklists and long detail into `references/`.

## 5. Credit sources and copy nothing

- Ideas can be borrowed. Wording cannot. Write everything in this repo's own words, including short memorable phrases.
- Before publishing, compare the skill against each source it draws on and reword anything that echoes it.
- Record each source and its licence or terms in the skill's `README.md` under `## Sources`, and in the root README's "Sources and credit" table. If you cannot find a source's terms, say that rather than guessing.
- Never copy text out of a book, a paid course or another skill, even with credit, unless its licence clearly allows it and the README says so.

## 6. Tools are tested where they live

- Run every script from this repo's folder, on a real input, before committing it. Say in your report what you ran and what it printed.
- No dependencies unless there is a reason the README states. A tool that needs nothing installed gets used.
- A tool prints a usage line when called with no arguments, exits non-zero on failure, and never prints a secret.
- Tools read keys from the environment and never from a file the agent opens.

## 7. Report honestly

When you finish, say what you changed, what you ran and what it showed, what you did not check, and anything in the repo you think breaks these rules. Do not describe something as tested if you only read it.
