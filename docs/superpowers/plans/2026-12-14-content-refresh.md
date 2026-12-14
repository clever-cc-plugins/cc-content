# content-refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add `_shared/serp-comparison.md`, the `content-refresh` skill, a SERP brief step in `blog-article`, and a review window in `content-performance-review`.

**Architecture:** One shared reference (SERP comparison) used by two skills; a new skill that audits and rewrites existing blog articles and landing pages section by section. No test runner for skill text: "tests" are structural `grep` checks written before each change (kept in the git-ignored plan workspace), plus a scenario walkthrough; `bash tests/stamp-shared-files/test.sh` must stay green.

**Tech Stack:** Markdown skill files, `prettier` (PostToolUse hook), pre-commit (gitleaks, stamp-shared-files, sync-config-table).

**Spec:** `docs/superpowers/specs/2026-12-14-content-refresh-design.md`

## Global Constraints

- Branch `feat/content-refresh`. Checks live in `.superpowers/sdd/2026-12-14-content-refresh/`, run from the repo root.
- No reference to cc-concept files. No edit to `learnings-protocol.md` or `plugin.json`. No hard-wrapped paragraphs.
- Commits: Conventional Commits with gitmoji, ending `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Values: top 5 results by default, up to 10 on request; verdicts `keep`/`update`/`expand`/`cut`/`new section`; 28 days after publishing, 3 days lag; change markers `<!-- changed: … -->`.

## Review Focus

1. **Accurate page, nothing to do:** every section `keep` → the skill says so and changes nothing, no date change. → Task 2 assertion, scenario S1.
2. **No SERP tool and no web search:** asks for pasted URLs/texts; without them, the refresh runs on context only and says the comparison was skipped. → Task 1 assertion, scenario S2.
3. **A result page is the own site's other page:** listed as a possible competitor, not as a source to match. → Task 1 assertion, scenario S3.
4. **Keyword map row says `redirect` or `none`:** `keyword-targets.md` → Special rows applies (don't refresh a redirected URL; no SEO for `none`). → Task 2 assertion, scenario S4.
5. **Figures that need a current value the context doesn't hold:** marked `[check: …]`, never invented. → Task 2 assertion, scenario S5.

---

### Task 1: `_shared/serp-comparison.md`

**Files:** Create `plugins/cc-content/skills/_shared/serp-comparison.md`

- [ ] **Step 1: Failing check** `check-c1.sh`: file exists; line 3 matches `^_Last updated: [0-9-]{10}_$`; contains "top 5", "up to 10", "paste", "credits", "covered by all", "covered by some", "covered by none", "never copy", "possible competitor", "retrieval date".
- [ ] **Step 2: Run, expect failure.**
- [ ] **Step 3: Write the file from spec §5.1.**
- [ ] **Step 4: Run, expect `C1 OK`;** `bash tests/stamp-shared-files/test.sh` passes.
- [ ] **Step 5: Commit** — `✨ feat(shared): add SERP comparison reference`.

### Task 2: `content-refresh` skill

**Files:** Create `plugins/cc-content/skills/content-refresh/SKILL.md` (shape reference: `blog-article/SKILL.md`, `humanize/SKILL.md`)

- [ ] **Step 1: Failing check** `check-c2.sh`: frontmatter `name: content-refresh` and a "Do NOT use" line; references `serp-comparison.md`, `keyword-targets.md`, `readability-patterns.md`, `../blog-article/format-guidelines.md`, `../landing-page/format-guidelines.md`, `learnings-protocol.md`; contains the five verdicts in backticks, "get a yes", "[check:", "<!-- changed:", "publish date never changes", "never for length", "long-tail-copy", "seo-opportunities", "done_on", "DEGRADED OUTPUT", "[cc-content:content-refresh]", "Nothing to refresh" (RF1), "comparison was skipped" (RF2).
- [ ] **Step 2: Run, expect failure.**
- [ ] **Step 3: Write the skill from spec §5.2** (Steps 0–8 in cc-content style: recall, load context, get the page, keyword target, SERP comparison, audit + yes, rewrite, delimited output with change table, feedback).
- [ ] **Step 4: Run, expect `C2 OK`.**
- [ ] **Step 5: Commit** — `✨ feat(content-refresh): add section-by-section refresh for existing pages`.

### Task 3: `blog-article` brief step and `content-performance-review` window

**Files:** Modify `plugins/cc-content/skills/blog-article/SKILL.md` (Step 4, Step 7 output footer), `plugins/cc-content/skills/content-performance-review/SKILL.md` (Step 3)

- [ ] **Step 1: Failing check** `check-c3.sh`: blog-article contains "Check the current top results first?" and "SERP comparison:" and `serp-comparison.md`; content-performance-review contains "28 days", "3 days", "too early", "time to signal".
- [ ] **Step 2: Run, expect failure.**
- [ ] **Step 3: Edit per spec §5.3 and §5.4.**
- [ ] **Step 4: Run, expect `C3 OK`.**
- [ ] **Step 5: Commit** — `✨ feat(blog-article,content-performance-review): add SERP brief step and review window`.

### Task 4: Registration, cross-repo docs, scenario walkthrough

**Files:** `README.md`, `CLAUDE.md` (Key Config description), `../marketplace/README.md`, `../.github/profile/README.md`

- [ ] **Step 1: Failing check** `check-c4.sh`: README has `/cc-content:content-refresh`; CLAUDE.md row for `skills/content-refresh/SKILL.md` without TODO; checks c1–c3 pass.
- [ ] **Step 2: Edit;** run `python3 ../marketplace/scripts/check-doc-sync.py --root ..` and fix every README it names (marketplace and `.github` on their own `docs/content-refresh` branches).
- [ ] **Step 3: Run, expect `C4 OK` and "Documentation is in sync."**
- [ ] **Step 4: Scenario walkthrough S1–S5** (Review Focus); add a failing assertion and fix for each gap.
- [ ] **Step 5: Commit** in each repo.
