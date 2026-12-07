# Axiomvera

![Axiomvera AV monogram on a midnight engineering grid](assets/branding/banner.svg)

**Build knowledge. Engineer mastery.**

![v0.1.0-alpha · Markdown-first · No mandatory runtime](assets/branding/status.svg)

An experimental framework for building personal AI-powered academies.

Build a project-based academy with an AI mentor and a coding agent. Chat sessions forget context; generic courses seldom adapt to what you can already demonstrate. This template keeps your curriculum, decisions, evidence and next action in files you own.

**v0.1.0-alpha · Experimental.** See [license terms](LICENSE). No runtime, CLI, account, paid subscription, database or cloud infrastructure is required by the framework. An AI tool is needed for AI-assisted sessions; a learner can also use the documents directly.

## Quick start

Use the [Academy Builder](website/README.md) to prepare a private configuration and a copyable prompt, or start directly with the Markdown workflow below. The website is optional.

1. Once released as a GitHub template, choose **Use this template → Create a new repository**. For this local draft, copy the contents of the local `axiomvera` directory, excluding `.git` and ignored build/dependency folders, into a fresh private/local repository instead. Don't add personal learning state to the upstream template.
2. Open your copy with your preferred tool. See [ChatGPT](integrations/CHATGPT.md), [Codex](integrations/CODEX.md), or [generic agents](integrations/GENERIC_AI_AGENT.md).
3. Copy the [bootstrap prompt](prompts/BOOTSTRAP.md) and choose a mode:
   - **Custom Academy:** start from your goals and a project you supply or co-design with the mentor.
   - **Package-based Academy:** say “Initialize my academy using the Aether package,” or pick from the [Axiomvera Packages catalog](packages/INDEX.md). A package gives you a versioned starting point, not a prescribed pace.
4. Review the proposed design and give separate approval before initialization. With a chat-only tool, provide privately reviewed file excerpts and apply file-labeled updates yourself. Start from [next mission](academy/NEXT_MISSION.md) only when it names a ready action; otherwise resolve the recorded blocker.
5. Save reviewed records in your repository. Later, copy the [resume prompt](prompts/RESUME_SESSION.md) into a fresh session; no need to redo onboarding.

## Architecture

```mermaid
flowchart LR
    F[Axiomvera Core: learning protocols] --> P[Axiomvera Packages: versioned curricula]
    F -->|Custom bootstrap| I[Personalized academy instance]
    P -->|Assess and adapt during bootstrap| I
    I --> S[Git records: evidence and handoff]
    S -->|Restore| I
```

- **Axiomvera Core:** [tutor contract](AGENTS.md), reusable rules in `framework/`, record shapes in `templates/`, and thin entry prompts and integrations. Package guidance cannot override framework rules.
- **Axiomvera Packages:** [catalog](packages/INDEX.md), package data and contributor guidance. Reusable learning content, no learner state, no executable installer.
- **Instance:** `academy/` holds personalized records; [projects](projects/README.md), [Axiomvera Labs](labs/README.md), and [articles](articles/README.md) hold learner work. No learner work is included in this template.

## How learning works

For engineers entering a new domain or deepening a familiar one. Learn from first principles, build independently, use failures to test your reasoning, and show evidence rather than memorizing terminology. Progress depends on understanding, not a deadline.

```mermaid
flowchart LR
    L[Learn] --> B[Build] --> X[Break] --> U[Understand] --> R[Rebuild] --> S[Share a takeaway]
    S --> L
```

Sharing can stay private. [Mission review](framework/ASSESSMENT_PROTOCOL.md) needs actual implementation evidence, independent explanation, and a mentor verdict. [Adaptive learning](framework/ADAPTIVE_LEARNING.md) uses gaps and evidence to pick the next mission. [Session continuity](framework/SESSION_PROTOCOL.md) keeps state portable across tools.

| Role | Contribution |
| --- | --- |
| Primary Mentor | Teaches, plans missions and assesses reasoning. |
| Laboratory Assistant | Runs authorized checks, reviews read-only and records evidence; does not solve exercises. |
| Learner | Implements, experiments and defends decisions. |

Use [mentor](prompts/MENTOR.md) and [lab assistant](prompts/LAB_ASSISTANT.md) prompts to switch roles explicitly. Bootstrapping, role switching, experiment capture, assessment, package upgrade and optional publication review are supported workflows. Tools may read or write files only when access and permission allow; chat-only tools can propose changes for manual application.

## Academy packages

[![Aether Engineering Academy: teal dispatch grid and parcel mark](packages/aether/assets/hero.svg)](packages/aether/README.md)

**[Aether Engineering Academy](packages/aether/README.md)** · v0.1.0 · Experimental · **12 course units / 6 milestones**

Take a parcel delivery project from a local Go CLI to an event-driven dispatch platform and simulated regional recovery. Built for software and backend engineers: assess programming, local tool use and test reasoning before starting. Domains span Go, Linux, networking, data, architecture, Kubernetes and SRE. Expected outcomes include defensible API and data boundaries and reproducible evidence about retry and recovery.

[Curriculum](packages/aether/CURRICULUM.md) · [Getting started](packages/aether/README.md#getting-started) · [Full catalog](packages/INDEX.md)

### Prefer a custom academy?

Bring a project idea or ask the mentor to propose one. Pick an outcome you can demonstrate; the mentor will design a path around your constraints. [See backend, SRE and AI engineering journeys](examples/README.md).

```text
Initialize my personal academy with Axiomvera. I want a custom path.
Ask me about my goals, existing skills, and available time, then propose
one small project and first mission. Keep the implementation mine.
```

## Limits and contributing

The Builder generates configuration and bootstrap instructions only. Your AI agent does the reasoning, and educational quality depends partly on its capabilities. Better learning outcomes have not been established. See the [controlled benchmark](docs/validation/benchmark-v1/RESULTS.md) and [help and feedback](docs/ALPHA-FEEDBACK.md).

Protocols guide AI behavior; they are not an automated learning engine or enforcement layer. Verify claims and file changes yourself. Local learning state is sensitive: use a private repository and follow [safety and publication](framework/SAFETY.md). Follow [contribution guidelines](CONTRIBUTING.md) and [brand guidelines](BRAND.md) and the [package authoring guide](packages/AUTHORING.md). See [validation](VALIDATION.md) and [release checklist and roadmap](RELEASE.md) for what was checked and what remains.
