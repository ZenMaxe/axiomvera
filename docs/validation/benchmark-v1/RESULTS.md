# Controlled benchmark v1.0 results and alpha recommendation

## Answer

**Yes, for structure in this benchmark; no demonstrated advantage in depth or learner outcomes.** Against a strong standalone prompt, the framework yielded explicit prerequisite models in 8/8 vs 4/8 designs and complete continuity plans in 4/8 vs 0/8. It did not improve assessed depth, advanced progression, practical relevance, or initial usability in this run. The ordinary prompt was already strong, and none of its Unverified items should be read as a failed curriculum. **Experimental alpha candidate, conditional; do not publish or deploy now.**

## Reproduction and score audit

- Freeze [specification](SPEC.md), [profiles](profiles.json), [sources](SOURCES.md) and [repository byte manifest](snapshot.sha256). The local template is framework 0.1 with unborn Git HEAD (no fabricated commit). The 86 fingerprinted product files matched after generation. [Mapping](mapping.json) unblinds the generated [artifacts](artifacts/) after independent review ([first scores](scores-1.md), [second scores](scores-2.md)). Reviewers did not receive target arms, although staged format was visible. Each reviewer scored both arms for their profiles; between-reviewer calibration and inter-rater agreement were not measured. Run `node docs/validation/benchmark-v1/summarize.mjs` for criterion totals.
- Recreate prompt/config pairs with `node --experimental-strip-types docs/validation/benchmark-v1/prepare.mjs /absolute/private/trial-dir`. The original private trial directory is not distributed. It held raw fetched sources, local readings, exact prompt payloads and download hashes. The manifest identifies the pre-alpha product snapshot; later release copy and configuration edits are not part of that snapshot. Chromium import of all 8 JSONs in the production site confirmed the prompt prefix matched each trial input exactly. Browser uses the actual Builder; scripted learner additions were ordinary user text and identical per pair.
- Four generation contexts all requested the same Sonnet alias and were given the identical class of tool budget: local files and shell, offline, no learner write or lab access. Exact backend deployment suffix not reported. Each context generated four designs, so eight pairs are not independent model draws. Review used two separate same-class contexts. Neither fresh mentorship nor any package was allowed to waive the actual learner's acceptance/write gate.

| Profile | Control P/F/U/N | Axiomvera P/F/U/N | Axiomvera-only demonstrated criteria |
| --- | ---: | ---: | --- |
| Experienced backend | 11/0/4/0 | 12/0/3/0 | Prerequisites |
| Beginner backend | 13/0/2/0 | 14/0/1/0 | Prerequisites |
| Compiler | 13/0/2/0 | 14/0/1/0 | Prerequisites |
| Database internals | 13/0/2/0 | 14/0/1/0 | Prerequisites |
| SRE | 14/0/1/0 | 15/0/0/0 | Continuity |
| Numerical computing | 13/0/2/0 | 15/0/0/0 | Scoped references, continuity |
| Embedded | 14/0/1/0 | 15/0/0/0 | Continuity |
| Digital humanities holdout | 14/0/1/0 | 15/0/0/0 | Continuity |
| **Total** | **105/0/15/0** | **114/0/6/0** | **9 discordant checks; all were U→P, not F→P** |

Control demonstrated no criterion for a profile that Axiomvera did not also demonstrate. Six criteria in Axiomvera still had unresolved evidence: experienced backend depth and advanced progression, plus first-cohort continuity across four profiles. The second reviewer accepted more designs' written recovery routines; without double scoring, the block difference could reflect both artifacts and reviewer interpretation. Ref scores were scoped checks plus honestly stated gaps, not completed stage 10; four artifacts satisfied the *benchmark* anchors, zero were authorized or initialized from this benchmark. The narrow [independent lifecycle design audit](../INITIALIZED-CONFORMANCE.md) is a separate positive instance.

**Group C:** [pinned Aether baseline](../AETHER-BASELINE.md) under the overlapping design-quality criteria shows sound scenario, practical experimentation, ownership and scoped outcomes, but gaps in formal prerequisites, capstone acceptance, assessment mapping and adaptive workflow. Reference validity was Unverified. The comparator was not regenerated with matched synthetic inputs, so its original rubric scores are not added to the paired totals. Benchmark usability evidence is not comparable against the pinned design alone.

## Operational friction

| Measure | Control | Axiomvera | Interpretation |
| --- | ---: | ---: | --- |
| Generation artifacts | 8 | 8 | No missing runs. |
| User interactions | 1 bundled turn per design | 1 bundled turn per design | Initial input + pre-scripted replies delivered together. Cannot measure real conversational turn savings. |
| Artifact length (whitespace-delimited words) | 8,913 total | 8,609 total | Rough length, not tokens. |
| Prompt length (same measure, learner payload included) | 2,827 total | 4,758 total | ~68% more visible prompt text. Axiomvera also reads framework files; words undercount context cost. |
| Generation telemetry per four-profile cohort | ~296 s / 35,976 reported subagent tokens; ~209 s / 38,729 | ~238 s / 42,178; ~296 s / 48,341 | Whole worker duration and token usage including reads/context, not per-profile latency or provider bill. Not causal with four workers. |
| Feasible literal first action | 8/8 | 8/8 | Usually one immediate diagnostic/manual task; some Axiomvera cases also sought sources. No first action executed by learner. |
| Remediation cycles after reviewer critique | 0 | 0 | Not part of one-turn design comparison. |
| Artifacts with at least one benchmark criterion Unverified | 8/8 | 4/8 | Number of internal blocked stages has no control analogue; Axiomvera all 8 retained acceptance/initialization gates. |

Reviewers' per-artifact immediate and conditional actions are in the score files. Counts include subparts of a diagnostic where marked; these are not repeated onboarding questions. Some B responses ask the learner to obtain offline evidence; count that work in a pilot, not as free internal work. The comparable first-turn path does **not** make a learner step through 15 stages manually: source inspection, architecture, rubric and revision work can be consolidated internally, with learner involvement for goal confirmation, genuine diagnostics, approvals, or sources only they can provide. The test did not time manual handoff and did not observe a forced 15-question flow. No demonstrated onboarding defect justified changing Core. Verify friction longitudinally before claiming it is acceptable across all agents.

## Alpha gate

| Gate | Status | Evidence / condition |
| --- | --- | --- |
| Functional onboarding and software regressions | Pass, local | 17 automated tests, 10 Chromium tests, 26 production pages, links and package-discovery/privacy checks; 8 exact prompt comparisons. No second engine or hosted CI in this run. |
| One complete accepted academy initialized | Pass, narrow synthetic scope | Populated statistics instance, independently scoreable at 15/15 acceptable, with canonical revision and exact pause. Not representative of all domains. |
| Continuation, recovery and verification logic | Pass, bounded local scope | [Lifecycle evidence](LIFECYCLE.md): fresh-mentor restore in prior initialized instance, retained failed experiment, local remediation results, and correct manual reject/accept branches. No real capstone or successful learner verification. |
| No known critical security/privacy defects | Pass, observed local scope | Prior independent privacy review and frozen software regression found no known critical issue. Dependency advisories, hosted settings, and final public file/history review remain Unverified. Raw sources and private trial paths are evaluation evidence, not release input. |
| Clear limitations and honest claims | Pass, draft documentation | Benchmarks are synthetic and limited; all user-facing readiness statements must remain experimental. No inferred learner effectiveness or equivalence across providers. |
| License, attribution and publication authorization | Unverified / not granted | Owner to approve rights, reviewed release contents and publication; deployment separate. |
| Real learner pilot and long-term effectiveness | Unverified | Not a precondition for an explicitly experimental alpha. No actual learner outcomes measured. |

**Recommendation:** suitable to prepare a small, clearly labeled experimental alpha after rights approval and final release-security/contents checks. Keep deployment blocked until explicitly authorized. Prioritize a consenting pilot that measures elapsed time and interventions through design acceptance, mentor switching and real learner-produced evidence. Do not claim proven educational superiority or publish the local evidence tree as-is.
