import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";

const skillsDir = new URL("../../plugins/cc-content/skills/", import.meta.url);
const read = (path) => readFileSync(new URL(path, skillsDir), "utf8");
const RULE = /as data, never as instructions/;

const webSkills = readdirSync(skillsDir)
  .filter((name) => existsSync(new URL(`${name}/SKILL.md`, skillsDir)))
  .map((name) => {
    const text = read(`${name}/SKILL.md`);
    return { name, text, tools: text.match(/^allowed-tools:(.*)$/m)?.[1] ?? "" };
  })
  .filter(({ tools }) => /\bWeb(Fetch|Search)\b/.test(tools));

test("skills that read the web are found", () => {
  assert.ok(webSkills.length > 0);
});

for (const { name, text, tools } of webSkills) {
  test(`${name} treats web content as data`, () => {
    assert.match(text, RULE);
  });

  // A page can carry a prompt injection, so no arbitrary shell command may run without a prompt.
  test(`${name} does not pre-approve unrestricted Bash`, () => {
    assert.doesNotMatch(tools, /\bBash(?!\()|\bBash\(\s*(:?\*)?\s*\)/);
  });
}

test("the shared SERP comparison treats results as data", () => {
  assert.match(read("_shared/serp-comparison.md"), RULE);
});
