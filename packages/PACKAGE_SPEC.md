# Axiomvera package specification 0.1

A package is a directory with `README.md`, `package.yaml` and the manifest's Markdown entrypoints. Additional mission, experiment and reference files are optional and linked from the package README. Related material may share a document; this keeps the manifest small and avoids repeating objectives, deliverables and milestones. `_template/` is a scaffold, not an installable catalog entry.

| Required field | Form |
| --- | --- |
| `schema_version` | String `"0.1"`; unsupported values block initialization. |
| `framework_compatibility` | String `"0.1"` for this Axiomvera Core version; exact match in v0.1. |
| `id`, `name` | Stable lowercase ASCII slug (`[a-z][a-z0-9-]*`) and display name. Catalog directory matches ID. |
| `version` | Quoted package SemVer, independent of framework and manifest schema. |
| `status` | `experimental`, `stable`, or `deprecated`. |
| `description` | Nonempty summary. |
| `domains`, `target_audience` | Nonempty lists of labels. |
| `default_language` | Language tag used as a fallback only. |
| `personalization` | Map: `language: configurable`, `pace: configurable`, `curriculum: adaptive`, `assessments: adaptive`, `missions: progressively-generated`. |
| `entrypoints` | Map with `curriculum`, `scenario`, `prerequisites`, `mentor_guidelines`, each an existing relative Markdown file. |

Use a single YAML mapping with plain data: no duplicate keys, aliases, custom tags, code, hooks, secrets, or embedded instructions to execute tools. Read human-readable metadata without a parser, or use safe YAML parsing if available. Entrypoints must stay inside the package and may not traverse parent paths, use URLs, or follow symlinks out of the directory. Unknown metadata cannot grant permissions or add required runtime dependencies. Validate essential objectives, capability dependencies and a viable first action before use.

Use SemVer: patch for corrections without changing outcomes, minor for backward-compatible additions, major for incompatible changes to essential objectives, prerequisite contracts or progression. Preserve provenance for each release. A package version describes the source content; adapting a learner instance does not change it. See [upgrade procedure](README.md#upgrade-a-package).

See the [machine-readable manifest schema](../schemas/package-0.1.schema.json) for the website build validator. File existence, containment and static SVG checks are additional build checks.

## Optional website metadata

`website` may contain `tagline`, six-digit hex colors `accent`, `accent_dark` (dark-theme text), `accent_light` (light-theme text), and `logo`, `hero`, `cover`, `curriculum` paths relative to the package under `assets/`. Supported art is local SVG, PNG, JPEG or WebP; use PNG or JPEG for social previews and keep all publishable art under `assets/`. List additional Markdown illustrations under `website.assets`; only explicitly declared art is published by the build. `README.md` supplies the package landing content. Directory names beginning with `_` are scaffolds excluded from discovery. Only add public packages and reviewed assets under the catalog directory; do not put private material there. The static website is optional and is never needed to initialize or resume an academy.
