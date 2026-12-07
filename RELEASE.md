# Axiomvera v0.1.0-alpha release checklist and roadmap

See the [release audit](docs/validation/ALPHA-RELEASE-AUDIT.md), [dependency findings](docs/validation/ALPHA-DEPENDENCIES.md), and [licensing decision](docs/LICENSING.md). This checklist does not authorize publication.

- [ ] For an experimental alpha, verify the local essentials and close publication blockers in the [alpha gate](docs/validation/benchmark-v1/RESULTS.md#alpha-gate). A consented pilot may take place during alpha. Close educational validation gaps before a verified-product release.
- [ ] Confirm Apache-2.0 or choose another license; review framework rights, Aether attribution and redistribution terms before finalizing.
- [ ] Confirm naming rights and approved release contents. No trademark or domain availability check has been performed. Review files and history for private material; never publish an instance checkout as the template.
- [ ] Obtain explicit publication approval; only then set up a public GitHub template and cut a versioned initial release. Upload the [social preview](assets/branding/social-preview.png) and verify GitHub rendering after publication is authorized.

## Readiness levels

| Level | Current | Required evidence |
| --- | --- | --- |
| Local software | Pass (local scope) | Production-path build, privacy/discovery checks and browser regression; no hosted claim. |
| Educational protocol | Unverified | Repeated fresh mentors reach independently acceptable designs with checked sources; initialize, operate and resume disposable instances with recorded evidence. Checkpoint compliance alone is insufficient. |
| Experimental public alpha | Conditional candidate; publication not authorized | [Local alpha gate](docs/validation/benchmark-v1/RESULTS.md#alpha-gate) supports preparing a bounded, explicitly experimental release. Review the dated advisory results, approve contents and rights, and authorize publication separately. No effectiveness claim. |
| Verified educational product | Unverified | Actual learner pilot with independently assessed evidence, beyond benchmark/simulation. Confirm scope, accessibility and provider limits; no guarantee across models or domains. |

## Release candidate notes

Axiomvera v0.1 provides Markdown/Git academy protocols, the experimental Aether package, and an optional static Builder. The acceptance pass clarified the handoff: the chosen package is named in plain language, AI integration help is available on the local site, and the mentor prompt asks not to repeat answered questions. See [getting started](README.md) for Core and [local setup](website/README.md) for the website. The Builder creates planning inputs only.

## Human approval gates

- [ ] Approve scope and handling of learner evidence for a real pilot; separately grant writes or lab access where appropriate.
- [ ] Approve the candidate license, package attribution and reviewed set of files and history.
- [ ] Review the advisory result and hosted CI environment, then authorize publication and Pages deployment separately. Do not equate manual dispatch with a reviewed GitHub environment protection rule.
- [ ] After authorization only, verify hosted routes, metadata, 404, privacy boundaries and rollback.

## Roadmap

1. Pilot with real learners; improve diagnostic and resume prompts based on observed failure modes.
2. Add optional link and manifest checks if contributor friction warrants them. Keep the Markdown/Git workflow usable without tools.
3. Consider additional packages and interoperability after v0.1 proves package authoring and upgrade review. No registry service, CLI or automated evaluator planned for this release.

## Owner-only publication runbook

**Do not run publication steps until license, Aether and artwork rights, advisory review, and the final candidate tree are approved.** Publication and Pages activation are separate approvals. Draft copy must be updated once rights and availability are settled, then checks rerun against exactly what will ship.

1. Review [licensing](docs/LICENSING.md), [draft release notes](docs/ALPHA-NOTES.md) and [validation](VALIDATION.md). Approve a public file allowlist or reviewed manifest, including benchmark artifacts after redaction. Exclude `.git`, generated output, dependency caches, temp fixtures, raw sources, and all filled learner files. Approve a public commit author address (use a GitHub no-reply address if desired). Replace the license placeholder only after approval.
2. In an isolated local release checkout containing only the reviewed files, initialize `main` (`git init -b main` for a new checkout). Stage only the approved tree, review `git diff --cached --stat` and `git diff --cached`, rerun the content scan and full suite, and create the initial release commit only with explicit approval. Never stage an existing personal academy. Save the verified commit ID.
3. With publication approval, create an empty authorized public GitHub repository (no generated README or license); set `main` as default and enable Template repository. Attach the approved remote and `git push -u origin main` from the reviewed checkout. Use read-only default Actions permissions and no automatic write tokens for PRs; require PR review and passing validation for subsequent `main` changes where supported. Enable issues and verified private security/conduct reporting before accepting reports. Upload the reviewed social preview under repository settings.
4. Check the public tree and README rendering against the approved commit. Create the annotated tag with `git tag -a v0.1.0-alpha <reviewed-commit> -m 'Axiomvera v0.1.0-alpha'`, then `git push origin refs/tags/v0.1.0-alpha` only when release publication is authorized. Create a GitHub **pre-release** with `gh release create v0.1.0-alpha --verify-tag --prerelease --title 'Axiomvera v0.1.0-alpha' --notes-file docs/ALPHA-NOTES.md` after updating those notes from candidate to release wording. Do not upload unreviewed archives or dependency/build caches.
5. With separate Pages activation approval, configure branch and environment protections, then follow [Pages deployment](website/README.md#publish-only-after-authorization) for the authorized `main` revision. Verify real hosted paths, an Aether and custom flow, headings and metadata, social image, custom 404, and no outbound learner requests. Record the deployment revision and results. If a serious issue appears, suspend Pages or redeploy a reviewed safe revision; remove exposed material and rotate any exposed credentials rather than relying on deletion alone.
