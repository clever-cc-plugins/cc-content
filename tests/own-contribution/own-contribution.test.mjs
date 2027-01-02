import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const skillsDir = new URL("../../plugins/cc-content/skills/", import.meta.url);
const read = (path) => readFileSync(new URL(path, skillsDir), "utf8");

test("shared reference has its sections and a date stamp", () => {
  const text = read("_shared/own-contribution.md");
  assert.match(text.split("\n")[2], /^_Last updated: \d{4}-\d{2}-\d{2}_$/);
  for (const h of ["What counts", "Collecting it", "If nothing comes", "Using it", "With a SERP comparison", "Reporting"])
    assert.match(text, new RegExp(`^## ${h}$`, "m"));
});

test("shared reference covers vague answers, publishing consent and invention", () => {
  const text = read("_shared/own-contribution.md");
  assert.match(text, /one follow-up/);
  assert.match(text, /may be published/);
  assert.match(text, /never invent/i);
  assert.match(text, /Own contribution: none \(owner's choice\)/);
});

test("blog-article collects the contribution after the SERP brief and reports it", () => {
  const text = read("blog-article/SKILL.md");
  const serp = text.indexOf("**Optional SERP brief.**");
  const own = text.indexOf("**Own contribution.**");
  assert.ok(serp > 0 && own > serp && own < text.indexOf("## Step 5"));
  assert.match(text, /own-contribution\.md/);
  assert.match(text, /^Own contribution: /m);
});

test("blog guidelines gate the contribution and cover the two risky types", () => {
  const text = read("blog-article/format-guidelines.md");
  assert.match(text, /- \[ \] .*own contribution/i);
  assert.match(text, /citing .*doesn't count/i);
  assert.match(text, /^#### "What is X" articles$/m);
  assert.match(text, /^#### "Best …" lists with your own product$/m);
});
