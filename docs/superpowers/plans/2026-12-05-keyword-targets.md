# Keyword Targets Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** `blog-article` and `landing-page` read a registered keyword map (and, for blog articles, topic clusters) and place the page's primary keyword without a manual brief (cc-concept issue #10 part D).

**Architecture:** A new `_shared/keyword-targets.md` holds all rules (finding, reading, choosing, special rows, precedence/collision, cluster fallback, placement, reporting). Each skill gets a Keyword targets need row, one application point in Step 4 and Step 7, and checklist lines in its `format-guidelines.md`. `context-categories.md` documents the new context pattern. No test runner: "tests" are structural `grep` checks written first, plus a scenario walkthrough.

**Tech Stack:** Markdown skill files, `prettier` (PostToolUse hook), pre-commit: `gitleaks`, `stamp-shared-files.sh`, `sync-config-table.sh`.

**Spec:** `docs/superpowers/specs/2026-12-05-keyword-targets-design.md` (this repo) — read it before any task.

## Global Constraints

- Repo `cc-content`, branch `feat/keyword-targets` (exists; spec committed). `$SCRATCH` = session scratchpad; check scripts live there, never committed; run from the cc-content repo root.
- No hard-wrapped paragraphs in new text. Don't edit `_shared/learnings-protocol.md` or `plugin.json`.
- New shared file starts like the others: line 1 `# Keyword Targets — Shared Reference`, line 2 empty, line 3 `_Last updated: 2026-12-05_` (the stamp hook only updates modified files).
- Commits: Conventional Commits with gitmoji, ending `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Upstream columns used, by header name: `url`, `market`, `status`, `primary_keyword`, `secondary_keywords`, `title_h1`, `intent`, `intent_verdict`, `conversion_goal`, `decision`, `note`, `redirect_to`.
- Spec §5.5 values: title tag ≤ 60 characters where possible; keyword within the first 100 words; meta description ~150–160 characters; alt text only where the image fits; redirect/removed rows stop writing for that URL; landing pages keep the message-matched headline; CSV parsed with Python `csv` (`utf-8-sig`, comma or semicolon, `DictReader`), narrow slice `url, primary_keyword, title_h1, status, decision`; explicit user/brief keyword beats the map but goes through the collision check.
- Without a registered map (and, for `blog-article`, without `seo-research.md`), both skills behave exactly as today.

## Review Focus

1. **Re-saved CSV with semicolons and a quoted comma in `title_h1`:** parsed by header name, no shifted columns. → Task 1 assertion + Task 4 scenario S1.
2. **German topic vs. differently worded row** ("Edelstahl lasern" topic, row "Lasermarkierung Edelstahl"): semantic match on the narrow slice, one confirmation question. → Task 1 assertion + S2.
3. **User names a keyword that is another URL's primary keyword:** collision named, question before drafting, `keyword-map` suggested. → Task 1 assertion + S3.
4. **No map, no clusters:** both skills ask and behave exactly as before; `blog-article` still never invents a keyword. → Task 2/3 assertions + S4.
5. **Landing page whose ad headline conflicts with the keyword:** visible headline stays message-matched; keyword goes to subheadline and title tag; output says so. → Task 3 assertion + S5.

---

## File Structure

| Path                                                          | Change | Responsibility                                   |
| ------------------------------------------------------------- | ------ | ------------------------------------------------ |
| `plugins/cc-content/skills/_shared/keyword-targets.md`        | Create | All keyword-target rules for web-page skills     |
| `plugins/cc-content/skills/_shared/context-categories.md`     | Modify | New "Keyword map / keyword targets" pattern      |
| `plugins/cc-content/skills/blog-article/SKILL.md`             | Modify | Need row; Step 4 target from map/cluster; Step 7 |
| `plugins/cc-content/skills/blog-article/format-guidelines.md` | Modify | Checklist lines                                  |
| `plugins/cc-content/skills/landing-page/SKILL.md`             | Modify | Need row; Step 4 row choice; Step 7 SEO block    |
| `plugins/cc-content/skills/landing-page/format-guidelines.md` | Modify | SEO-block checklist lines                        |
| `README.md`, `CLAUDE.md`                                      | Modify | Descriptions mention the keyword map             |

---

### Task 1: Shared keyword-targets reference

**Files:** Create `plugins/cc-content/skills/_shared/keyword-targets.md`; modify `plugins/cc-content/skills/_shared/context-categories.md`

**Interfaces:**

- Produces: headings `## Finding the map`, `## Reading the CSV`, `## Choosing the row`, `## Special rows`, `## Precedence and collision check`, `## Cluster fallback`, `## Placement`, `## Reporting` (Tasks 2–3 cite them as "`../_shared/keyword-targets.md` → <heading>").

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-kt1.sh`:

```bash
f=plugins/cc-content/skills/_shared/keyword-targets.md
c=plugins/cc-content/skills/_shared/context-categories.md
set -e
has() { grep -qiF -- "$1" "$2" || { echo "missing '$1' in $2"; exit 1; }; }
[ "$(sed -n 3p "$f")" = '_Last updated: 2026-12-05_' ]
for h in 'Finding the map' 'Reading the CSV' 'Choosing the row' 'Special rows' 'Precedence and collision check' 'Cluster fallback' 'Placement' 'Reporting'; do grep -qx "## $h" "$f" || { echo "missing heading $h"; exit 1; }; done
for w in 'utf-8-sig' 'DictReader' 'semicolon' 'field: value' 'narrow slice' 'semantically' 'by meaning' '/cc-concept:keyword-map' '`none`' '`proposed`' '`redirect`' '`removed`' '`ambiguous`' '`mismatch`' 'first 100 words' '60 characters' '150–160' 'alt text' 'never invent' 'competing URL'; do has "$w" "$f"; done
has '### Keyword map' "$c"; has 'seo-keyword-map.md' "$c"
echo "KT1 OK"
```

- [ ] **Step 2: Run, expect failure** — `bash $SCRATCH/check-kt1.sh` → non-zero.
- [ ] **Step 3: Write `keyword-targets.md` from spec §5.1** (one section per heading above; opening paragraph: which skills read it, and that without a registered map nothing changes). Add the context-categories pattern from spec §5.4 after "Format rules for specific output types", in that file's existing shape (What it typically covers / Signals in summaries / Typical file names).
- [ ] **Step 4: Run, expect pass** — `KT1 OK`.
- [ ] **Step 5: Commit** — `✨ feat(keyword-targets): add shared keyword-target rules for web-page skills`.

---

### Task 2: `blog-article` reads keyword targets

**Files:** Modify `plugins/cc-content/skills/blog-article/SKILL.md` (Step 1 need table ~line 61–67, Step 4 ~line 143–171, Step 7 ~line 200), `plugins/cc-content/skills/blog-article/format-guidelines.md` (Quality checklist ~line 330–380)

**Interfaces:** Consumes Task 1 headings.

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-kt2.sh`:

```bash
s=plugins/cc-content/skills/blog-article/SKILL.md
g=plugins/cc-content/skills/blog-article/format-guidelines.md
set -e
has() { grep -qiF -- "$1" "$2" || { echo "missing '$1' in $2"; exit 1; }; }
grep -q '^| Keyword targets' "$s"
has '../_shared/keyword-targets.md' "$s"; has 'Cluster fallback' "$s"; has 'Placement' "$s"
has 'do not invent a target keyword' "$s"          # RF4: today's behavior kept
has 'note silently' "$s"
has 'first 100 words' "$g"; has 'alt text' "$g"; has 'keyword target' "$g"
echo "KT2 OK"
```

- [ ] **Step 2: Run, expect failure.**
- [ ] **Step 3: Edit per spec §5.2.** Need row text: `| Keyword targets | Keyword map (primary keyword per URL/page, title/H1) or keyword-validated topic clusters |`; absent → note silently, never ask. Step 4: apply Choosing the row, Special rows, Precedence and collision check, Cluster fallback before the SEO-keyword question; a confirmed target fills keyword and intent and makes SEO a goal; otherwise the existing question and "do not invent" text stay unchanged. Step 7: add "apply `../_shared/keyword-targets.md` → Placement and Reporting" next to the existing headline/meta rules. Checklist: three conditional lines ("when a keyword target applies": keyword in the first 100 words; meta description and one alt text contain it; output reports the keyword target's source and placements).
- [ ] **Step 4: Run, expect pass** — `KT2 OK`.
- [ ] **Step 5: Commit** — `✨ feat(blog-article): take the SEO target from the keyword map or topic clusters`.

---

### Task 3: `landing-page` reads keyword targets

**Files:** Modify `plugins/cc-content/skills/landing-page/SKILL.md` (Step 1 table ~line 54–60, Step 4 ~line 110, Step 7 ~line 129), `plugins/cc-content/skills/landing-page/format-guidelines.md` (Quality Checklist ~line 381)

**Interfaces:** Consumes Task 1 headings.

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-kt3.sh`:

```bash
s=plugins/cc-content/skills/landing-page/SKILL.md
g=plugins/cc-content/skills/landing-page/format-guidelines.md
set -e
has() { grep -qiF -- "$1" "$2" || { echo "missing '$1' in $2"; exit 1; }; }
grep -q '^| Keyword targets' "$s"
has '../_shared/keyword-targets.md' "$s"; has 'SEO block' "$s"; has 'title tag' "$s"; has 'meta description' "$s"
has 'subheadline' "$s"; has 'message match' "$s"   # RF5
has 'no cluster fallback' "$s"
has 'unchanged' "$s"                               # RF4: no row, no SEO goal → deliverable unchanged
has 'SEO block' "$g"
echo "KT3 OK"
```

- [ ] **Step 2: Run, expect failure.**
- [ ] **Step 3: Edit per spec §5.3.** Need row `| Keyword targets | Keyword map (primary keyword per URL/page, title/H1); no cluster fallback |`. Step 4: after the topic, apply Choosing the row, Special rows, Precedence and collision check. Step 7: SEO block (title tag, meta description, H1, keyword in the first 100 words, alt-text suggestions) when a row applies or SEO is a stated goal; message-match conflict rule; without row and SEO goal the deliverable is unchanged; apply Placement and Reporting. Checklist: SEO-block lines, conditional.
- [ ] **Step 4: Run, expect pass** — `KT3 OK`.
- [ ] **Step 5: Commit** — `✨ feat(landing-page): add an SEO block driven by the keyword map`.

---

### Task 4: Docs and scenario walkthrough

**Files:** Modify `README.md` (blog-article and landing-page rows), `CLAUDE.md` (only if the hook left a TODO, or the two skill descriptions)

- [ ] **Step 1: Write the failing check** `$SCRATCH/check-kt4.sh`:

```bash
set -e
grep '/cc-content:blog-article' README.md | grep -qi 'keyword map'
grep '/cc-content:landing-page' README.md | grep -qi 'keyword map'
if grep -q 'TODO: add description' CLAUDE.md; then echo "TODO left in CLAUDE.md"; exit 1; fi
for i in 1 2 3; do bash $SCRATCH/check-kt$i.sh >/dev/null; done
echo "KT4 OK"
```

- [ ] **Step 2: Run, expect failure.**
- [ ] **Step 3: Update the two README rows** (one clause each: "uses a registered keyword map for the target keyword"). Keep table alignment (prettier). Run `bash scripts/sync-config-table.sh` → no row changes expected.
- [ ] **Step 4: Run, expect pass** — `KT4 OK`.
- [ ] **Step 5: Scenario walkthrough.** Trace each against the texts; where an agent would guess, add a failing assertion to the owning check, fix, re-run all checks.
  - **S1** CSV re-saved with semicolons, a `title_h1` containing a comma (RF 1).
  - **S2** German topic vs. differently worded row (RF 2).
  - **S3** User names "Lasermarkierung" for a blog article; the map has it as primary keyword of `/leistungen/lasermarkierung/` (RF 3).
  - **S4** No map, no `seo-research.md` (RF 4).
  - **S5** Landing page from a LinkedIn ad "Free audit in 48 hours"; map row primary keyword "accessibility audit" (RF 5).
  - **S6** Row with `status` = `redirect`; row with `primary_keyword` = `none`; row `proposed` with `intent_verdict` = `ambiguous`.
- [ ] **Step 6: Commit** — `📝 docs: mention keyword-map use in blog-article and landing-page` (walkthrough fixes first, as their own `🐛 fix(...)` commit).
