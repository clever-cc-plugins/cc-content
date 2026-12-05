# Keyword targets: cc-content web-page skills read the keyword map

**Status:** Draft for approval
**Date:** 2026-12-05
**Source:** [cc-concept issue #10](https://github.com/clever-cc-plugins/cc-concept/issues/10), part D (parts A–C are merged in cc-concept)
**Upstream contract:** cc-concept's `keyword-map` writes `context/seo-keyword-map.md` (registered in Context files) and `context/seo-keyword-map.csv`; `seo-research` writes `context/seo-research.md`.

---

## 1. Intent and why

cc-concept now produces a keyword map: one primary keyword per URL and market, with secondary keywords, a title/H1 suggestion, intent, conversion goal and review status. Today the cc-content skills that write web pages don't read it, so the keyword has to be handed over by hand in every brief. When a map row (or a topic cluster) applies, the primary keyword should land in title/H1, first paragraph, meta description and alt text automatically. cc-content must keep working standalone: without a map, nothing changes.

## 2. Goals, non-goals, anti-goals

**Goals**

1. `blog-article` and `landing-page` find a registered keyword map, pick the page's row, and apply it.
2. `blog-article` falls back to `seo-research.md` topic clusters when no map row fits.
3. One shared rule set in cc-content, so a future web-page format inherits it.

**Non-goals**

- A new service/product page format (a separate project via `new-content-skill`).
- Writing anything back to the keyword map or to `seo-research.md`.
- Other cc-content skills (atomize, long-tail-copy, social formats).

**Anti-goals**

- Any behavior change when no map and no `seo-research.md` are registered.
- Keyword stuffing: forced repetition, secondary keywords in every heading, unnatural phrasing.
- Inventing a target keyword the map, the clusters or the user didn't provide.
- Loading all columns of a full keyword-map CSV into context.

## 3. Constraints

- cc-content skills match context by the **Summary** column, never by label or filename (`_shared/context-categories.md`).
- The upstream CSV format is fixed by cc-concept (`_shared/seo-tooling.md` → Data imports): UTF-8 with BOM, comma, RFC 4180 quoting, header row; may be re-saved with semicolons. Columns used here: `url`, `market`, `status`, `primary_keyword`, `secondary_keywords`, `title_h1`, `intent`, `intent_verdict`, `conversion_goal`, `decision`, `note`. Map columns by header name.
- `_shared/learnings-protocol.md` is byte-identical across plugins; don't edit it.
- No hard-wrapped paragraphs in new text. Version bump by the release workflow.

## 4. Approaches

1. **Shared reference plus small hooks in each skill.** `_shared/keyword-targets.md` holds the rules; each skill gets a need row, one application step and checklist lines. Inherited by future formats.
2. **Everything inline in both skills.** Rules written twice, drifting; a future format copies them again.
3. _(Dropped)_ **A separate skill that turns a map row into a `brief.md`.** No changes to existing skills, but adds a manual step before every page — the manual brief the issue wants to remove.

**Picked: 1** (user decision). Scope picked by the user: wire up `landing-page` and `blog-article` only. Cluster fallback for `blog-article` picked by the user.

## 5. Design

### 5.1 New file: `plugins/cc-content/skills/_shared/keyword-targets.md`

Sections:

**Finding the map.** A context row whose Summary describes a keyword map (primary keyword per URL/page, title/H1, redirects) covers the **Keyword targets** need. Read the registered Markdown file; it names the CSV. For `blog-article` only, a context row whose Summary describes keyword-validated topic clusters (`seo-research.md`) is the fallback source.

**Reading the CSV.** cc-content runs standalone, so the reference restates the minimal read rules instead of relying on cc-concept's files. Parse the CSV with Python's standard `csv` module (no extra package): `encoding="utf-8-sig"`, detect comma or semicolon as delimiter (a user may re-save with semicolons), `DictReader` so columns are matched by header name, and print matched rows as `field: value`. Never eyeball raw CSV lines: quoted commas in `title_h1` or `note` shift values. Load only a narrow slice for matching (for the output's market: `url`, `primary_keyword`, `title_h1`, `status`, `decision`), then print full rows only for the one or two candidates. A keyword map built without cc-concept may use other column names: map them by meaning and show the mapping once; a file without a URL column or a keyword column isn't treated as a keyword map.

**Choosing the row.**

1. If the user names the page's URL (or path), use the row whose `url` matches in the output's market.
2. Otherwise, match the topic semantically (synonyms, word order, compounds) against the narrow slice's `primary_keyword` and `title_h1` in the output's market; propose the best one or two matches (URL, primary keyword, status, decision) and ask once.
3. "None of these" (or no plausible match): `blog-article` tries the cluster fallback; otherwise the skill proceeds as it does without a map.

**Special rows.**

- `decision` = `proposed`: use the row, and say in the output that the keyword isn't approved yet.
- `primary_keyword` = `none`: no SEO for this page; say so once.
- `status` = `redirect` or `removed`: don't write for this URL; point to `redirect_to` (if any) and ask which page is meant.
- `intent_verdict` = `ambiguous` or `mismatch`: warn before drafting, quoting the row's note; continue only after the user confirms.
- Row `market` doesn't match the output language: ask which applies.

**Precedence and collision check.** A keyword the user or a campaign brief names explicitly beats the map row. Whenever a map exists and the target keyword didn't come from the page's own row (a user- or brief-named keyword, or the cluster fallback), compare it with the map's primary keywords in that market, normalized for case, singular/plural and hyphen/space/compound variants. On a match, name the competing URL and ask before drafting, and suggest running `/cc-concept:keyword-map` so the new page gets its own row.

**Cluster fallback (`blog-article`).** Find the cluster whose pillar topic or seed keywords match the article topic; propose its best-fitting keyword as the target, with the cluster's demand signal, and ask once. Use term decisions from `seo-research.md` for spelling. Without a confirmed keyword, keep today's behavior (ask, never invent; SEO "not applied").

**Placement.** For the confirmed primary keyword, in its decided spelling, without forcing it where it reads badly:

- title tag (≤ 60 characters where possible) and H1 (one H1 per page)
- within the first 100 words
- meta description (~150–160 characters)
- alt text of at least one relevant image, where the image actually shows it
- secondary keywords: in H2s or body only where they read naturally; never all of them
- `title_h1`: a starting point the skill may improve, not a requirement
- `conversion_goal`: the page's CTA serves it

**Reporting.** The output names the source of the target (map row URL and decision, or cluster), and lists where the primary keyword was placed.

### 5.2 `blog-article`

- **Step 1 need table:** add `| Keyword targets | Keyword map (primary keyword per URL/page, title/H1) or keyword-validated topic clusters |`. Absent: note silently, never ask.
- **Step 4:** before asking for "SEO target keyword and search intent", apply `../_shared/keyword-targets.md` (choosing the row, special rows, cluster fallback). A confirmed target fills both inputs (intent from the row's `intent`, or the cluster's); SEO counts as a goal then. Only when nothing applies, ask as today.
- **Step 7:** apply the reference's Placement section; existing rules (headline contains the keyword, meta description, 40–60-word direct answer) stay.
- **format-guidelines.md checklist:** add lines for first 100 words, meta description and alt text containing the primary keyword when SEO applies, and the source/placement report.

### 5.3 `landing-page`

- **Step 1 need table:** add the same Keyword targets row (map only; no cluster fallback).
- **Step 4:** after the topic is known, apply the reference's choosing-the-row and special-rows sections.
- **Step 7:** when a row applies or the user states SEO as a goal, add an **SEO block** to the deliverable: title tag, meta description, H1 (the page headline), primary keyword in the first 100 words, alt text suggestions. Message match with the ad/email still wins for the visible headline: if they conflict, keep the message-matched headline and put the keyword in the subheadline and title tag, and say so. Without a row and without an SEO goal, the deliverable is unchanged.
- **format-guidelines.md checklist:** add the SEO-block lines, conditional on "when a keyword target applies or SEO is a goal".

### 5.4 Other files

- `_shared/context-categories.md`: a new pattern **Keyword map / keyword targets** (what it covers, signals in summaries, typical file names `seo-keyword-map.md` + `.csv`, and that skills search the CSV instead of reading it whole).
- `README.md` / `CLAUDE.md`: mention in the `blog-article` and `landing-page` descriptions that they use a registered keyword map; `CLAUDE.md` Key Config row descriptions only where the hook leaves a TODO (the shared file isn't in that table).

### 5.5 Calls made while writing (open to correction)

- Title tag ≤ 60 characters "where possible"; keyword within the first 100 words; alt text only where the image fits.
- Redirect/removed rows stop the skill from writing for that URL.
- Landing pages: message match beats the keyword in the visible headline.
- The CSV is parsed with Python's `csv` module; matching uses a narrow slice (url, primary keyword, title/H1, status, decision), full rows only for candidates.
- An explicitly named keyword beats the map row, but every keyword not taken from the page's own row is checked against other pages' primary keywords (cannibalization).

## 6. Left to the builder

- Exact wording and placement inside the steps.
- How to present the one or two row candidates compactly.
- Wording of the output's source/placement report.
