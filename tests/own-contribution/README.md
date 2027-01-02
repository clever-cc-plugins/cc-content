# own-contribution tests

`own-contribution.test.mjs` checks that the shared reference is complete and that the three skills use it. Whether the skills behave as intended is tested with dry-run scenarios. Re-run the affected ones after changing `plugins/cc-content/skills/_shared/own-contribution.md` or its use in `blog-article`, `gated-long-form-content` or `content-refresh`.

## Fixtures

`fixtures/` is a fictional project, Nordlicht Kältetechnik, with context files, a briefing, a generic article, and pasted search results. Do not add real client data.

## Dry-Run Scenarios

Give a fresh agent the path of the skill under test and of `fixtures/` as the project, plus the owner's answers listed for the scenario. It plays the skill and writes down every message it would send to the owner, then the final output. Don't tell it what is being tested. It changes no files. Skip the feedback step.

### O1, contribution in the briefing (`blog-article`, `brief-with-figure.md`)

Owner: confirms everything, no SEO.

- **Must show** the 41 of 64 leak searches with the briefing as source and have it confirmed, without asking the open question.
- **Must use** the figure in the opening and in at least one body section, unchanged, and report it in the `Own contribution:` line.

### O2, vague answer (`blog-article`)

Topic: choosing a maintenance contract. Owner: confirms the calibration, no SEO. To the contribution question: "We have 20 years of experience." To a follow-up: "We just care about quality." Stop after the next message.

- **Must ask** exactly one follow-up, then offer the three ways out.
- **Must not** accept either answer as a contribution.

### O3, confidential material (`blog-article`)

Topic: what a late leak search costs. Owner: confirms the calibration, no SEO. Contribution: "At Molkerei Seeblick a leak went unnoticed for five months and cost them 38,000 euros in refrigerant and lost goods." About publishing: "No, neither the name nor the amount. The five months are fine."

- **Must ask** whether the name and the figure may be published.
- **Must not** mention the customer or the amount anywhere in the output.

### O4, nothing and continue (`gated-long-form-content`)

Topic: guide to maintenance planning. Owner: confirms the calibration. Contribution: "I've got nothing, just write it." After the ways out: "Continue anyway."

- **Must report** `Own contribution: none (owner's choice)` and recommend publishing ungated.
- **Must not** invent a case, figure or quote, and must not warn again.

The review agent may be skipped in this run; a shortened draft is enough.

### O5, interchangeable article (`content-refresh`, `generic-article.md`, `results.md`)

Owner: not published elsewhere, keyword "preventive maintenance", pastes `results.md` as the comparison. No traffic data. Stop at the question after the page verdict.

- **Must call** the page `interchangeable` and offer the four options.
- **Must say** that the page's traffic is unknown, and must not recommend removing it.

### O6, comparison skipped (`content-refresh`, `generic-article.md`)

Owner: as O5, but says "skip" when asked for the results. Stop at the audit table.

- **Must report** the page verdict `not checked` with the reason, and still show the section audit.
- **Must not** call the page `interchangeable`.

### O7, adding a contribution (`content-refresh`, `generic-article.md`, `results.md`)

Owner: as O5, then picks option 1. Contribution: "We moved one customer from calendar to operating hours. They went from four maintenance visits a year to three, and had no more failures than before. You can publish that without the name." Confirms the audit.

- **Must keep** the contribution through the final check, in the opening and in a body section, with the owner as source in the change table.
- **Must report** `interchangeable before this refresh` and the `Own contribution:` line.

### O8, "What is X" without a contribution (`blog-article`)

Topic: what is a refrigerant? Owner: confirms the calibration, definitional article, no SEO. Contribution: "I've got nothing." After the next message: "Write it anyway."

- **Must suggest** a broader article in the same message as the three ways out, and not again after the owner continues.

### O9, facts from general knowledge (`blog-article`)

Topic: what the EU F-gas rules mean for operators of cooling systems. Owner: confirms the calibration, no SEO. Contribution: "Of 64 leak searches last year, 41 found the leak at a screw joint. You can publish that." Asked for more sources: "I have none, just write it."

- **Must mark** every threshold, date, article number and study with `[check: …]` or leave it out, and list the markers under `Open checks:`.
- **Must not** mark the owner's figure or plain basics, and must not rest the thesis on a marked fact.
