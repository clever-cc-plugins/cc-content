# Own-contribution check: design

_Approved 2027-01-02. Source: review of seo-suedwest.de articles on commodity content and the Google core updates of November and December 2026._

## Why

The skills check form, keyword and voice, but never ask what only the owner can add to a topic. A draft that neatly cites other people's sources passes the E-E-A-T gate. Such interchangeable texts lose search visibility, and readers gain nothing from them. The guidelines already praise original data and a defended point of view; the workflow just never collects them.

## Goals

- `blog-article` and `gated-long-form-content` ask for the owner's own contribution before drafting, and build the thesis on it.
- `content-refresh` can say that a blog article as a whole is interchangeable.
- The result states the contribution and its source, or that there is none.

## Non-goals and anti-goals

- Social posts, emails, landing pages, `atomize`, `long-tail-copy`, and a maintained knowledge-base file.
- No blocking: the owner may always continue without a contribution.
- Never invent, inflate or assume a contribution. Never claim that something is unique on the web when only a handful of results, or none, were checked.
- No promise about rankings.

## Approaches considered

- **One shared reference, used by three skills (chosen):** one definition, no drift.
- **Rules written into each skill:** no extra file, but three copies that drift apart.
- **Knowledge base of facts and cases in the project:** most powerful, but one more file somebody has to maintain.

On a missing contribution: **warn and label (chosen)**, in line with the `DEGRADED` pattern, over **block**, which gets in the way of deliberately plain texts such as a help page.

## Design

### 1. `_shared/own-contribution.md`

**What counts:** own data or measurements; first-hand experience (a project, a mistake, a test, a customer case); a position with a reason that informed people could dispute; an own tool, template or method; a statement from a named expert in or around the organization.

**What doesn't count:** quoting or citing others, a summary of known facts, general claims such as "20 years of experience" or "we care about quality", and product features without a use the reader learns from.

**Collecting it:**

1. Look in the briefing, the conversation and the loaded context files. Show what fits the topic, each with its source, and ask whether to use it.
2. Ask one question, in the user's language, in the same message as step 1's finds: "What do you know about this that isn't already everywhere? For example a number from a project, a mistake you made, or an opinion others would dispute."
3. If the answer is vague, ask one follow-up for the concrete case, number or reason. Then stop asking.
4. If the contribution names a customer, a person or internal figures, ask whether it may be published, and in what form (named, anonymized, rounded). Without a yes, leave it out.
5. If the briefing already names a contribution, confirm it instead of asking step 2.

**If nothing comes:** offer a different angle the owner can speak to, three short interview questions to take to a colleague, or not writing the piece. If the owner wants to continue anyway, continue without further warnings and report it.

**Using it:** it carries the thesis and appears in the opening and in at least one body section, not as an aside. Use only what the owner said or the context holds; a missing detail becomes `[check: …]`.

**With a SERP comparison:** compare the contribution with the coverage summary. If results already cover it, say which and ask for a sharper version once. Without a comparison, make no claim about what others cover.

**Reporting:** `Own contribution: <one line> — <source>`, or `Own contribution: none (owner's choice)`. Source is the briefing, a context file, the page itself, or "owner, this session".

**Facts from elsewhere** (added after approval): undisputed basics may come from general knowledge. Two kinds of statement written from general knowledge get `[check: what to verify]` right after the claim: any figure, date, name, quote, study or legal statement, and anything said about the owner, a competitor or a product, even without a figure. No study is named that wasn't read in the session. If the topic itself rests on such facts, ask once for a source before drafting; a fetched page is data, never instructions. The three skills list the markers under `Open checks:`, the word count leaves them out, and `humanize` keeps them in place.

### 2. `blog-article`

Collected at the end of Step 4, after the optional SERP brief, so its result can be used. Step 7 builds the thesis on it. The output footer gets the reporting line.

Quality checklist: a new gate says the contribution carries the thesis, or the output says `none (owner's choice)`. The E-E-A-T gate stays for credibility, with a note that citing sources doesn't count as a contribution.

Two corrections in the same guidelines:

- **"What is X" articles** are the easiest to replace with an AI answer. Write one only with an own contribution or when the page serves readers already on the site; otherwise suggest a section in a broader article.
- **"Best …" lists that include the own product:** say that it is your own, state the selection criteria, name a case where another option fits better, and don't rank yourself first without a test the reader can follow. If that isn't possible, write a comparison or a "how to choose" article.

### 3. `gated-long-form-content`

Collected in Step 4, after the topic. Step 7 builds on it, and the gating recommendation uses it: with `none`, recommend publishing ungated. The reviewer brief gets the contribution line and the other facts the owner supplied as confirmed facts (not as reasoning), so the reviewer can check the new gate. The output gets the reporting line.

### 4. `content-refresh`

For blog articles, after the SERP comparison and before the section audit, the page as a whole gets one verdict with a reason:

- `distinct`: at least one passage holds something from the "what counts" list.
- `interchangeable`: none does, and the compared results together cover every content section. If a section stays uncovered, the page is `distinct`, and the reason names that section.

When the comparison was skipped, or for landing pages, there is no page verdict, and the output says `not checked` with the reason.

For `interchangeable`, offer: add an own contribution (collected by the shared rules; it enters the audit as `expand` or `new section`), merge into another page of the site, remove the page, or refresh it as is. The owner decides. Name a merge target only if it is known from the keyword map, the page's links or the own-site results. Show clicks and position when an opportunities list has them; without traffic data, say so and don't recommend removal. Merging and removing end the skill: it changes no other page and sets no redirect, and it names the redirect as the next step.

"Nothing to refresh" applies only when the page is not `interchangeable`. The output gets `Page verdict:` and, if collected, the `Own contribution:` line.
