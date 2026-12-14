# content-refresh, a SERP comparison and a review window

**Status:** Approved
**Date:** 2026-12-14
**Source:** Analysis of the article "How to Automate SEO with Claude: Analysis, Planning and Execution" (Snehasish Konger, 2026-11-27); sibling project cc-concept `seo-opportunities` (merged)

---

## 1. Intent and why

cc-content writes new pages but can't update existing ones, and it drafts articles without looking at what currently ranks for the target keyword. Refreshing a page that has slipped is often cheaper than writing a new one, and a draft that knows what the top results cover (and miss) can take an angle they don't. `seo-opportunities` in cc-concept now finds the pages worth refreshing; cc-content needs the skill that does the refresh.

## 2. Goals, non-goals, anti-goals

**Goals**

1. A shared reference `_shared/serp-comparison.md`: get the current top results for a keyword and turn them into a coverage summary (covered by all, by some, by none; an open angle).
2. A skill `content-refresh` for existing blog articles and landing pages: compare the page with the current top results, find what's outdated, missing or no longer accurate, rewrite only those sections, and report every change.
3. An optional brief step in `blog-article`, once the target keyword is confirmed.
4. A review window in `content-performance-review` for search-driven pieces.

**Non-goals**

- Formats other than blog articles and landing pages (they go through `long-tail-copy`).
- Publishing to a CMS, or submitting URLs to search engines.
- Copying `serp-comparison.md` into project-local skills via `new-content-skill`.
- Finding which pages to refresh (that is cc-concept's `seo-opportunities`).

**Anti-goals**

- Changing a date, or adding "updated" labels, only to look fresh (an algorithm-gaming tactic; see the CLAUDE.md Don't list).
- Removing accurate content to make room, or rewording accurate sections for style.
- Dropping the primary keyword from the title or H1.
- Copying text, structure or unique claims from competing pages.
- A claim in the refresh that neither the page, the loaded context nor a cited source supports.

## 3. Constraints

- cc-content works standalone: no reference to cc-concept files. SERP detection and degradation are restated in the shared file, briefly.
- New shared file gets line 3 `_Last updated: YYYY-MM-DD_` (the pre-commit stamp script maintains it on later edits).
- `learnings-protocol.md` is untouched. Versions are bumped by the release workflow; Key Config Files rows are added by the pre-commit hook.
- No hard-wrapped paragraphs in new text.

## 4. Approaches

1. **New skill plus a shared SERP reference** (picked). Refresh works for blog articles and landing pages; the comparison is written once and used by `content-refresh` and `blog-article`.
2. _(Dropped)_ **Refresh as a mode of `blog-article`:** hides it from landing pages and lengthens an already long skill.
3. _(Dropped)_ **SERP comparison written into each skill:** the same rules twice, drifting apart.

**Picked: 1** (user decision). Designer calls the user approved: scope blog articles and landing pages; top 5 results by default, up to 10 on request.

## 5. Design

### 5.1 `_shared/serp-comparison.md`

- **Getting results**, in this order: a connected SERP tool (any tool whose function returns the top results for a keyword in a given country and language); otherwise web search plus fetching each result page (main content only); otherwise ask the user to paste the URLs or texts. Say once which source was used. A tool call that spends paid credits needs a yes first.
- **Scope:** the top 5 organic results by default, up to 10 when the user asks. Leave out the page being refreshed, the own site's other pages (listed separately as possible competitors), and results that aren't comparable (video carousels, shopping, forums only if they don't answer the query).
- **Per result:** URL, title, format (guide, list, tool, product page…), the subtopics and questions it covers, freshness signals (dates, version numbers, years cited), and anything it offers beyond text (calculator, template, table).
- **Coverage summary:** covered by all (the baseline a page needs), covered by some (candidates), covered by none (possible angle), and outdated signals across results. One recommended angle, with its reason.
- **Rules:** the comparison informs structure and coverage; never copy wording, structure or unique claims. Every point names which results it came from (by number). Retrieval date and market in the header.

### 5.2 `content-refresh`

- **Input:** the page (URL via web fetch, pasted text, or a file). Detect the page type (blog article or landing page) from the content and confirm it; other types are routed to `long-tail-copy`.
- **Context:** brand voice, organization background, audience, output language, keyword targets (via `keyword-targets.md`, with the URL named → Choosing the row, Special rows), and a registered `seo-opportunities` list if one exists (its row for the URL gives position, clicks and the suggested title/meta).
- **Gates:** brand voice and organization background, as in `blog-article` (ask once; degraded label if continued without).
- **Steps:**
  1. Load the page and its keyword target; confirm the target keyword and the market.
  2. Run the SERP comparison for the target keyword.
  3. **Audit the page** against the comparison and the loaded context, section by section. Each section gets one verdict: `keep` (still accurate and complete), `update` (outdated facts, figures, versions, broken or old references), `expand` (missing a subtopic covered by all or most results, or by the recommended angle), `cut` (only for content that is wrong and can't be corrected, or duplicated; never for length), or `new section`. Show the audit table and get a yes before rewriting.
  4. **Rewrite** only the sections marked `update`, `expand` or `new section`, in the brand voice and following the format guidelines of `blog-article` or `landing-page`; run the readability pass from `readability-patterns.md` on the rewritten parts. Facts that need a current figure the context doesn't hold are marked `[check: …]` instead of invented.
  5. **Title, H1 and meta:** change only when the audit shows a reason (outdated year, mismatch with intent, a CTR problem from the opportunities list); keep the primary keyword per `keyword-targets.md` → Placement.
- **Dates:** if the page shows a "last updated" date, suggest changing it only when the refresh changed substance (an `update`, `expand` or `new section`), never for wording alone; the publish date never changes.
- **Output:** the full revised page with changed sections marked (`<!-- changed: update -->` style markers the user can search for, removed before publishing), then a change table: section, verdict, what changed, why, source (result numbers or context file). Then the keyword report from `keyword-targets.md` → Reporting.
- **Quality checks (non-negotiable):** no `keep` section reworded; every change has a reason and a source; no claim without support; primary keyword in title and H1; no date change without a substance change; no copied wording from results.
- **Hand-off:** if a `seo-opportunities` list is registered, remind the user to set the row to `done` with `done_on` once the refresh is live.

### 5.3 `blog-article`: optional brief step

In Step 4, after the target keyword and intent are confirmed, offer once: "Check the current top results first?" On yes, run `serp-comparison.md` and use its summary: the baseline subtopics go into the outline, the recommended angle shapes the thesis, and the output's footer lists `SERP comparison: <source, date>`. On no, or without a keyword, the skill behaves as before.

### 5.4 `content-performance-review`: review window

In Step 3, before naming patterns: for pieces whose results depend on search (blog articles, landing pages, measured by organic clicks, impressions or rankings), drop the last 3 days of data (Search Console lags); if less than 28 days of data after publishing or the last change remain, say the evidence is too early and give the date from which it can be judged. Other channels: if the data window is shorter than the channel's usual time to signal, say so in the Confidence line.

### 5.5 Wiring

- `README.md` skill table; `CLAUDE.md` Key Config description (after the hook adds the row).
- `marketplace/README.md` cc-content row and the org profile counts in `.github` (61 skills), per `check-doc-sync.py`.
