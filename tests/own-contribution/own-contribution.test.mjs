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
