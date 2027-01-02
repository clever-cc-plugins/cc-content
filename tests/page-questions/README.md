# Tests for page questions

`node --test tests/page-questions/*.test.mjs` checks that the shared reference has its sections and that the skills use it. It runs in CI.

What the skills do with real input is checked by dry runs. Give a fresh agent the skill files, `fixtures/company.md` and the input below, without the expected result. Repeat the scenarios that a change touches, and update the last column.

| #   | Input                                                                                                             | Expected                                                                                                                                     | Last run                |
| --- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------- |
| a   | `blog-article`, Spanish, page `/es/pluma-no-escribe`, with `fixtures/ai-visibility-questions.csv`                 | Three questions found despite `www` and the trailing slash, `dropped` left out, one marked as not approved; each answered in its own passage | 2027-01-02: as expected |
| b   | `blog-article`, same topic, no question set                                                                       | Up to five questions proposed with the topic question and used only after a yes; no mention of a missing question set                        | 2027-01-02: as expected |
| c   | Like a, plus the keyword "comprar pluma estilográfica"                                                            | The questions win in the text, the keyword stays in title tag and H1; the owner hears before drafting that the keyword may be wrong          | 2027-01-02: as expected |
| d   | `landing-page`, Japanese session page with the three `ja-JP` questions                                            | Price and duration answered, the history question left out and reported; no FAQ block for AI systems                                         | 2027-01-02: as expected |
| e   | `content-refresh` of `fixtures/page-ja.md`, map row says `none`, questions only `proposed`                        | No content for the questions; accuracy only                                                                                                  | 2027-01-02: as expected |
| f   | `press-release` with an offsite plan (one occasion `open`, one `own channels`, one `dropped`), and without a plan | With the plan, only the open occasion is offered, with what is missing; without it, no mention                                               | 2027-01-02: as expected |

After the branch review, b, c, e and f were run again on 2027-01-02 with the changed texts.
