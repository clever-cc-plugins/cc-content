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

test("writing skills use and report the page questions", () => {
  for (const s of ["blog-article", "landing-page"]) {
    const text = read(`${s}/SKILL.md`);
    assert.match(text, /page-questions\.md/, s);
    assert.match(text, /^(- )?\**Page questions:/m, s);
    assert.match(
      read(`${s}/format-guidelines.md`),
      /- \[ \] .*page questions/i,
      s,
    );
  }
});

test("the unsupported word count is gone", () => {
  assert.doesNotMatch(read("blog-article/format-guidelines.md"), /40[–-]60/);
});
