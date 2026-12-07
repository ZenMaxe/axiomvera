# Axiomvera v0.1 validation and readiness

**Experimental scope.** See the [release-focused audit](docs/validation/ALPHA-RELEASE-AUDIT.md) and [follow-up dependency verification](docs/validation/ALPHA-DEPENDENCIES.md). Local checks and dated advisory verification are separate from licensing, approval, and hosted checks. A learner pilot is needed to evaluate educational effectiveness, not as a precondition for an explicitly experimental alpha.

## Historical checks and reproduction

Run website checks from `website/`. Local environment: macOS 27.2 (arm64), Node 26.13.0, npm 11.20.0. Browser: cached Chromium headless shell 149.0.7827.55, desktop 1440 × 900 dark and mobile Pixel 7 emulation light with reduced motion. The configured browser download failed (`ECONNRESET`, then HTTP 403); the cached executable was supplied through `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. WebKit and other engines were not run.

| Check | Command or source | Result / limits |
| --- | --- | --- |
| Type checking | `ASTRO_TELEMETRY_DISABLED=1 npm run check` | No errors, warnings or hints. |
| Unit and schema | `npm test` | 17 tests: profiles A–M as configuration fixtures, real prompt file references, import/export, defaults and rejected input, manifest compatibility and static SVG policy. Not learner generation. |
| Site build and links | `ASTRO_TELEMETRY_DISABLED=1 npm run build` then `npm run verify` | 26 HTML pages, 511 generated links and asset references, and 245 internal Markdown links checked. Catalog, sitemap, canonical URLs, social images, 12-unit acyclic Aether map and six milestones checked. Static output 1048.0 KiB; one external JavaScript asset, 6.5 KiB gzip. No external-link availability or deployed GitHub Pages checks. |
| Public package discovery and privacy | `npm run test:discovery` | Disposable valid package appeared in catalog and got a route; undeclared art and synthetic learner state omitted. A missing required entrypoint rejected a second build. |
| Browser and accessibility | `npm run test:browser` | 10 passed: package and custom workflows, clipboard, JSON export/import, editing, validation, conditional lab details, stale/corrupt draft recovery, draft clearance, keyboard navigation, images and horizontal overflow. Axe WCAG A/AA rules on five routes in each theme; two desktop CTA contrast findings during entrance animation were fixed by removing the opacity ramp. Not a manual screen reader or conformance audit. |
| Visual inspection | Chromium screenshots and local asset render | Homepage, Aether page, builder review/form error sampled; all 15 SVGs rendered and inspected on light and dark surrounds. Both authored PNG previews checked visually. No live GitHub README render or field performance measurements. |
| Continuation | `node scripts/session-fixture.mjs`, then a fresh mentor using only that checkout | Actual agent recovered LAB-03, rework status, prior failed review, exact prediction step, curriculum adjustment and execution blocker. It noticed the initial fixture omitted linked templates; fixture generator now includes them. No lab executed and no live learner state changed. Missing handoff/repository failure behavior is specified, not model-tested separately. |
| Education and Aether parity | [Trial record](docs/EDUCATIONAL-EVALUATION.md) · [repeat artifacts](docs/validation/REGENERATED-DESIGNS.md) | Two actual synthetic designs and their repeats. Fresh review found premature first-mission prerequisites and unverified references. Repeat outputs improved first-mission placement; no independent release-quality score across all dimensions. The curriculum subset and high-level project arc are based on the verified local Aether revision, not operational parity. |

## Controlled benchmark v1.0 and alpha gate

[Controlled results](docs/validation/benchmark-v1/RESULTS.md): 16 saved designs and two independent partially blinded score sheets. Axiomvera demonstrated 114/120 benchmark criteria versus the strong standalone control's 105/120; all discordances were Pass vs Unverified, not corrected failures. Prerequisite and continuity evidence improved in the sample; depth, advanced progression, and first-action feasibility did not distinguish the groups. No benchmark instance was authorized or initialized. The separate accepted synthetic statistics instance and local [adjudication replay](docs/validation/benchmark-v1/LIFECYCLE.md) support a bounded alpha candidate, subject to rights, final release-security/contents review and explicit authorization. Real educational effectiveness remains Unverified. No Core, website or package behavior changed.

## Educational generation remediation

- [Root-cause analysis](docs/validation/EDUCATIONAL-ROOT-CAUSE.md) separates observed defects from unevaluated criteria. In the first audit, one run stopped at discovery and five reached provisional plans; none established full rubric acceptance.
- [Pinned Aether baseline](docs/validation/AETHER-BASELINE.md) used the same rubric and found gaps in explicit prerequisites, capstone acceptance, assessment mapping and adaptive workflow. Its relevant readings remain unchecked; it is not a passing control.
- [Staged benchmark](docs/validation/STAGED-BENCHMARK.md) reran six Builder exports and two holdouts in fresh contexts. Better checkpoint reporting and limited local reference inspection, but no full profile reached review and acceptance. No claim that the pipeline improved final curriculum quality.
- New bootstrap now uses the [design pipeline](framework/ACADEMY_DESIGN_PIPELINE.md), a checkpoint, source evidence register, bounded revision passes, and separate design/write gates. The prompt path test failed on the old export and passed after wiring. Website regression: 17 unit tests and 10 Chromium tests passed, 26 HTML pages built, discovery and privacy smoke passed. Both local Aether HEAD and status fingerprints matched earlier recorded values.
- [Initialized lifecycle conformance](docs/validation/INITIALIZED-CONFORMANCE.md) exercised a disposable statistics instance and actual failed/passing numerical checks. A fresh mentor recovered it without prior chat and independently scored the narrow design acceptable on all 15 criteria. The simulated mission still lacked independent ownership; no capstone or milestone was verified. The independent pass belongs to the separate lifecycle design, not any of the eight public-prompt trials.
- Independent protocol review identified a remediation closure ambiguity, a blocked first mission that could be misread as accepted, and incomplete `Initializing` recovery routing. Clarified those gates; reran local suite. Updated benchmark prompts were run before these recovery-only clarifications; a complete rerun of affected cases remains Unverified.
- [Readiness levels](RELEASE.md#readiness-levels) separate local software (Pass), educational protocol (Unverified), alpha (Unverified and unauthorized), and verified educational product (Unverified).

## Independent acceptance audit — 2026-12-06

- [Six browser-to-mentor handoffs, visual findings and independent security review](docs/validation/ACCEPTANCE-MATRIX.md). Six fresh mentors used exact pre-fix prompts. Local discovery worked; not one design earned full acceptance. No records were initialized or assessed. The revised handoff has automated coverage; a repeated fresh-mentor trial against that revised output was not completed in this pass.
- [Longitudinal simulation and separate mentor recovery](docs/validation/LIFECYCLE-ACCEPTANCE.md). The new mentor correctly refused to treat the synthetic snapshot as initialized. Canonical initialized lifecycle and advanced mastery remain Unverified.
- Post-fix `npm run check`, `npm test` (17), `npm run build` (26 pages), `npm run verify`, `npm run test:discovery`, and `npm run test:browser` (10) passed. Added a browser assertion for readable package selection, local integration help, and carrying answers forward. The new assertion first failed on the existing raw mode label. [Desktop Review](docs/validation/screenshots/review-desktop.png) · [Mobile Review](docs/validation/screenshots/review-mobile.png).
- Both Aether checkouts had identical HEADs and porcelain-status fingerprints before and after the acceptance audit; no operations wrote to either reference. Fingerprints check status, not file-byte integrity of unrelated untracked work.

## Privacy and preservation

The static generator selects curated Core documents, public package manifests/READMEs, and explicit media paths. The separate link verifier also reads academy Markdown, without publishing it; releasing source is a separate exposure from building the site. Asset containment and static SVG validations happen during build. Learner text stays in the browser unless explicitly exported or copied; saves are opt-in. The browser test recorded no outbound requests during the tested Aether browsing and onboarding journey. Secret-like input detection is deliberately not comprehensive; review anything before sharing it with an agent. The dependency vulnerability database, package publisher accounts, and GitHub environment settings were not audited.

Reference revisions inspected: the configured Aether reference checkout at `e02f71a8e2018fb3f8d4747d2c2528614cae200f`; the separate local implementation checkout stayed at `352ab90d8f2f0a8453d0e30189b0b0bb582c33c1`. No commands in this work wrote to either reference checkout. The reference checkout advanced independently and had additional worktree changes during this session. The inspected revision remains in its history; all later changes were left untouched. No original learner records, implementations, or source Git history are included in Axiomvera.

## Defect and gap register

| Severity | Finding | Status |
| --- | --- | --- |
| High | Repeat benchmark stopped before full review in all six repeat profiles and both holdouts; source access/coverage remained the common blocker. | Open; pre-stage equal accessible source packets and learner replies, then rerun to a fixed acceptance boundary. |
| Medium | Independent protocol review identified stage-12 closure, interrupted initialization and paused first-mission ambiguity. | Clarified; local suite passed. No fresh interrupted-write recovery test against the final wording. |
| High | No evidence that every dimension of the educational rubric passes across the targeted profiles or for a real learner. One narrow synthetic design passed independent review. | Open; expand complete artifact-level evaluation and pilot with a real learner. |
| High | No complete generated design passed the rubric; references unchecked, beginner route incomplete, and advanced/canonical lifecycle unverified. | Open; verify readings and rerun full bootstrap and lifecycle with approved learner records. |
| Medium | Review exposed raw path labels and external-looking integration file paths, and did not distinguish required handoff from optional export. | Fixed locally; browser regression passed. Fresh mentor response to revised prompt Unverified. |
| High | Website and package license/release approval not granted. | Open; recommendation in [license decision](LICENSE). |
| Medium | First-round Aether cancellation implementation and compiler parsing were placed before assessed prerequisites. | Protocol clarified and two fresh generation samples improved placement; no general reliability claim. |
| Medium | Independent privacy reviewer flagged image extension casing and stale opt-in drafts. | SVG normalization added defensively (manifest already enforces lowercase); old draft cleared with visible warning when credential-like text blocks saving. Recorded regression tests. |
| Medium | GitHub Pages settings and runtime deployment, second browser engine, screen reader and full usability review. | Unverified; validate in an approved test environment. |
| Low | SVGs contain some small supplementary text at narrow widths. | Full educational details remain in Markdown; static images are not the only representation. |

## Historical product-readiness gates

Pass below means evidence within stated local scope, not full production assurance.

| Gate | Status | Basis |
| --- | --- | --- |
| 1 — Architecture | Pass | Core, packages, instances, tools and website have explicit boundaries. Static discovery exercised. |
| 2 — Educational depth | Unverified | Year-scale protocol and two trials exist; no complete live evaluation or qualifying independent rubric review. |
| 3 — Framework generality | Unverified | Domain-neutral design and 13 different configuration fixtures; only two educational designs generated. |
| 4 — Aether fidelity | Pass | Package scope: 12 units, essential subject breadth, six evidence gates and parcel-dispatch evolution preserved; operational parity Unverified. |
| 5 — Onboarding usability | Pass | Tested desktop/mobile Chromium flows, import/export, clearer Review and error recovery; human pilot Unverified. |
| 6 — AI bootstrap integrity | Unverified | Six exact prompts reached fresh mentors; revised handoff has browser tests but no fresh agent rerun or approved, reconciled instance. |
| 7 — Environment intelligence | Unverified | Remote SRE and constrained-device proposals respected boundaries; neither environment was actually operated. |
| 8 — Continuity | Unverified | Fresh mentor restored an earlier fixture and separately rejected an incomplete simulation snapshot. Full initialized lifecycle still unverified. |
| 9 — Functional correctness | Pass | Local unit, integration, link and browser checks; hosted CI not run. |
| 10 — Visual quality | Pass | Sampled Chromium light/dark and desktop/mobile; screen reader and second engine unverified. |
| 11 — Security and privacy | Unverified | Static review and deterministic/browser protections exercised; no complete dependency or hosted-release audit. |
| 12 — Documentation | Pass | Markdown and built links checked; setup and release limitations documented. |
| 13 — Deployment readiness | Unverified | Production build and project base path validated locally; no remote GitHub Actions/Pages execution. |
| 14 — Honest claims | Pass | Draft, experimental, unverified, synthetic and simulated outcomes kept distinct. |

See the [engineering handoff](docs/ENGINEERING.md), [file inventory](docs/FILES.md), [release checklist](RELEASE.md), and [manual deployment steps](website/README.md#publish-only-after-authorization).
