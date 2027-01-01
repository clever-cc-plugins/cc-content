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

test("format-drafter can only read", () => {
  assert.equal(agents.find(({ name }) => name === "format-drafter")?.tools, "Read");
});

test("atomize dispatches only agents this plugin ships", () => {
  const types = [...read("skills/atomize/SKILL.md").matchAll(/subagent_type: "([^"]+)"/g)].map((m) => m[1]);
  assert.ok(types.length > 0, "no subagent_type found in atomize");
  const shipped = agents.map(({ name }) => `cc-content:${name}`);
  for (const type of types) assert.ok(shipped.includes(type), `${type} is not shipped by the plugin`);
});
