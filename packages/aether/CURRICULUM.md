# Aether curriculum

Teach capabilities when the project needs them. Units overlap and can spiral back at greater depth. Dependencies below express capabilities, not a rigid lecture order; if a mentor draws from a later unit early, inspect its needed prerequisites first. Core objectives and deliverables are the outcome column and milestone tests. Tool names are reference examples unless required by a specific objective; preserve hands-on Go and the underlying system concepts.

## Course catalog

| Unit | Prerequisite capabilities | Essential outcomes | Expected deliverable / evidence |
| --- | --- | --- | --- |
| G01 Go foundations | [Entry](PREREQUISITES.md) | Reason about packages/modules, functions, types, control flow, structs, slices/maps, pointers, interfaces, errors, tests and persistence | CLI that validates input, tests quote rules and can persist records later |
| G02 Go runtime | G01 | Compare concurrency and parallelism; explain goroutines, channels, sync, context, scheduling, GC and escape behavior | Measure worker behavior; investigate local race or leak, profile and compare two approaches |
| G03 Linux and OS | Entry | Explain processes, threads, syscalls, signals, permissions, virtual memory, descriptors, filesystems, page cache, I/O, namespaces and cgroups | Inspect a local process and bound resource use in an isolated Linux environment |
| G04 Networking | G03 process and I/O basics | Explain IP, TCP/UDP, DNS, sockets, routing, NAT, TLS, HTTP versions, connection pools and proxies | Trace local requests; explain latency and connection failure observations |
| G05 Database internals | G01 data/tests; G03 storage concepts | Model schema and SQL; reason about plans/indexes, MVCC, isolation and locks, WAL, replication, backup and point-in-time recovery | Compare query plans, explain a transaction conflict and demonstrate a restore with synthetic data |
| G06 Backend and architecture | G01, G04 HTTP, G05 schema/transactions | Design validated API contracts, auth, pagination, REST and gRPC boundaries; apply domain-driven design and modular architecture where useful | Tested modular dispatch service with ADRs for domain and persistence choices |
| G07 Distributed systems | G02, G04, G05, G06 | Reason about capacity, caches, partitioning and replication, CAP/PACELC, quorum, consensus, leases/fencing, reconciliation, backpressure, retries and load shedding | Reproduce an isolated failure; defend a consistency and availability trade-off with measured evidence |
| G08 Messaging and event-driven architecture | G05 transactions, G06, G07 failure basics | Compare sync/async; reason about Kafka or comparable brokers, ordering, offsets, rebalances, ISR, lag, outbox/inbox, CDC, sagas and schema evolution | Replay synthetic events; demonstrate crash/retry behavior and document delivery guarantees |
| G09 Containers and Kubernetes | G03 isolation, G04, G06 | Explain OCI and container runtime, networking, pods/controllers/services, probes, resource limits, HPA, Helm, GitOps and rollouts | Disposable local rollout and recovery with observable health and rollback |
| G10 Observability, performance and SRE | G04, G06, G09 deployment basics | Measure load and latency, correlate logs/metrics/traces, explain SLI/SLO and error budgets, alert design and incident response | Reproducible performance baseline, instrumentation and incident report |
| G11 Security engineering | G04 TLS, G06 boundaries, G09 identity/runtime basics | Threat model; reason about authentication/authorization, TLS/mTLS, secrets, RBAC, network policy and supply chain controls | Defensive controls inventory and evidence of expected denials and restricted permissions in a disposable local environment |
| G12 Multi-region systems | G07–G11 | Evaluate multi-AZ/region routing, active-passive and active-active, conflicts, regional messaging, RPO/RTO, failover and failback | Simulated regional disruption and recovery report with measured bounds and simulation limits |

## Milestones

| Gate | Exit evidence |
| --- | --- |
| 1 — CLI | Quote and manage local records with validated inputs and reproducible tests; explain model choices. |
| 2 — HTTP and relational storage | Run a modular API backed by a relational database (reference: PostgreSQL); demonstrate transaction and restore behavior. |
| 3 — Scalable service | State load assumptions, measure bottlenecks, compare improvements and explain consistency choices. |
| 4 — Event-driven workflow | Demonstrate a durable dispatch event path and what replay, reordering and failure do to it. |
| 5 — Kubernetes operations lab | Show rollout, rollback, instrumentation, bounded load and defensive control evidence in a local lab. |
| 6 — Multi-region simulation | Explain recovery and data loss bounds from a reproducible failover/failback drill; do not claim geographic deployment. |

Start basic testing, instrumentation and safety early; deeper operations come when behavior warrants them. [References](REFERENCES.md) and [mentor guidance](MENTOR_GUIDELINES.md) support all units. No additional proposed curriculum topics are required in v0.1.

## Course practice notes

### G01 — Go foundations

Start with [the local quote](missions/QUOTE.md) or [a prerequisite bridge](missions/BRIDGE.md). Ask what the representation permits, which inputs must be rejected, and what state persists after exit.

### G02 — Go runtime

Use a bounded dispatch worker experiment. Separate throughput, latency, memory and goroutine counts; compare waiting on I/O with doing CPU work before tuning scheduling or parallelism.

### G03 — Linux and OS

Observe a worker's process lifecycle and open files in an isolated lab. Compare what the process reports against evidence from the operating system and explain resource limits.

### G04 — Networking

Trace a local quote request from name resolution through response. Change one connection condition at a time; explain which observations identify the affected layer.

### G05 — Database internals

Choose a representative parcel lookup, capture its query plan with two data sizes, and explain when an index helps. Separately reason about concurrent updates and measure local restore behavior.

### G06 — Backend architecture

Define a parcel status invariant and decide which boundary enforces it. Compare client-visible behavior for invalid and valid transitions, then document design trade-offs in an ADR.

### G07 — Distributed systems

Choose a service guarantee and identify what it costs under an isolated local dependency failure. Compare alternatives with a controlled workload and state what the experiment cannot establish.

### G08 — Messaging and events

Try [the worker replay experiment](experiments/REPLAY.md). Explain how ordering, retry and deduplication choices change what observers see when the worker restarts.

### G09 — Containers and Kubernetes

Deploy the learner's service to a disposable local environment only after defining expected health behavior. Record rollout and rollback evidence; distinguish readiness from liveness.

### G10 — Performance and SRE

Choose an SLI linked to a user-facing operation. Compare observed latency or availability under a bounded workload and determine which signal helps explain a degradation.

### G11 — Security engineering

Create a defensive threat model and check whether local roles can only do what they need. Record expected permissions and observed control behavior without targeting outside systems.

### G12 — Multi-region systems

Set recovery objectives before a local regional disruption drill. Measure recovery time and observable data gaps, then explain which parts of real-world replication the simulation cannot capture.
