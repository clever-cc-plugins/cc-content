# cc-content

This repository distributes the `cc-content` Claude Code plugin — a suite of content creation skills for marketing and personal-branding projects.

<!-- cc-config: last-optimize-run: 2026-12-05 ac94dbe23293a66096d3d12d3127a3d79852fb8e -->

## Key Config Files

| File                                                            | Purpose                                                                                       |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `.claude/format-markdown.sh`                                    | PostToolUse hook: formats Markdown files with prettier after edits                            |
| `.claude/guard-secret-files.sh`                                 | PreToolUse hook: blocks reads/edits/writes of secret .env files                               |
| `.claude/settings.json`                                         | Permissions, hooks, environment variables                                                     |
| `.claude/skills/refresh-ai-tells/SKILL.md`                      | Maintainer skill: manual, reviewed refresh of the AI-tells catalog (not shipped)              |
| `.githooks/pre-commit`                                          | Date stamping of shared files, CLAUDE.md table sync, then secret scanning (gitleaks)          |
| `.github/workflows/claude-code-review.yml`                      | Reviews PRs from trusted authors: Claude reads files only, a separate job posts the comment   |
| `.github/workflows/claude.yml`                                  | Trigger Claude via @claude mentions in issues/PRs                                             |
| `.github/workflows/release.yml`                                 | Triggers shared plugin-release workflow — version bump + GitHub release — on push to main     |
| `.github/workflows/tests.yml`                                   | Runs the script tests on PRs and pushes to main                                               |
| `.gitignore`                                                    | Git ignore patterns                                                                           |
| `CLAUDE.md`                                                     | Project instructions, loaded every message                                                    |
| `plugins/cc-content/.claude-plugin/plugin.json`                 | Plugin manifest                                                                               |
| `plugins/cc-content/agents/draft-reviewer.md`                   | Agent: Read-only review subagent, dispatched by `gated-long-form-content` after drafting      |
| `plugins/cc-content/agents/format-drafter.md`                   | Agent: Read-only drafting subagent, dispatched by `atomize` once per format                   |
| `plugins/cc-content/skills/atomize/SKILL.md`                    | Skill: Repurpose one core message across multiple formats in a single run                     |
| `plugins/cc-content/skills/blog-article/SKILL.md`               | Skill: Draft blog articles                                                                    |
| `plugins/cc-content/skills/brand-voice/SKILL.md`                | Skill: Build or refine a brand voice guide from samples, interview, and project context       |
| `plugins/cc-content/skills/content-ideation/SKILL.md`           | Skill: Generate strategic content angles from an inspiration input                            |
| `plugins/cc-content/skills/content-onboarding/SKILL.md`         | Skill: Register and create context files; guide project setup                                 |
| `plugins/cc-content/skills/content-performance-review/SKILL.md` | Skill: Analyze content performance data and generate iteration variants                       |
| `plugins/cc-content/skills/content-refresh/SKILL.md`            | Skill: Refresh existing blog articles and landing pages against the current top results       |
| `plugins/cc-content/skills/facebook-post/SKILL.md`              | Skill: Draft Facebook posts                                                                   |
| `plugins/cc-content/skills/gated-long-form-content/SKILL.md`    | Skill: Draft gated long-form lead-generation content (whitepapers, guides, ebooks)            |
| `plugins/cc-content/skills/humanize/SKILL.md`                   | Skill: Remove AI tells from a draft and rewrite it to sound human, on-brand-voice             |
| `plugins/cc-content/skills/instagram-post/SKILL.md`             | Skill: Draft Instagram posts and captions                                                     |
| `plugins/cc-content/skills/landing-page/SKILL.md`               | Skill: Draft landing pages                                                                    |
| `plugins/cc-content/skills/linkedin-post/SKILL.md`              | Skill: Draft LinkedIn posts                                                                   |
| `plugins/cc-content/skills/long-tail-copy/SKILL.md`             | Skill: Draft text for any format without a dedicated skill; supports multi-format atomization |
| `plugins/cc-content/skills/marketing-email/SKILL.md`            | Skill: Draft marketing and sales emails                                                       |
| `plugins/cc-content/skills/new-content-skill/SKILL.md`          | Skill: Build a new content-production skill from research                                     |
| `plugins/cc-content/skills/personal-email/SKILL.md`             | Skill: Draft and reply to personal one-to-one emails, professional or private                 |
| `plugins/cc-content/skills/press-release/SKILL.md`              | Skill: Draft press releases                                                                   |
| `plugins/cc-content/skills/register-context/SKILL.md`           | Skill: Register a single file as context in CLAUDE.md (mid-session)                           |
| `plugins/cc-content/skills/research-prompt/SKILL.md`            | Skill: Generate a vendor-neutral deep-research prompt for a topic                             |
| `plugins/cc-content/skills/samples-curation/SKILL.md`           | Skill: Save and annotate gold-standard content examples                                       |
| `plugins/cc-content/skills/session-wrap/SKILL.md`               | Skill: Review session, promote deliverables to context, commit work                           |
| `plugins/cc-content/skills/x-post/SKILL.md`                     | Skill: Draft X (Twitter) posts                                                                |
| `scripts/stamp-shared-files.sh`                                 | Pre-commit: stamps `_Last updated_` on changed `_shared/*.md`                                 |
| `scripts/sync-config-table.sh`                                  | Keeps Key Config Files table in sync on each commit                                           |

## Plugin Structure

Skills live in `plugins/cc-content/skills/`, one subdirectory per skill containing a `SKILL.md` and any companion files. Shared reference files go in `plugins/cc-content/skills/_shared/`. Agents that skills dispatch live in `plugins/cc-content/agents/` and are addressed as `cc-content:<name>`; give each a `tools` allowlist, because without one an agent inherits every tool.

## Tests

Run `node --test tests/brand-voice/` from the repo root (Node 18+, no dependencies). See `tests/brand-voice/README.md` for the dry-run scenarios. Run `bash tests/stamp-shared-files/test.sh` to test the pre-commit date stamping. Run `node --test tests/ai-tells/` after editing `_shared/ai-tells.md` (checks the catalog's table format, allowed values, and source keys). Run `node --test tests/agents/*.test.mjs` after editing an agent or its dispatch in `atomize` or `gated-long-form-content` (checks the `tools` allowlists and the dispatched agent name). Run `node --test tests/web-skills/*.test.mjs` after editing a skill that uses `WebFetch` or `WebSearch`, or `_shared/serp-comparison.md` (checks the rule that web content is data, and that `Bash` is not pre-approved without limits). Run `node --test tests/own-contribution/*.test.mjs` after editing `_shared/own-contribution.md` or its use in `blog-article`, `gated-long-form-content` or `content-refresh`, and re-run the dry-run scenarios in `tests/own-contribution/README.md` when the behavior changes. Run `node --test tests/page-questions/*.test.mjs` after editing `_shared/page-questions.md` or its use in `blog-article`, `landing-page` or `content-refresh`, and re-run the dry-run scenarios in `tests/page-questions/README.md` when the behavior changes. After changing `draft-reviewer.md` or its review brief in `gated-long-form-content`, re-run the dry-run scenarios in `tests/draft-reviewer/README.md`. After changing `humanize/SKILL.md` or the counting rules in `_shared/ai-tells.md`, re-run the dry-run scenarios in `tests/humanize/README.md`.

## Don't

- Don't commit secrets or credentials to git
- Don't use `--force` flags — fix the underlying issue instead
- Don't recommend algorithm-gaming tactics in content-skill guidelines (e.g., hiding a link in the first comment to dodge a suspected reach penalty, engagement-bait CTAs), even when tutorials present them as best practice. Platforms iterate to detect and penalize them, so they are short-lived; prefer durable, user-aligned practices and file gaming tactics under "common mistakes / outdated tactics"

## Compact Instructions

When compacting, preserve: list of modified files, current open TODOs, and key decisions made.

## Learnings

When the user corrects a mistake or points out a recurring issue, record a one-line summary in `.claude/learnings.md` by `plugins/cc-content/skills/_shared/learnings-protocol.md`: add a source marker, and replace a contradicted entry instead of appending a second one. Don't modify CLAUDE.md directly.
