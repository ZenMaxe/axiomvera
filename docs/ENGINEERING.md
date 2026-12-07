# Implementation decisions and handoff

1. **Framework and packages.** Keep Markdown and Git as contracts. Compared with a runtime, this is inspectable and portable, but agent adherence requires real evaluations. Package content is not canonical learner state. Aether is a clean rewrite of the domain progression verified in the local reference; its explicit dependency mapping is a package design decision, not a historical transcript.
2. **Website.** Use Astro static pages and package discovery at build time instead of a service or manually maintained catalog. Keep Node under `website/`. Build reads explicit public files; package paths and metadata are checked. Rich content and SVG remain repository-owned.
3. **Builder.** Generate a versioned configuration and a handoff, not an academy. Separate hosting from execution and self-report from evidence. Use opt-in browser drafts; no AI API, DB, remote access or tracking.
4. **Release.** PRs can validate; Pages deployment is explicit manual opt-in from `main`. License, name rights and publication remain owner decisions. Keep actual outcomes and gaps in [validation](../VALIDATION.md) and [release checklist](../RELEASE.md).

Implementation sequence: preserve reference → Core/records → manifests/Aether → brand/package pages → Astro → builder/schema → deterministic and browser validation → fresh-agent evaluation → release decision. Reproduce software tests under `website/`. For a continued review, start from the first unverified gate in [validation](../VALIDATION.md) and the [operating docs](../website/README.md).
