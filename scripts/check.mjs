#!/usr/bin/env node
// Checks the repo against the rules in AGENTS.md. Run it before every commit and
// before anything is pushed:
//
//   node scripts/check.mjs
//
// Exits 1 and lists every problem if a rule is broken. No dependencies.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const fail = (file, line, message) =>
  problems.push(`${relative(root, file)}${line ? `:${line}` : ""}  ${message}`);

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === ".git" || name === "node_modules") continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...walk(path));
    else out.push(path);
  }
  return out;
}

const TEXT = /\.(md|mjs|js|ts|json|ya?ml|txt|sh|py)$|^[^.]+$/;
const files = walk(root).filter((f) => TEXT.test(f.split("/").pop()));

// 1. Nothing private. These are shapes, not a list of anyone's details.
const PRIVATE = [
  [/\/(?:Users|home)\/(?!<)[A-Za-z0-9._-]+\//, "a path inside someone's home folder"],
  [/[A-Za-z]:\\Users\\[A-Za-z0-9._-]+\\/, "a path inside someone's home folder"],
  [/\/private\/(?:tmp|var)\//, "a machine-specific temporary path"],
  [/[A-Za-z0-9._%+-]+@(?!users\.noreply\.github\.com|anthropic\.com|example\.(?:com|org))[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, "an email address"],
  [/\b(?:sk|pk|rk)[-_](?:live|test|proj|ant)?[-_]?[A-Za-z0-9]{20,}/, "something shaped like an API key"],
  [/\b(?:ghp|gho|ghs|github_pat)_[A-Za-z0-9_]{20,}/, "something shaped like a GitHub token"],
  [/\bAKIA[0-9A-Z]{16}\b/, "something shaped like an AWS key"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "a private key"],
];
for (const file of files) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((text, i) => {
    for (const [pattern, what] of PRIVATE) {
      if (pattern.test(text)) fail(file, i + 1, `looks like ${what}`);
    }
  });
}

// 2. Neutral voice in everything a reader sees. Code fences and quoted example
//    requests are skipped; so is this script and the rule files that describe the rule.
const VOICE_EXEMPT = new Set(["AGENTS.md", "CONTRIBUTING.md", "CLAUDE.md"]);
const FIRST_PERSON = /(?:^|[^A-Za-z'’"“])(I|I'm|I've|I'd|my|me|we|our|us)(?=[^A-Za-z'’]|$)/;
for (const file of files.filter((f) => f.endsWith(".md"))) {
  if (VOICE_EXEMPT.has(relative(root, file))) continue;
  let inFence = false;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((text, i) => {
      if (text.trim().startsWith("```")) inFence = !inFence;
      if (inFence) return;
      const unquoted = text.replace(/"[^"]*"|“[^”]*”|`[^`]*`/g, "");
      const hit = unquoted.match(FIRST_PERSON);
      if (hit) fail(file, i + 1, `first person ("${hit[1]}"): write it with no narrator`);
    });
}

// 3. Every skill has the same shape.
const skillsDir = join(root, "skills");
const readme = existsSync(join(root, "README.md")) ? readFileSync(join(root, "README.md"), "utf8") : "";
const REQUIRED_HEADINGS = ["## How this came about", "## Sources"];
for (const name of existsSync(skillsDir) ? readdirSync(skillsDir) : []) {
  const dir = join(skillsDir, name);
  if (!statSync(dir).isDirectory()) continue;
  const skillFile = join(dir, "SKILL.md");
  if (!existsSync(skillFile)) {
    fail(dir, 0, "has no SKILL.md");
    continue;
  }
  const body = readFileSync(skillFile, "utf8");
  const front = body.match(/^---\n([\s\S]*?)\n---\n/);
  if (!front) {
    fail(skillFile, 1, "has no frontmatter (name and description between --- lines)");
    continue;
  }
  const field = (key) => front[1].match(new RegExp(`^${key}:\\s*(.+)$`, "m"))?.[1]?.trim();
  const isTemplate = name.startsWith("_");
  if (!field("name")) fail(skillFile, 2, "frontmatter has no name");
  else if (!isTemplate && field("name") !== name) fail(skillFile, 2, `name "${field("name")}" must match its folder "${name}"`);
  const description = field("description") ?? "";
  if (description.length < 60) fail(skillFile, 3, "description is missing or too short to tell an agent when to use the skill");
  if (!/\buse (?:when|it when|this when|for)\b/i.test(description)) fail(skillFile, 3, 'description should say when to use the skill ("Use when ...")');
  // The story and the sources are for people, so they live beside SKILL.md, not in
  // it: everything in SKILL.md is loaded by the agent every time the skill is used.
  const skillReadme = join(dir, "README.md");
  if (!existsSync(skillReadme)) fail(dir, 0, "has no README.md (how it came about, and its sources)");
  else {
    const about = `\n${readFileSync(skillReadme, "utf8")}`;
    for (const heading of REQUIRED_HEADINGS) {
      if (!about.includes(`\n${heading}\n`)) fail(skillReadme, 0, `is missing the section "${heading}"`);
      if (body.includes(`\n${heading}\n`)) fail(skillFile, 0, `has "${heading}", which belongs in the skill's README.md`);
    }
  }
  if (!isTemplate && !readme.includes(`skills/${name}/README.md`)) fail(skillFile, 0, "is not listed in the README's skills table");
}

// 4. Scripts at least parse.
for (const file of files.filter((f) => /\.(mjs|js)$/.test(f))) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) {
    const reason = result.stderr.split("\n").find((l) => /Error/.test(l)) ?? "syntax error";
    fail(file, 0, `does not parse: ${reason.trim()}`);
  }
}

// 5. The repo-level files exist.
for (const name of ["LICENSE", "README.md", "AGENTS.md", "CONTRIBUTING.md"]) {
  if (!existsSync(join(root, name))) fail(join(root, name), 0, "is missing");
}

if (problems.length) {
  console.error(`${problems.length} problem${problems.length === 1 ? "" : "s"}:\n`);
  for (const p of problems) console.error(`  ${p}`);
  console.error("\nSee AGENTS.md for the rules.");
  process.exit(1);
}
console.log(`ok: ${files.length} files checked, no private details, neutral voice, every skill complete`);
