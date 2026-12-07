# v0.1.0-alpha release audit

**Historical release-preparation audit.** At that point, advisory verification, owner rights decisions, and final approval were open. The subsequent [dependency advisory verification](ALPHA-DEPENDENCIES.md) supersedes the earlier connection failure. This audit did not create a commit, tag, publication or deployment.

## Scope and evidence

Verify/audit mode, macOS ARM64, Node 26.13.0, installed lockfile dependencies and cached Chromium. Git HEAD is unborn; `git fsck --full` found no default refs and no integrity errors, `git count-objects -v` showed no objects, and the index and remote list were empty. The review concerns the local candidate files and static output, not future history or GitHub settings.

| Boundary | Evidence and limits |
| --- | --- |
| Contents and privacy | Reviewed blank academy records, synthetic benchmark artifacts, and the source/build file sets. A local pattern scan for private paths, email shapes and common credential formats found only intentional private-key test markers in source and no matches in `dist`. Pattern checks cannot prove absence. Reviewed PNG chunk types; removed an unnecessary EXIF chunk from the Aether cover without touching image chunks. Local evidence directories and raw third-party source snapshots are excluded. Review the exact release tree again before staging. |
| Aether extraction | No entire packaged file matched a blob in pinned Aether `e02f71a8e2018fb3f8d4747d2c2528614cae200f`; this does not prove independent authorship, rule out partial reuse, or convey rights. Aether HEAD and porcelain status fingerprints matched before/after in both checkouts. No release-prep command wrote to either reference. |
| Ingestion and rendering | Source review: `localFile`, manifest schema, real-path checks, Markdown HTML escaping and URL/image policy, and static SVG policy; existing discovery and SVG tests confirmed accepted package, declared art only, missing entrypoint rejection, and no academy publication. Reviewed HTML-escaped Builder offer JSON and text insertion. Package sources and artwork still require human approval; input checks do not constitute a complete sanitizer or a copyright review. |
| Browser and exports | Source review: opt-in, origin-scoped storage, draft removal, size/version/assessment checks, recognized-field import, and local downloads and clipboard. Chromium checked stale/corrupt data, a credential-like fixture, drafts, and exact UI exports. No outbound requests observed in the tested journeys; approved link navigation and deliberate export or AI sharing remain separate. |
| GitHub Actions | Workflow-level `contents: read`; checkout no longer persists its credentials. The deploy job alone has Pages/OIDC write scopes, and artifact upload and deploy require manual dispatch with `deploy` on `main`. No hosted Actions run or environment rules inspected. Actions use mutable major tags; review immutable pins during final hosted setup. |
| Dependencies and rights | `npm audit --json` from a neutral temporary project submitted public package/version data only; the registry endpoint returned `ECONNRESET` (exit 1). Advisory status **unverified**, not zero vulnerabilities. The installed metadata sample covered 345 of 417 lock entries, including MPL-2.0 dev tooling and an optional LGPL libvips package; it does not establish other-platform or distribution compliance. See [licensing](../LICENSING.md). |

## Clean-room walkthrough

Two fresh Chromium contexts at the local production `/axiomvera/` base path used a new private copy made from candidate files (no upstream `.git`, generated output or dependencies). The package visitor discovered Aether; the second visitor used custom mode. Each completed Builder, copied the exact exported prompt and downloaded JSON with `not_initialized`. The local package and chat-only custom paths resolved 31 and 25 referenced paths respectively (including canonical next-action records). Both reached setup, capability recovery and help. The browser attempted no outbound requests. This was an additional walkthrough, not a usability study.

Read-only handoff inspection found the blank canonical record directs to bootstrap, not a mission. A local mentor must confirm the working snapshot, gather missing essentials and avoid writes. A chat-only mentor must first obtain sanitized, path-labeled framework files; no initialized record or write permission follows from a prompt. This pass did not start a fresh external mentor or publish a repository to exercise GitHub template acquisition. The [controlled benchmark](benchmark-v1/RESULTS.md) and [initialized conformance trial](INITIALIZED-CONFORMANCE.md) are separate mentor evidence, not release-run outcomes.

## Final local regression

`npm run check`, `npm test`, `npm run build`, `npm run verify`, `npm run test:discovery`, and `npm run test:browser` all passed in `website/`. Typecheck had zero diagnostics. The suite ran 17 unit tests and 10 Chromium tests. Verification covered 26 HTML pages, 512 generated links/assets, 308 Markdown links in 119 documents, and 40 output files (828.7 KiB; one JavaScript asset at 6.5 KiB gzip). No second browser engine, screen reader, fresh registry install, hosted environment, or real learner was checked. Benchmark scores remained 105/120 control and 114/120 Axiomvera, with nine Unverified-to-Pass differences and no demonstrated depth advantage.

## Close before publication

- Complete an advisory check for the exact release lock, act on release-blocking results, and rerun checks if dependencies change. Verify shipped third-party notices when approving the final artifact and review any hosted Actions setup separately.
- Obtain owner approval for license, Aether attribution and redistribution, artwork and naming rights, and the exact candidate files and public commit identity. Hold back any uncleared content.
- Configure and verify private reporting channels before community intake. Obtain explicit authorization for the initial commit and public release; authorize Pages separately. Follow the [publication runbook](../../RELEASE.md#owner-only-publication-runbook).
