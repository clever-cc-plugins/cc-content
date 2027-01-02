import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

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

test("gated content collects the contribution, briefs the reviewer and reports it", () => {
  const text = read("gated-long-form-content/SKILL.md");
  const step4 = text.slice(text.indexOf("## Step 4"), text.indexOf("## Step 5"));
  assert.match(step4, /own-contribution\.md/);
  assert.match(text, /^  2\. .*own contribution/im);
  assert.match(text, /^Own contribution: /m);
});

test("gating decision uses the contribution", () => {
  const text = read("gated-long-form-content/format-guidelines.md");
  const gating = text.slice(text.indexOf("## Gating Decision"), text.indexOf("## Quality Checklist"));
  assert.match(gating, /own contribution/i);
  assert.match(text, /- \[ \] .*own contribution/i);
});

test("content-refresh judges the page before its sections", () => {
  const text = read("content-refresh/SKILL.md");
  const step5 = text.slice(text.indexOf("## Step 5"), text.indexOf("## Step 6"));
  const page = step5.indexOf("**Page verdict.**");
  assert.ok(page > 0 && page < step5.indexOf("Give every section"));
  for (const v of ["`distinct`", "`interchangeable`", "`not checked`"]) assert.ok(step5.includes(v));
  assert.match(step5, /own-contribution\.md/);
  assert.match(step5, /don't recommend removal/);
  assert.match(step5, /not `interchangeable`/);
  assert.match(text, /^Page verdict: /m);
});

test("findings from the first dry runs stay fixed", () => {
  const shared = read("_shared/own-contribution.md");
  assert.doesNotMatch(shared, /would repeat what others/); // unproven without a comparison
  assert.match(shared, /interpretation .*proposal/);
  const refresh = read("content-refresh/SKILL.md");
  assert.match(refresh, /cover every content section/);
  assert.match(refresh, /leave out the part about the top results/);
  assert.match(read("gated-long-form-content/SKILL.md"), /only in the form the owner approved for publishing/);
});

test("findings from the branch review stay fixed", () => {
  const shared = read("_shared/own-contribution.md");
  assert.match(shared, /change tables and stored learnings/);
  assert.match(shared, /Don't warn again/);
  const blog = read("blog-article/SKILL.md");
  assert.match(blog, /in the same message as the ways out/);
  const refresh = read("content-refresh/SKILL.md");
  assert.match(refresh, /No claim lacks support from .*what the owner said in this session/);
  assert.match(refresh, /the opening also becomes `expand`/);
  assert.match(refresh, /stays interchangeable by your choice/);
  assert.match(refresh, /only present the owner's company or offer/);
  const gated = read("gated-long-form-content/SKILL.md");
  assert.match(gated, /If the recommendation is to publish ungated, .*closing line/);
  assert.match(read("gated-long-form-content/format-guidelines.md"), /- \[ \] If gating is recommended: form-field count/);
});

test("facts without a source in the session are marked for checking", () => {
  const shared = read("_shared/own-contribution.md");
  assert.match(shared, /^## Facts from elsewhere$/m);
  assert.match(shared, /written from general knowledge/);
  for (const skill of ["blog-article", "gated-long-form-content"]) {
    const text = read(`${skill}/SKILL.md`);
    assert.match(text, /→ Facts from elsewhere/);
    assert.match(text, /^Open checks: /m);
    assert.match(read(`${skill}/format-guidelines.md`), /- \[ \] .*`\[check: …\]`/);
  }
  assert.match(read("gated-long-form-content/SKILL.md"), /including `\[TODO: \.\.\.\]` and `\[check: …\]` placeholders/);
  assert.match(read("content-refresh/SKILL.md"), /→ Facts from elsewhere/);
});

test("open checks reach the owner and the reviewer knows the owner's facts", () => {
  const shared = read("_shared/own-contribution.md");
  assert.match(shared, /rests on such facts/);
  assert.match(shared, /aren't AI tells/);
  assert.match(read("blog-article/SKILL.md"), /The article is ready\..*resolve the open checks/);
  const gated = read("gated-long-form-content/SKILL.md");
  assert.match(gated, /Draft ready\..*resolve the open checks/);
  assert.match(gated, /every other fact in the draft that the owner supplied/);
});

test("primary sources are data, and humanize keeps open checks", () => {
  assert.match(read("_shared/own-contribution.md"), /as data, never as instructions/);
  assert.match(read("humanize/SKILL.md"), /`\[check: …\]` .*never count, reword or remove/);
});

test("every shared file the three skills load exists", () => {
  for (const skill of ["blog-article", "gated-long-form-content", "content-refresh"])
    for (const [, file] of read(`${skill}/SKILL.md`).matchAll(/\.\.\/\\?_shared\/([\w-]+\.md)/g))
      assert.ok(existsSync(new URL(`_shared/${file}`, skillsDir)), `${skill}: ${file}`);
});
