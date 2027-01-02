import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const plugin = new URL("../../plugins/cc-content/", import.meta.url);
const read = (path) => readFileSync(new URL(path, plugin), "utf8");

const agents = readdirSync(new URL("agents/", plugin))
  .filter((file) => file.endsWith(".md"))
  .map((file) => {
    const frontmatter = read(`agents/${file}`).match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
    const field = (key) => frontmatter.match(new RegExp(`^${key}:[ \\t]*(.*?)[ \\t]*$`, "m"))?.[1];
    return { file, name: field("name"), tools: field("tools") };
  });

// Without a `tools` field an agent silently inherits every tool.
test("every agent has a tools allowlist", () => {
  for (const { file, tools } of agents) assert.ok(tools, `${file} has no tools allowlist`);
});

for (const agent of ["format-drafter", "draft-reviewer"]) {
  test(`${agent} can only read`, () => {
    assert.equal(agents.find(({ name }) => name === agent)?.tools, "Read");
  });
}

for (const [skill, agent] of [
  ["atomize", "format-drafter"],
  ["gated-long-form-content", "draft-reviewer"],
]) {
  test(`${skill} dispatches only ${agent}`, () => {
    const types = [...read(`skills/${skill}/SKILL.md`).matchAll(/subagent_type: "([^"]+)"/g)].map((m) => m[1]);
    assert.ok(types.length > 0, `no subagent_type found in ${skill}`);
    for (const type of types) assert.equal(type, `cc-content:${agent}`);
    assert.ok(agents.some(({ name }) => name === agent), `${agent} is not shipped by the plugin`);
  });

  // Without `Agent` the dispatch can fail and the skill falls back to working without the agent.
  test(`${skill} is allowed to dispatch agents`, () => {
    const tools = read(`skills/${skill}/SKILL.md`).match(/^allowed-tools:(.*)$/m)?.[1] ?? "";
    assert.ok(tools.split(",").some((tool) => tool.trim() === "Agent"), `${skill} does not allow the Agent tool`);
  });
}
