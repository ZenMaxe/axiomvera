# Axiomvera

Axiomvera is an open-source framework for personal AI-assisted academies.

![Axiomvera monogram on a navy engineering grid](assets/branding/banner.svg)

**Bring your own AI. Own your learning.** Pick something worth building, bring your own AI mentor, and keep a learning record that survives a new session. Your mentor helps plan the route and review evidence; you write the code and explain what happened.

[Visit the site](https://zenmaxe.github.io/axiomvera/) · [Open the Academy Builder](https://zenmaxe.github.io/axiomvera/create-academy/) · [Explore Aether](https://zenmaxe.github.io/axiomvera/packages/aether/)

## Quick start

**Fastest: one prompt.** Answer the questions in the [Academy Builder](https://zenmaxe.github.io/axiomvera/create-academy/), then choose **Copy all-in-one prompt** and paste it into an agent that can run commands, such as Claude Code or Codex. The agent makes your private copy, then starts your academy from your answers. It shows each command and waits for your approval before anything that creates or writes files.

**Or set it up yourself:**

1. On GitHub, choose **Use this template → Create a new repository**. Set it to **Private**. For local-only use, download the source from the [alpha release](https://github.com/ZenMaxe/axiomvera/releases/tag/v0.1.0-alpha) and start a fresh Git repository.
2. Open your copy with your AI tool. Use the [Builder](https://zenmaxe.github.io/axiomvera/create-academy/) to prepare instructions, or paste the [plain bootstrap prompt](prompts/BOOTSTRAP.md). Choose **Aether** for a guided engineering project or **Custom** for your own goal. The optional JSON stores answers; neither export initializes an academy.
3. Review the proposed design. Approve file writes separately, then follow [your next mission](academy/NEXT_MISSION.md) when it contains a ready action. Use the [resume prompt](prompts/RESUME_SESSION.md) to return in a fresh session. If your agent can’t access files, use the [chat-only setup](integrations/GENERIC_AI_AGENT.md).

[![Academy Builder review, showing private-copy instructions and separate prompt and JSON actions](docs/demo/review.webp)](docs/demo/README.md)

[Watch the 17-second Builder demo](docs/demo/onboarding.mp4) · [Watch the product walkthrough](docs/demo/walkthrough.mp4)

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

## What the benchmark showed

Two independent reviewers scored 16 designs across eight matched profiles. Axiomvera compared with a strong standalone prompt:

| Design criterion | Standalone | Axiomvera |
| --- | ---: | ---: |
| Explicit prerequisites | 4/8 | 8/8 |
| Complete mentor recovery plan | 0/8 | 4/8 |
| Feasible first action | 8/8 | 8/8 |
| All benchmark criteria demonstrated | 0/8 | 4/8 |

All nine gains were **Unverified → Pass**. Curriculum depth and advanced progression tied, and Axiomvera prompts were about **68% longer** before framework reads. [Read the methodology and limitations](docs/validation/benchmark-v1/RESULTS.md).

## Limits and contributing

Axiomvera is an experimental alpha, not proof of better learning outcomes. Your AI agent performs the reasoning; verify its claims and file changes yourself. The website is optional, and the framework needs no account, cloud service, or mandatory runtime. Keep learner records private and follow the [safety guide](framework/SAFETY.md).

Try a learning path, report a confusing handoff, or propose a package. Start with the [feedback guide](docs/ALPHA-FEEDBACK.md), [contribution guide](CONTRIBUTING.md), or [security policy](SECURITY.md). Licensed under [Apache-2.0](LICENSE).
