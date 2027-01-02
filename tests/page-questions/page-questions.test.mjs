import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const skills = new URL("../../plugins/cc-content/skills/", import.meta.url);
const read = (p) => readFileSync(new URL(p, skills), "utf8");

test("shared reference covers sources, limits and open questions", () => {
  const text = read("_shared/page-questions.md");
  for (const h of [
    "Finding the questions",
    "Using them",
    "Limits",
    "Reporting",
  ])
    assert.match(text, new RegExp(`^## ${h}$`, "m"));
  for (const c of ["question", "target_url", "market", "kind", "decision"])
    assert.ok(text.includes(`\`${c}\``), c);
  assert.match(text, /trailing slash/);
  assert.match(text, /`dropped`/);
  assert.match(text, /never invent/i);
  assert.doesNotMatch(text, /\d+\s*[–-]\s*\d+[ -]words?/);
});
