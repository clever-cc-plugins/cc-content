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

test("refresh audits page questions, also without a keyword", () => {
  const text = read("content-refresh/SKILL.md");
  const step3 = text.slice(
    text.indexOf("## Step 3"),
    text.indexOf("## Step 4"),
  );
  const step5 = text.slice(
    text.indexOf("## Step 5"),
    text.indexOf("## Step 6"),
  );
  assert.match(step3, /page-questions\.md/);
  assert.match(step3, /`none` row.*`approved` or `changed`/);
  assert.match(step5, /unanswered question/);
  assert.match(text, /^Page questions: /m);
});

test("press release aims at coverage, not at signals", () => {
  const text = read("press-release/format-guidelines.md");
  assert.doesNotMatch(text, /AI systems\s+reward/);
  assert.doesNotMatch(text, /AI-system pickup/);
  assert.match(text, /coverage is the goal/);
  assert.match(read("press-release/SKILL.md"), /offsite plan/i);
});

test("gaps found in the dry runs stay closed", () => {
  const text = read("_shared/page-questions.md");
  assert.match(text, /`changed` counts as approved/);
  assert.match(text, /assigned to another page/);
  assert.match(text, /Ask the owner once/);
  assert.match(read("landing-page/SKILL.md"), /ask for the page's URL/);
  assert.match(read("content-refresh/SKILL.md"), /held back/);
  assert.match(read("press-release/SKILL.md"), /until it is supplied/);
});

test("the reader's question wins in the text, and the skill can propose questions", () => {
  const text = read("_shared/page-questions.md");
  assert.match(text, /reader's question wins in the text/);
  assert.match(text, /up to five/);
  assert.match(text, /Undisputed basics.*own-contribution\.md/);
  assert.match(read("blog-article/SKILL.md"), /ask for the page's URL/);
  for (const s of ["blog-article", "landing-page", "content-refresh"])
    assert.match(
      read(`${s}/SKILL.md`),
      /page-questions\.md` → [^.]*Reporting/,
      s,
    );
  assert.match(read("press-release/SKILL.md"), /not ready to send/);
});
