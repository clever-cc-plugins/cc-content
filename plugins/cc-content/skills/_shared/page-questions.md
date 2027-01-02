# Page Questions — Shared Reference

_Last updated: 2027-01-02_

Shared reference for content skills that write or update web pages (`blog-article`, `landing-page`, `content-refresh`). It covers how to find the questions a page should answer, and how to answer them so that people, search engines and AI answers can use the passage. Nobody can promise that an AI answer names or cites the page; never say so to the owner.

Page questions add to the keyword rules in `keyword-targets.md`; they never change them. The page keeps its one primary keyword. If the owner wants no page questions, everything below is skipped.

## Finding the questions

Sources 1 and 2 add up. Use 3 and 4 only when they give nothing:

1. **The owner or the brief** names them.
2. **A registered question set.** A context row whose Summary describes AI visibility or questions per page (for example the one cc-concept's `ai-visibility` skill writes) names a CSV with the columns `question`, `target_url`, `market`, `kind` and `decision`. Read it as described in `keyword-targets.md` → Reading the CSV. Use the rows whose `target_url` is this page and whose `market` fits the output. Compare URLs without protocol, `www`, trailing slash and letter case of the host.
   If the owner names a question that the set has assigned to another page, say so and suggest a short answer with a link there.
3. **Registered topic research** with a list of questions: take those that fit this page's topic, and call them a suggestion.
4. **The SERP comparison,** if it ran: questions shown in the results. Call them a suggestion too, and show them together with the coverage summary.
5. **Your own proposal,** if nothing else gives questions: up to five the page's readers are likely to ask, in the page's language, marked as your proposal. Use only those the owner confirms; no answer counts as none.

Then:

- Leave out rows with `decision` = `dropped`.
- Use rows with `proposed` or an empty `decision`, and say that they aren't approved yet. `changed` counts as approved.
- For a page without a URL so far, offer matching rows without a `target_url` as a suggestion.
- Don't mention a missing question set or another plugin.
- Show the questions, your own proposal included, in the message that asks for topic and keyword, so the owner can strike some. Ask the owner once, in the same message, for answers that no loaded source has.

## Using them

- **One passage per question** that is complete without the rest of the page: it names the subject instead of "it" or "this", and holds the condition or the limit that belongs to the answer. Several questions may share a passage.
- **The answer comes first,** then reason, example or exception. Where the passage stands on the page follows from the page's structure, not from a fixed rule.
- **Headings say what the section answers,** in the reader's words. They may be questions, but don't have to be.
- **Facts as text:** price or how it is formed, place, availability, target group, dates. Not only in an image, a video or a tab that loads on a click.
- **Branded questions** (`kind` = `branded`) ask for facts about the organization. Answer them only where this page is the right place for the fact.
- **When a question and the keyword pull in different directions,** the reader's question wins in the text, and the keyword stays in the title tag and the H1. If most questions don't fit the keyword, say before drafting that the keyword may be the wrong one for this page, and let the owner decide.

## Limits

- No length for answers: as short as possible, as long as the answer needs. Word counts don't carry over between languages.
- No FAQ block, summary box or special markup just for AI systems. An FAQ is fine where readers really have several short questions.
- No stretching: a short page answers only the questions that help its reader decide, and the report names the others.
- No repeating the question's wording for its own sake, and no extra page per question.
- **Never invent an answer.** Facts about the organization, prices, figures and dates come from the context, the owner or a citable source; if none has them, the question stays open. Undisputed basics of the field are fine, as in `own-contribution.md` → Facts from elsewhere.

## Reporting

At the end of the output, add one line when there were questions:

`Page questions: <answered n of m; which are open or left out, and why>`

"Open" means nobody has the answer yet; "left out" means the question doesn't fit this page or its length.

Name the questions that are "not approved yet" (rows with `proposed`).
