# Keyword Targets — Shared Reference

_Last updated: 2026-12-05_

Shared reference for content skills that write web pages (`blog-article`, `landing-page`, and future web-page formats). It covers how to find a registered keyword map (for example, the one cc-concept's `keyword-map` skill writes), pick the row for the page being written, and place its keywords. Without a registered keyword map (and, for `blog-article`, without registered topic clusters), none of this applies and the skill behaves as it always has.

**A keyword target applies when** this reference set the page's target keyword: from a map row, from the Cluster fallback, or as a keyword the user or a brief named that went through the collision check against a registered map. Placement and Reporting apply only then; without a registered map or clusters, a skill's own SEO rules work exactly as before.

## Finding the map

A context row whose Summary describes a keyword map (primary keyword per URL or page, title/H1, redirects) covers the **Keyword targets** need. Read the registered Markdown file; it, or the context row's Summary, names the CSV that holds the rows. If neither does, look for a CSV with the same base name next to it, and ask if there is none.

For `blog-article` only, a context row whose Summary describes keyword-validated topic clusters (for example `seo-research.md`) is the fallback source (see Cluster fallback).

## Reading the CSV

These rules are restated here because cc-content works standalone and can't rely on another plugin's files.

- **Parse, don't eyeball.** Read the CSV with Python's standard `csv` module (no extra package): open it with `encoding="utf-8-sig"`, detect whether the delimiter is a comma or a semicolon (a user may re-save the file with semicolons), and use `DictReader` so columns are matched by header name. Print matched rows as `field: value`, one field per line. Never read raw CSV lines by eye: quoted commas in `title_h1` or `note` shift values into the wrong columns. Encoding: try `utf-8-sig` first; if that fails, read the file as `cp1252` (German or Western European Excel saves plain "CSV" that way), warn the user, and check keywords for `?` or `�` replacement characters. Delimiter: count `;` and `,` in the header line and use the more frequent one (header names contain neither). Compare `status` and `decision` values case-insensitively (`Proposed` = `proposed`), and treat an empty `decision` as `proposed`.
- **Narrow slice first.** For matching, load only these columns for the output's market: `url`, `primary_keyword`, `title_h1`, `status`, `decision`. Print the full row only for the one or two candidates. Never load all columns of the whole file. The output's market comes from the output language context or the user. If the map has no rows for that market, or several markets for its language (e.g. `de-DE` and `de-AT`), ask which market applies before matching.
- **Other column names.** A keyword map built without cc-concept may name its columns differently: map them by meaning (e.g. `Seite` → url, `Hauptkeyword` → primary_keyword) and show the mapping once. A file without a URL column or without a keyword column isn't treated as a keyword map.
- **Columns used:** `url`, `market`, `status`, `redirect_to`, `primary_keyword`, `secondary_keywords` (separated by `|`), `title_h1`, `intent`, `intent_verdict`, `conversion_goal`, `decision`, `note`.

## Choosing the row

1. **URL named.** If the user names the page's URL or path, use the row whose `url` matches, in the output's market. The page's own row is the row of the named URL, or a `planned` row for a page not yet published; every `existing` row at another URL is a possible competitor, never the own row.
2. **Topic match.** Otherwise, match the topic semantically (synonyms, word order, compounds such as "Edelstahl lasern" vs. "Lasermarkierung Edelstahl") against `primary_keyword` and `title_h1` in the narrow slice. Propose the best one or two matches, each with URL, primary keyword, status and decision, and ask once which applies. A row for an existing page of a different kind (e.g. a service page when writing a new blog article) isn't the article's own row: present it as a possible competitor, which the Precedence and collision check then handles.
3. **No match.** If the user says none of them fits, or nothing plausible matches: `blog-article` tries the Cluster fallback; otherwise the skill continues as it does without a map.

## Special rows

- **`decision` = `proposed`:** use the row, and say in the output that the keyword isn't approved yet.
- **`primary_keyword` = `none`:** the page isn't meant to rank; apply no SEO for it and say so once.
- **`status` = `redirect` or `removed`:** don't write for this URL. Name the `redirect_to` target if there is one, and ask which page is meant.
- **`intent_verdict` = `ambiguous` or `mismatch`:** before drafting, warn and quote the row's `note`; continue only after the user confirms the keyword.
- **`intent_verdict` = `unverified`:** use the row; mention once that the intent wasn't checked against live search results.
- **`intent` = `not checked` or missing:** infer the intent and confirm it with the user before drafting.
- **Market doesn't match the output language:** ask which applies before drafting.

## Precedence and collision check

- **Precedence.** A keyword the user or a campaign brief names explicitly beats the map row.
- **Collision check.** Whenever a map exists and the target keyword didn't come from the page's own row (a keyword the user or a brief named, or one from the Cluster fallback), compare it with the map's primary keywords in the same market, normalized for case, singular/plural and hyphen/space/compound variants. On a match, name the competing URL and its primary keyword, and ask before drafting: two pages targeting the same keyword compete with each other in search. Suggest running `/cc-concept:keyword-map` (if installed) so the new page gets its own row. For this comparison, leave out rows with `status` = `redirect` or `removed` and rows with `primary_keyword` = `none`: those pages don't compete in search.

## Cluster fallback

For `blog-article` only, when no map row applies:

1. Find the topic cluster whose pillar topic or seed keywords match the article's topic.
2. Propose the best-fitting keyword from it as the target keyword, with the cluster's demand signal (volume or proxy signals), and ask once.
3. Use term decisions from the same file for spelling.
4. A confirmed keyword goes through the collision check above.

Without a confirmed keyword, keep the skill's existing behavior: ask, never invent a target keyword, and mark SEO as not applied.

## Placement

Place the confirmed primary keyword in its decided spelling, and never force it where it reads badly:

- **Title tag**, at most 60 characters where possible, and the **H1**; one H1 per page.
- **Within the first 100 words** of the body.
- **Meta description** of about 150–160 characters.
- **Alt text** of at least one relevant image, and only where the image actually shows what the keyword describes.
- **Secondary keywords** in H2s or body text only where they read naturally, never all of them, never repeated for density.
- **`title_h1`** is a starting point the skill may improve, not a requirement.
- **`conversion_goal`**: the page's call to action serves it.

## Reporting

At the end of the output, add two lines:

- **Keyword target:** the keyword and its source (map row URL with its decision, a cluster, or named by the user or brief).
- **Placed in:** where the primary keyword appears (title tag, H1, first 100 words, meta description, alt text), and where it was deliberately left out and why.
