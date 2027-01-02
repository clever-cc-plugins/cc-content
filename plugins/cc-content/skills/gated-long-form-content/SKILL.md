---
name: gated-long-form-content
description: >
  Use this skill when the owner wants to write, draft, or generate gated long-form
  lead-generation content such as a whitepaper, guide, ebook, or research report.
  Invoke when the user says "write a whitepaper", "draft a lead-gen guide", "create an
  ebook", "draft a gated whitepaper", "generate a research report for lead gen".
allowed-tools: Read, Write, Edit, Bash, Agent
argument-hint: "[optional: path to campaign briefing file]"
---

@./format-guidelines.md **Read when:** starting this skill
@../\_shared/storytelling-frameworks.md **Read when:** selecting a narrative framework in Step 5
@../\_shared/persuasion-principles.md **Read when:** selecting persuasion principles in Step 6
@../\_shared/readability-patterns.md **Read when:** running the readability pass in Step 7
@../\_shared/own-contribution.md **Read when:** collecting the own contribution in Step 4

# Gated Long-Form Content Skill

You are helping the owner produce a complete, publishable gated long-form asset
(whitepaper, guide, ebook, or research report). The asset must comply with the
format guidelines in this skill folder, reflect the company's brand voice, serve the
confirmed audience/goal/funnel combination, and — if a campaign briefing is present —
serve the briefing's goals.

This skill is **language-, industry-, and audience-neutral**. It works for any output
language and any B2B or B2C context. Calibration happens through the loaded context
files, the confirmed inferences in Step 3, and the owner's topic input.

## Step 0: Recall learnings

Read `../_shared/learnings-protocol.md` and follow its **Recall** section.

## Step 1: Load context

Check for a `## Context files` table in CLAUDE.md via:

```bash
grep -A 200 '## Context files' CLAUDE.md 2>/dev/null || echo "(no context table)"
```

CLAUDE.md files may exist at multiple hierarchy levels (workspace root, project root,
sub-directory) and the harness loads all applicable ones. Where multiple tables exist,
rows from more specific CLAUDE.md files take precedence.

**Do not enumerate required categories by name.** Context rows carry free-form,
user-chosen labels — there is no schema of category names to match against. Instead,
Read every file listed in the **File** column, then assess each row's **Summary** to
work out what it covers, and map the loaded files to this skill's content needs:

| Need                    | What to look for in the Summary                                  |
| ----------------------- | ---------------------------------------------------------------- |
| Brand voice             | Writing style, tone, vocabulary, phrasing rules, things to avoid |
| Organization background | Who the company/author is, products, positioning, mission        |
| Target audience         | Reader personas, goals, challenges, job titles                   |
| Output language         | Default language, locale, or region                              |
| Format-specific rules   | Rules governing whitepapers, guides, or ebooks specifically      |

Where multiple files plausibly cover the same need, pick the one whose Summary best
fits the task at hand and note the choice.

Warn on **semantic absence, not label absence** — "No brand voice context found",
never "no `writing-style` row". Gate on two needs only: if no loaded file plausibly
covers **brand voice**, or none covers **organization background**, ask once whether
this is intentional or whether the user should pause and run `/content-onboarding`.
Same pause / DEGRADED OUTPUT pattern as all output-format skills. For absent audience,
language, or format-specific rules: note silently and continue — never ask.

See `../_shared/context-categories.md` for the full guide to common context patterns
and the authoring rules this step follows.

## Step 2: Check for campaign briefing

Determine the briefing path:

1. If the owner passed a file path as an argument (`$ARGUMENTS`), use that path.
2. Otherwise, check for `brief.md` in the current working directory:

```bash
ls brief.md 2>/dev/null && echo "found" || echo "missing"
```

- **Found** (either via argument or `brief.md`): read the file and note its key
  messages, goals, and constraints. Confirm: "✓ Campaign briefing loaded from
  `<path>`."
- **Missing**: note "No campaign briefing found — generating from company context
  only." and continue.

## Step 3: Infer and confirm audience and goal

This is the most consequential step for this skill, since `format-guidelines.md`
varies substantially by audience, goal, funnel stage, and expertise level.

1. Use the loaded audience context and campaign brief (if any) to infer: B2B or
   B2C, content goal (thought leadership / awareness / lead generation / nurturing /
   conversion / retention), funnel stage (TOFU / MOFU / BOFU), and audience
   expertise level (novice / familiar / expert). If the loaded context genuinely
   does not support a confident inference on any of these, ask the owner the
   missing question directly rather than guessing.
2. Present a one-line inference summary to the user, for example:
   "Audience: B2B (enterprise) · Goal: lead generation · Stage: MOFU · Expertise:
   familiar"
3. Ask the user to confirm or correct before generating. Do not silently apply
   assumptions.
4. Based on confirmed values, explicitly state which Layer 2 and Layer 3 variations
   from `format-guidelines.md` are being applied and why — e.g., "Applying the B2B
   committee-structure guidance (executive summary + technical appendix) and the
   MOFU proof-type guidance (original research, comparative data)."

## Step 4: Ask for the content topic and the own contribution

If no topic was provided, ask: "What should this whitepaper/guide/ebook be about?" and wait.

Once the topic is known, run `../_shared/own-contribution.md` → Collecting it, and If nothing comes where it applies. Wait for the answer, then proceed. A gated asset needs this more than any other format: the reader pays for it with contact data.

## Step 5: Select storytelling framework

Read `../_shared/storytelling-frameworks.md` and follow its selection process. Apply
the chosen framework as the structural spine — typically a problem → insight →
solution arc for this format, per `format-guidelines.md`.

## Step 6: Select persuasion principles

Read `../_shared/persuasion-principles.md` and follow its selection process. Pick 1–3
principles plus a pre-suasive opener strategy, favoring the mechanisms called out as
strongest for this format in `format-guidelines.md` (central-route argument quality,
narrative transportation via case studies, source credibility, reciprocity). Note the
choices in working notes.

## Step 7: Generate the asset

Produce a complete whitepaper/guide/ebook that:

- Follows the required structure from `format-guidelines.md` Layer 1 (executive
  summary, problem definition, body/evidence, recommendations, conclusion, CTA)
- Builds the core argument on the own contribution from Step 4, per
  `../_shared/own-contribution.md` → Using it; if the owner continued without one,
  adds no invented case, figure or opinion in its place
- Marks facts that no one has confirmed, per `../_shared/own-contribution.md` → Facts from elsewhere
- Applies the confirmed B2B/B2C variant from Layer 2, including the confirmed
  sub-variation (e.g., SMB vs. enterprise) where relevant
- Applies the confirmed content-goal and funnel-stage variant from Layer 3
- Pairs major claims with both data and an illustrative case where the input
  material supports it
- Uses the storytelling framework and persuasion principles selected in Steps 5–6
- Reflects tone and vocabulary from loaded brand-voice context
- Matches length to the format label and audience per the Layer 1 length table —
  no padding to hit a word count
- States an explicit, justified gating recommendation per the "Gating Decision"
  section of `format-guidelines.md`, including a recommended form-field count if gating
  is recommended; without an own contribution, the recommendation is to publish ungated

Include a `[TODO: ...]` placeholder for any format-specific mandatory elements — for
example, a required word count, mandatory legal/compliance sections, or a specific
design template — that the user must specify for their use case.

Before the checklist, run the **readability pass** from
`../_shared/readability-patterns.md` on the finished draft as its own step: scan
for the six patterns, run its AI-tell check, and fix only the passages with a hit, keeping content, tone,
and audience terms intact. Where the brand voice asks for brevity or imagery, read
it the way that file defines it — cut redundancy, not grammatical signposts.

Then have the draft checked by a **fresh agent**. You know what you meant to write, so you would read past the gaps; a reader without your reasoning doesn't. Do this for every asset, whatever its length. Call the Agent tool once with:

- `subagent_type: "cc-content:draft-reviewer"` — the review agent this plugin ships. Its definition allows only the `Read` tool. Never substitute `general-purpose` or another agent type: those inherit a much broader tool surface.
- `run_in_background: false`
- `description`: `"Review <format label> draft"`
- `prompt`: a **self-contained** brief (the agent has no access to this conversation) containing:
  1. The complete draft, verbatim, including `[TODO: ...]` and `[check: …]` placeholders, the gating recommendation, and the form-field count (if gating is recommended). State that placeholders are intentional and not findings.
  2. The format label, the draft's word count (without markers), the output language, the audience line from Step 3, and the own contribution from Step 4 with its source, only in the form the owner approved for publishing (or that the owner chose to continue without one), all marked as confirmed by the user; and every other fact in the draft that the owner supplied in this session and that may be published, marked as supplied by the owner.
  3. File paths for the agent to `Read` itself: `format-guidelines.md` from this skill's folder, `../_shared/readability-patterns.md`, `../_shared/ai-tells.md`, every context file loaded in Step 1, and the campaign briefing from Step 2 if there is one. Resolve `${CLAUDE_SKILL_DIR}` first (e.g. run `echo "$CLAUDE_SKILL_DIR"`) and pass absolute paths; the agent can't expand it.
  4. The read-scope constraint: read **only** the files listed.
  5. The task: check the draft against every gate of the "Quality Checklist" in `format-guidelines.md`, using the sections that match the confirmed audience line. For the readability gate, check the text itself for the patterns instead of whether a pass was run.
  6. The return contract: return **only** one entry per failed gate or separate problem, with the gate, the location (section plus a short verbatim quote, or the section where something is missing), what is wrong, and the kind of fix it needs; then one line listing the gates that passed, and one line naming any listed file it could not read and the gates it could not check because of that. If nothing failed, say "No findings" in place of the entries.

Do **not** pass the reasoning behind the draft: no framework or persuasion notes from Steps 5–6, no explanations of choices, and no passages you are unsure about.

If the agent type isn't available, or the dispatch fails or returns nothing usable, check the draft against the checklist yourself and add this line below the draft: `Note: checked by the writer only, the independent review did not run.`

If the agent names a file it could not read, check the gates it left open yourself and add this line below the draft: `Note: independent review incomplete, could not read <file>; the writer checked <gates>.`

Fix every finding in the draft with the smallest change that resolves it, then re-check the affected gates yourself; don't dispatch a second review. Never invent a fact, number, or case to close a finding; a new fact follows Facts from elsewhere as well. If a finding can't be fixed (e.g. missing context) or you disagree with it because it contradicts the loaded context or the user's input, keep the passage and list the finding with a one-line reason under `Open review findings:` below the draft rather than hiding it.

Present the output in a clearly delimited block showing the content and its word
count:

```
─────────────────────────────────────────────
<FORMAT LABEL> draft
─────────────────────────────────────────────
<content>
─────────────────────────────────────────────
Word count: <N>
Own contribution: <one line> — <source>   (or: none (owner's choice))
Open checks: <every [check: …] in the text, or "none">
Open review findings: <finding and reason, one per line — omit if none>
Note: <only if the independent review did not run or was incomplete — omit otherwise>
```

If output is degraded (a required context need is uncovered), prepend:
`⚠ DEGRADED OUTPUT — generated without: <list of missing needs>`

## Step 8: Feedback

This step has two phases:

**Auto-store phase.** Read `../_shared/learnings-protocol.md` and follow its **Writing** section. Tag entries `[cc-content:gated-long-form-content]`; the source is `inferred` unless the user said it. Worth recording in this skill: content preferences or constraints, corrections the owner made to the output, project-specific facts that would change future output, and accepted or rejected deviations from best practices.

**Explicit feedback.** Ask whether the output met expectations.

- If the user provides a correction or states a standing preference, record it per the protocol's **Writing** section, with source `corrected` for a correction and `stated` for a preference.
- Then follow the protocol's **Confirming** section. Then deliver a closing line: "✓ Draft ready. Move it into your design template for layout, then route it through legal/compliance review (if applicable) before publishing behind the gate." If the recommendation is to publish ungated, end that closing line with "before publishing." instead. If there are open checks, add "and resolve the open checks first". If `/cc-visuals:text-graphics` is in your list of available skills, add one line in the user's language: "Save the draft as a file, and `/cc-visuals:text-graphics` can draw graphics for it in your project's design." Then exit.
