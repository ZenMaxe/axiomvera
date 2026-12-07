# Axiomvera v0.1.1-alpha release checklist and roadmap

See the [release notes](docs/ALPHA-NOTES.md), [final local review](docs/demo/FINAL-REVIEW.md), [dependency findings](docs/validation/ALPHA-DEPENDENCIES.md), and [historical release audit](docs/validation/ALPHA-RELEASE-AUDIT.md). This checklist does not authorize publication.

## Readiness levels

| Area | Release scope | Evidence still needed |
| --- | --- | --- |
| Website and Builder | Static Pages release; the Builder produces planning inputs only. | Verify the exact hosted artifact, public routes, and both Builder flows at every release. |
| Educational protocol | Framework and schema 0.1 are unchanged; Aether remains an experimental v0.1.0 package. | Repeated fresh mentors must reach independently acceptable designs and resume actual instances. Checkpoint compliance alone is insufficient. |
| Learning outcomes | Not established by benchmark or simulation. | Run a consented pilot with independently assessed learner evidence before claiming effectiveness. |

## Owner-only publication runbook

1. Confirm explicit owner authorization, license and redistribution rights, attribution, static dependency scope, and the exact public inventory. Exclude private learner records, local artifacts, dependency caches and generated output. Verify the final notes and source links. Do not claim trademark clearance or zero vulnerabilities.
2. In an isolated checkout of the intended release branch, run the complete local suite against exactly what will ship. Review the content and file hashes, then commit with the authorized identity. Preserve published branches and tags; do not overwrite unrelated changes or force-push.
3. Push the verified commit to the authorized repository. Run hosted validation on `main`, inspect the uploaded static artifact, and use the protected Pages deployment environment only with separate deployment authorization. Verify the live base URL, Aether and custom Builder flows, privacy boundaries, metadata, 404, and demo files.
4. Create an annotated tag at the reviewed commit and publish a GitHub **prerelease** with [release notes](docs/ALPHA-NOTES.md). Verify the tag, source tree, README renders, and links. Keep existing private security reporting in place and do not open public issues until the required reporting channels are ready. The [repository social preview](assets/branding/social-preview.png) can be uploaded separately with owner approval.
5. If a serious issue appears, stop and notify the owner. For an exposed secret, rotate it and follow a reviewed incident plan; deleting a file does not erase Git history.

## Roadmap

1. Pilot with real learners; improve diagnostic and resume prompts based on observed failure modes.
2. Add optional link and manifest checks if contributor friction warrants them. Keep the Markdown and Git workflow usable without tools.
3. Consider additional packages and interoperability after v0.1 proves package authoring and upgrade review. No registry service, CLI, or automated evaluator is planned for this release.
