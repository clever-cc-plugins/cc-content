# Fresh-agent review for gated-long-form-content: design

_Approved 2027-01-01. Source: issue 25._

## Why

In Step 7 the agent that wrote the asset also checks it. It reads with the intent in mind and misses gaps. For a whitepaper a missed gap is expensive.

## Design

- New plugin agent `draft-reviewer` with `tools: Read`. It gets the draft, the confirmed audience line, and the paths of the guidelines, the readability reference files, and the loaded context files, but not the writer's reasoning. It returns findings (gate, location, problem, kind of fix) and never rewrites.
- It runs on every asset. Even a short whitepaper is about 2,000 words, so a length threshold would rarely skip anything.
- The draft goes into the prompt, so no stray file is left in the user's project.
- The writer fixes the findings and re-checks the affected gates. There is no second review. Findings that can't be fixed or that the writer disputes are shown below the draft.
- If the reviewer fails, the writer checks the draft itself, and the output says so.

## Approaches considered

- **One fresh review (chosen):** removes the blind spot for the cost of one dispatch.
- **Stricter self-check:** free, but keeps the blind spot.
- **Review loop until everything passes:** more tokens for little gain.

## Non-goals

Other long formats. The agent takes its checklist from the prompt, so another skill can use it later, once it has proven itself here.
