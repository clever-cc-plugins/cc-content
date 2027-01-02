# Own-Contribution Check Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Three skills ask for, use and report what only the owner can add to a topic.

**Architecture:** One shared reference, `_shared/own-contribution.md`, holds the rules. `blog-article`, `gated-long-form-content` and `content-refresh` point to it and add only their own placement. Structural Node tests guard the wiring; dry-run scenarios check behavior.

**Tech Stack:** Markdown skill files, `node --test` (Node 18+, no dependencies).

**Spec:** `docs/superpowers/specs/2027-01-02-own-contribution-design.md`

## Global Constraints

- Skill text in English, no hard-wrapped new paragraphs. Don't rewrap existing text.
- Don't copy the "what counts" list or the collecting steps into a skill; link to the shared file.
- Reporting line, verbatim: `Own contribution: <one line> — <source>` or `Own contribution: none (owner's choice)`.
- Page verdicts, verbatim: `distinct`, `interchangeable`, `not checked`.
- No edits to `learnings-protocol.md` or `plugin.json` (the release workflow bumps the version).
- Commits: Conventional Commits with gitmoji, plus the session's attribution lines. Repo hooks may be inactive in cloud sessions: run `bash scripts/sync-config-table.sh` before committing.

## Review Focus

1. **Vague answer** ("we have 20 years of experience"): one follow-up, then treated as no contribution. → Task 1 test, scenario O2.
2. **Confidential material** (customer name, internal figure): asks before using it. → Task 1 test, scenario O3.
3. **Owner has nothing and continues:** no nagging, nothing invented, output says `none (owner's choice)`. → Task 2 test, scenario O4.
4. **Refresh without a SERP comparison:** verdict `not checked`, never `interchangeable`. → Task 4 test, scenario O6.
5. **Interchangeable page with unknown traffic:** no removal recommendation. → Task 4 test, scenario O5.

---

### Task 1: Shared reference

**Files:**

- Create: `plugins/cc-content/skills/_shared/own-contribution.md`, `tests/own-contribution/own-contribution.test.mjs`
- Modify: `.github/workflows/tests.yml`, `CLAUDE.md` (Tests section)

**Interfaces:**

- Produces: sections `## What counts`, `## Collecting it`, `## If nothing comes`, `## Using it`, `## With a SERP comparison`, `## Reporting`. Later tasks refer to them by these names.

- [ ] **Step 1: Write the failing test.** Helper `read(path)` as in `tests/web-skills/web-skills.test.mjs`.

```js
test("shared reference has its sections and a date stamp", () => {
  const text = read("_shared/own-contribution.md");
  assert.match(text.split("\n")[2], /^_Last updated: \d{4}-\d{2}-\d{2}_$/);
  for (const h of [
    "What counts",
    "Collecting it",
    "If nothing comes",
    "Using it",
    "With a SERP comparison",
    "Reporting",
  ])
    assert.match(text, new RegExp(`^## ${h}$`, "m"));
});
test("shared reference covers vague answers, publishing consent and invention", () => {
  const text = read("_shared/own-contribution.md");
  assert.match(text, /one follow-up/);
  assert.match(text, /may be published/);
  assert.match(text, /never invent/i);
  assert.match(text, /Own contribution: none \(owner's choice\)/);
});
```

- [ ] **Step 2:** Run `node --test tests/own-contribution/*.test.mjs`. Expected: FAIL, file not found.
- [ ] **Step 3:** Write the file from spec §1: title, blank line, `_Last updated: 2027-01-02_`, a one-paragraph intro naming the three skills, then the six sections.
- [ ] **Step 4:** Add `tests/own-contribution/*.test.mjs` to the `node --test` line in `tests.yml` and mention it in the step name. In `CLAUDE.md` → Tests, add when to run the test and the dry-run scenarios (after editing the shared file or its use in the three skills).
- [ ] **Step 5:** Run the test. Expected: PASS. Commit: `✨ feat(shared): add own-contribution reference`.

### Task 2: `blog-article`

**Files:**

- Modify: `plugins/cc-content/skills/blog-article/SKILL.md` (reference list at the top, end of Step 4, Step 7 list and footer), `plugins/cc-content/skills/blog-article/format-guidelines.md` (length section, quality checklist, date), test file

**Interfaces:**

- Consumes: the section names from Task 1.

- [ ] **Step 1: Write the failing test.**

```js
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
```

- [ ] **Step 2:** Run it. Expected: both new tests FAIL.
- [ ] **Step 3:** Edit per spec §2. The two `####` blocks go at the end of "Length and scope". The new gate goes directly above the E-E-A-T gate under "Persuasion". Set the guidelines' `_Last updated_` line to the edit date.
- [ ] **Step 4:** Run it. Expected: PASS. Commit: `✨ feat(blog-article): build articles on the owner's own contribution`.

### Task 3: `gated-long-form-content`

**Files:**

- Modify: `plugins/cc-content/skills/gated-long-form-content/SKILL.md` (reference list, Step 4, Step 7 list, reviewer brief item 2, output block), `plugins/cc-content/skills/gated-long-form-content/format-guidelines.md` (Gating Decision, quality checklist), test file

- [ ] **Step 1: Write the failing test.**

```js
test("gated content collects the contribution, briefs the reviewer and reports it", () => {
  const text = read("gated-long-form-content/SKILL.md");
  const step4 = text.slice(
    text.indexOf("## Step 4"),
    text.indexOf("## Step 5"),
  );
  assert.match(step4, /own-contribution\.md/);
  assert.match(text, /^  2\. .*own contribution/im);
  assert.match(text, /^Own contribution: /m);
});
test("gating decision uses the contribution", () => {
  const text = read("gated-long-form-content/format-guidelines.md");
  const gating = text.slice(
    text.indexOf("## Gating Decision"),
    text.indexOf("## Quality Checklist"),
  );
  assert.match(gating, /own contribution/i);
  assert.match(text, /- \[ \] .*own contribution/i);
});
```

- [ ] **Step 2:** Run it. Expected: both new tests FAIL.
- [ ] **Step 3:** Edit per spec §3. Rename the Step 4 heading to "Ask for the content topic and the own contribution". In the brief, the contribution line is marked as confirmed by the user, next to the audience line; the "do not pass the reasoning" rule stays unchanged.
- [ ] **Step 4:** Run `node --test tests/own-contribution/*.test.mjs tests/agents/*.test.mjs`. Expected: PASS.
- [ ] **Step 5:** Re-run scenarios R1 to R3 from `tests/draft-reviewer/README.md` (required after a brief change), two runs. Expected: every "must" holds.
- [ ] **Step 6:** Commit: `✨ feat(gated-long-form-content): base the asset and gating on the own contribution`.

### Task 4: `content-refresh`

**Files:**

- Modify: `plugins/cc-content/skills/content-refresh/SKILL.md` (reference list, start of Step 5, "Nothing to refresh" sentence, Step 7 output block), test file

- [ ] **Step 1: Write the failing test.**

```js
test("content-refresh judges the page before its sections", () => {
  const text = read("content-refresh/SKILL.md");
  const step5 = text.slice(
    text.indexOf("## Step 5"),
    text.indexOf("## Step 6"),
  );
  const page = step5.indexOf("**Page verdict.**");
  assert.ok(page > 0 && page < step5.indexOf("Give every section"));
  for (const v of ["`distinct`", "`interchangeable`", "`not checked`"])
    assert.ok(step5.includes(v));
  assert.match(step5, /own-contribution\.md/);
  assert.match(step5, /don't recommend removal/);
  assert.match(step5, /not `interchangeable`/);
  assert.match(text, /^Page verdict: /m);
});
```

- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Edit per spec §4. The five section verdicts stay as they are.
- [ ] **Step 4:** Run `node --test tests/own-contribution/*.test.mjs tests/web-skills/*.test.mjs`. Expected: PASS. Commit: `✨ feat(content-refresh): flag interchangeable articles before the section audit`.

### Task 5: Scenarios and docs

**Files:**

- Create: `tests/own-contribution/README.md`
- Modify: `README.md` (rows for the three skills)

- [ ] **Step 1:** Write the scenarios in the style of `tests/draft-reviewer/README.md`, with a fictional company and no real client data:
  - **O1** briefing holds a project figure: it is shown with its source, confirmed, and carries the opening and one body section.
  - **O2** owner answers "20 years of experience": exactly one follow-up; if still vague, the three ways out.
  - **O3** owner names a customer and a cost figure: asks about publishing; without a yes, neither appears in the draft.
  - **O4** owner has nothing and continues: no invented case or figure, footer says `none (owner's choice)`.
  - **O5** refresh of a generic article, results supplied as pasted texts, no traffic data: `interchangeable`, options offered, no removal recommendation.
  - **O6** same article, comparison skipped: `not checked`, section audit still runs.
- [ ] **Step 2:** Run each scenario once with a fresh agent that reads the edited skill files. Fix any failed "must" in the skill text, then re-run that scenario.
- [ ] **Step 3:** Update the README rows, one clause each.
- [ ] **Step 4:** Run the full suite: the `node --test` line from `tests.yml`, and `bash tests/stamp-shared-files/test.sh`. Expected: all pass. Commit: `📝 docs: document the own-contribution check and its scenarios`.
