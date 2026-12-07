# Aether Engineering Academy

![Aether’s planned journey: a Go terminal feeds a parcel service, with storage, dispatch workers and a separate recovery region](assets/banner.svg)

**From first principles to distributed systems.**  
An official Axiomvera package · **v0.1.0** · **Experimental**

The package supplies a starting curriculum, not an AI service or a promise of mastery. Your chosen agent assesses prerequisites and adapts the design; better learning outcomes have not been established.

[Open the Aether Builder](https://zenmaxe.github.io/axiomvera/create-academy/?package=aether) · [Start without the Builder](#getting-started) · [Explore the 12 course units](#curriculum) · [See the six milestones](#learning-journey) · [See the product walkthrough](../../docs/demo/walkthrough.mp4)

## Why Aether?

You can learn Go syntax without learning how a service behaves under load, or follow a Kubernetes tutorial without knowing what your service needs from an orchestrator. Aether keeps you on **one project** long enough to make those decisions yourself. Build a small Go program, then grow it into a distributed system whose behavior you can explain, measure, defend and operate in a bounded lab.

## Who it’s for

Software and backend engineers who want deeper systems judgment. If you already design service APIs, demonstrate that experience and focus on Go and infrastructure. If you’re newer, start with a small validation exercise and build confidence before writing a CLI. [Entry checks and bridges](PREREQUISITES.md) cover local tooling, programming and test reasoning. You need a Go environment for practical Go work; later labs use disposable local infrastructure or explicit simulations.

## What you’ll build

Start with a quote small enough to test on your laptop. Each new boundary gives you a question to answer: what should survive a restart, which work can move off the request path, and how much can you recover when a region is unreachable? The sequence shows **planned targets**, not completed deployments.

![Three planned architecture snapshots: local quote, persistent HTTP service, then event-driven dispatch and regional simulation](assets/project-evolution.svg)

1. **Local quote:** test the input and pricing contract in a Go CLI.
2. **Durable service:** add HTTP and SQL, then check what survives a restart.
3. **Distributed dispatch:** replay durable events and explain recovery limits in a regional simulation.

[Project narrative and constraints](PROJECT_SCENARIO.md)

## What you’ll learn

![Six Aether study areas illustrated with terminal, layers, parcel, network, pulse and shield icons](assets/features/domains.svg)

- **Go and runtime:** types, errors, concurrency, memory behavior and profiling.
- **Linux and networking:** processes, isolation, I/O, sockets, HTTP and TLS.
- **APIs and databases:** domain modeling, service boundaries, indexes, transactions and recovery.
- **Distributed systems:** replication, consistency, messaging, replay and failure handling.
- **Platforms and performance:** containers, Kubernetes, observability, load and SRE.
- **Security:** threat models, permissions and verified defensive controls.

Technology used or referenced: **Go** · **Linux** · **PostgreSQL** · **Kafka** · **Kubernetes** · **OpenTelemetry**. Tool selection and depth vary by facility and mission; paid cloud is not required.

## Curriculum

![Aether course map showing G01 through G12](assets/curriculum.svg)

| Unit | Capability to develop |
| --- | --- |
| [G01 · Go foundations](CURRICULUM.md#g01--go-foundations) | Write and test a small CLI with clear data and error contracts. |
| [G02 · Go runtime](CURRICULUM.md#g02--go-runtime) | Profile worker behavior and explain concurrency trade-offs. |
| [G03 · Linux and OS](CURRICULUM.md#g03--linux-and-os) | Inspect process behavior and explain isolation and resource use. |
| [G04 · Networking](CURRICULUM.md#g04--networking) | Trace a request and reason about latency and failure. |
| [G05 · Database internals](CURRICULUM.md#g05--database-internals) | Explain query plans, isolation and recovery from evidence. |
| [G06 · Backend architecture](CURRICULUM.md#g06--backend-architecture) | Defend domain, API and persistence boundaries. |
| [G07 · Distributed systems](CURRICULUM.md#g07--distributed-systems) | Compare consistency and availability choices under bounded failures. |
| [G08 · Messaging and events](CURRICULUM.md#g08--messaging-and-events) | Demonstrate replay behavior and justify delivery guarantees. |
| [G09 · Containers and Kubernetes](CURRICULUM.md#g09--containers-and-kubernetes) | Show a local rollout and recovery with observable health signals. |
| [G10 · Performance and SRE](CURRICULUM.md#g10--performance-and-sre) | Establish a baseline, instrument the service and explain a failure. |
| [G11 · Security engineering](CURRICULUM.md#g11--security-engineering) | Model threats and verify defensive controls in an isolated lab. |
| [G12 · Multi-region systems](CURRICULUM.md#g12--multi-region-systems) | Evaluate failover, recovery time and data-loss bounds in simulation. |

## Learning journey

![Six planned milestones from tested CLI through regional recovery simulation](assets/learning-journey.svg)

1. **Tested CLI:** validate and test a local domain model.
2. **HTTP and SQL:** make that model accessible and durable.
3. **Scalable service:** measure constraints before changing architecture.
4. **Event-driven workflows:** add async dispatch when decoupling pays for itself.
5. **Kubernetes operations laboratory:** practice observable deployment, rollback and bounded failure.
6. **Simulated multi-region recovery:** test what happens when parts of the system cannot communicate and explain the recovery limits.

[Milestone evidence](CURRICULUM.md#milestones) · [Recommended references](REFERENCES.md)

## Inside the laboratory

| Planned investigation | What to bring to review |
| --- | --- |
| Predict malformed quote inputs, then [check the CLI](missions/QUOTE.md) | Normal and boundary cases, reproducible output, explanation of any mismatch. |
| Compare query plans for a synthetic dispatch workload | Baseline, comparable query metrics and explanation of planner behavior. |
| [Replay events after a local worker restart](experiments/REPLAY.md) | Duplicate-effect counts, controlled conditions and limits of the simulation. |
| Measure rollout recovery under bounded local load | Timestamps, health signals, rollback evidence and an explanation of what did not get measured. |

## Learning methodology

Your mentor adapts the next mission after assessing prerequisites, reviewing your reasoning and examining your evidence. You implement the exercises. The lab assistant can review code read-only and run permitted checks, but does not fix it. A mission passes only when acceptance criteria, practical evidence, your independent explanation and a mentor assessment agree. Demonstrated knowledge may shorten a path; an unassessed prerequisite does not disappear. See [mentor guidance](MENTOR_GUIDELINES.md) and [assessment rules](../../framework/ASSESSMENT_PROTOCOL.md).

## Expected outcomes

Aim to write and test a Go service, defend its service and data boundaries, interpret runtime and operational signals, and reason about failure, consistency and recovery with measured evidence. A portfolio can show your decisions, experiments and limits; finishing the package does not guarantee mastery or production readiness.

## Getting started

**Fastest:** answer the questions in the [Aether Builder](https://zenmaxe.github.io/axiomvera/create-academy/?package=aether), then choose **Copy all-in-one prompt** and paste it into an agent that can run commands, such as Claude Code or Codex. It makes your private copy and starts Aether from your answers, asking before each step that creates or writes files.

**Manual:** make a private copy of the [Axiomvera template](https://github.com/ZenMaxe/axiomvera), open it in your AI tool, and paste:

```text
Initialize my academy using the Aether package. Assess what I already know,
ask about my language and lab constraints, and propose one first mission.
Do not implement it for me or write records before separate approval.
```

Review your proposed curriculum, check what the mentor could actually assess, and start only when `academy/NEXT_MISSION.md` in your private copy contains a ready action. Use the [resume prompt](../../prompts/RESUME_SESSION.md) for your next session. [Package initialization details](../README.md#initialize-from-a-package).

## Basis and scope

Domain coverage and milestone shape are based on the [Aether reference repository](https://github.com/ZenMaxe/aether-academy) inspected at `e02f71a8e2018fb3f8d4747d2c2528614cae200f`. This package is newly written. It imports no source Git history, solutions, learner records or reference wording. The dependency map and bridge are packaging decisions, not claims about the source learner’s progression. See the [repository license](../../LICENSE).
