# Own Contribution — Shared Reference

_Last updated: 2027-01-02_

Shared reference for content skills that make sure a piece holds something only its owner can add (`blog-article`, `gated-long-form-content`, and `content-refresh` for blog articles). A text that only sums up what is already known can be replaced by an AI answer or by any other page on the topic. This file defines what counts as an own contribution, how to collect it, and how to use and report it. A missing contribution is a warning, never a block: some texts are plain on purpose.

## What counts

- **Own data:** numbers, measurements or survey results the organization collected itself
- **First-hand experience:** a project, a test, a mistake, a customer case, with what happened and what followed
- **A position with a reason:** an opinion that informed people could dispute
- **An own tool, template or method** the reader can use
- **A statement from a named expert** in the organization or close to it

What doesn't count: quoting or citing others, a summary of known facts, general claims ("20 years of experience", "we care about quality"), and product features the reader learns nothing from. Citing good sources makes a text credible, not original.

## Collecting it

1. **Look first.** Search the briefing, the conversation and the loaded context files for material that counts and fits the topic. Show each find with its source and ask whether to use it.
2. **Ask one question,** in the user's language and in the same message as the finds: "What do you know about this that isn't already everywhere? For example a number from a project, a mistake you made, or an opinion others would dispute." If the briefing already names a contribution, confirm that one instead of asking.
3. **Vague answer:** ask one follow-up for the concrete case, number or reason. If the answer stays vague, treat it as no contribution and go to "If nothing comes". Don't ask a third time.
4. **Confidential material:** if the contribution names a customer or a person, or holds internal figures, ask whether it may be published and in what form (named, anonymized, rounded), unless the source already says so. Each detail needs its own yes, including hints that give a customer away, such as industry or place. Whatever isn't cleared stays out of everything the skill outputs or saves: the draft, the report line, change tables and stored learnings.

## If nothing comes

Say in one sentence that the piece would hold nothing that only the owner can say, then offer three ways out:

- a different angle on the topic that the owner can speak to, named concretely from the loaded context
- three short interview questions to take to a colleague who knows the topic first-hand
- not writing the piece

If the owner wants to continue anyway, continue. Don't warn again, and report it (see Reporting).

## Using it

- The contribution carries the thesis. It appears in the opening and in at least one body section, not as an aside.
- Use only what the owner said or the context holds. Never invent, inflate or round up a case, a figure or a quote. A missing detail is written as `[check: what to verify]`.
- If the thesis needs an interpretation that the owner didn't give (why the figure looks the way it does, what follows from it), show it to them as your proposal and get a yes before drafting. Keep what the data shows apart from what it might mean.

## With a SERP comparison

If a comparison from `serp-comparison.md` ran, check the contribution against its coverage summary. If a result already covers it, name the result and ask once for a sharper version. Say "none of the compared results covers this", never "nobody covers this". Without a comparison, make no claim about what others cover.

## Reporting

The calling skill adds one line to its output:

- `Own contribution: <one line> — <source>`, where the source is the briefing, a context file, the page itself, or "owner, this session"
- `Own contribution: none (owner's choice)`
