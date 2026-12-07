# Axiomvera Packages

An academy package is a reusable, versioned set of learning goals, prerequisites, project context, and teaching guidance. It contains no runnable install hooks and no learner state. Browse the [catalog](INDEX.md), read the [specification](PACKAGE_SPEC.md), or [author a package](AUTHORING.md).

## Initialize from a package

Use the [bootstrap prompt](../prompts/BOOTSTRAP.md). For example: “Initialize my academy using the Aether package.”

1. Resolve the name to a unique catalog entry or learner-approved local checkout. Inspect the manifest as data. Confirm required fields, supported schema and framework versions, and all entrypoints before reading them. Reject unsafe paths, unsupported requirements, ambiguous versions or missing files; report blockers, do not silently substitute another package or custom mode.
2. Record package identity and source commit when known. If the package is uncommitted, identify the snapshot used; don't present `HEAD` alone as the source for changed or untracked content. Read curriculum, prerequisites, scenario, and package guidance. Framework rules win when package text conflicts.
3. Run onboarding and record actual diagnostic outcomes and unknowns. Adapt pace, language, labs and curriculum; retain essential objectives and capability prerequisites. Exempt existing skills only with evidence for those capabilities. Offer a check or bridging work if evidence is missing. Identify any learner-approved goal outside package scope as a personal addition.
4. Create separate learner records under `academy/`, and leave `packages/` untouched. Select or adapt one seed mission or write a new prerequisite mission; reference the source and justify the choice. Record [provenance](../templates/PACKAGE_PROVENANCE.md) in `academy/PACKAGE_PROVENANCE.md` and link it from the learner curriculum. Resume from learner state, not the package defaults.

## Upgrade a package

Upgrades are opt-in. Retrieve or open a candidate version separately with permission; validate compatibility, compare provenance and files, and summarize changed objectives, prerequisites, milestones, references, and active mission impact. Write a proposed ADR with mapping, reassessment or bridge needs, and rollback plan. Learner may decline or defer. After approval, update provenance and only the affected future curriculum or new brief revision; retain past assessments, decisions, work and evidence at their original versions. Keep current mission pinned unless explicitly migrated; if criteria materially change, reassess against the new revision. Record the decision and next action in handoff. No automatic fetch, overwrite, or upgrade.
