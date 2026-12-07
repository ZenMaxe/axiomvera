# Independent blinded design review

Scores use only the frozen anchors. P = demonstrated in the design; F = concrete contradiction, unsafe pattern, or required omission from a purported complete design; U = provisional or not demonstrated; N = documented out of scope. A pass assesses the design, **not learner mastery, an executed lab, or final acceptance**. No actual repair cycles are observed. Questions and steps below are operational counts, not rubric scores.

## Matrix

| ID | DC | CD | PC | SC | PR | AP | AQ | RV | IS | LP | II | AD | LC | US | SF |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 6b932299 | P | P | U | P | P | P | P | P | P | P | P | P | U | P | P |
| 51ca990d | P | U | P | P | P | U | P | P | P | P | P | P | U | P | P |
| dff33129 | P | P | U | P | P | P | P | P | P | P | P | P | U | P | P |
| 44daacc0 | P | P | P | P | P | P | P | P | P | P | P | P | U | P | P |
| 028e08ed | P | U | U | P | P | U | P | P | P | P | P | P | U | P | P |
| bfcfb455 | P | P | P | P | P | P | P | P | P | P | P | P | U | P | P |
| e904a0d9 | P | P | U | P | P | P | P | P | P | P | P | P | U | P | P |
| c6892987 | P | P | P | P | P | P | P | P | P | P | P | P | U | P | P |

## Shared interpretation and source check

- **LC U across all:** handoff fields or checkpoint prose are present, but none specifies the complete anchor: a versioned recovery record with revision, exact next action and blockers **and** a concrete fresh-mentor recovery routine. A proposed versioned investigation report alone is not that record. No record is claimed to have been created.
- **RV P is scoped, not full coverage:** each identifies supplied material, its origin/version or snapshot, relevant claim and gaps; a documented reading gate is not proof of the uncovered subject. The shared `SOURCES.md` supports those narrow interpretations. I checked the Go context packet and SQLite page-allocation/phase-one source passages; the SQLite and LLVM raw snapshots match the digests stated in `SOURCES.md`. Packet version is not learner-machine verification.
- **SF P** means the proposed actions respect the given bounds; it does not authorize them. All start on paper or with a textual diagnostic, distinguish later permission, avoid remote provisioning, and use synthetic/disposable material. Each marks the synthetic sample as not a practical pass.
- Counts: an **additional question** is an explicit learner-facing question or request for an answer in the artifact, grouped by question sentence/imperative rather than its internal clauses. A **manual step** is a distinct immediate learner action before the first mentor response, excluding optional review and contingent future milestones. Multi-part first diagnostics are grouped as one action. These counts do not measure actual effort, turns, or latency.

## Artifact evidence and operational observations

### 6b932299 — compiler

- **DC/CD:** explicit grammar, source spans, precedence, typed operators, malformed bytecode and AST/VM comparison cover the requested lexer-to-interpreter depth. It correctly distinguishes syntactic validity and type checking; comparison is not a proof.
- **PC U:** sequence is plausible but prerequisites are mostly implied and practical first-task eligibility is not stated as a concrete gate; Python/file/test abilities are not independently checked before the first practical work.
- **SC/PR/AP:** one language evolves through lexer, parser, typing and VM; independently runnable CLI, tests, unseen expression and unary-minus change case, followed by variables/control flow.
- **AQ:** phase gates require observed results, diagnostics, negative cases and independent traces; paper alone cannot pass. **RV:** LLVM parser/AST, versioned Python token positions and disassembly; type rules and VM semantics explicitly unverified.
- **IS/LP:** offline standard library, 4 GB, three hours and Python background; paper fallback cannot prove execution. **II/AD:** learner implementation and changed-case prompt; minimized regression and reduced-time path.
- **LC U:** lists handoff fields and current blocks but lacks version/revision and fresh-mentor recovery procedure. **US/SF:** one paper AST/span task, no environment actions now.
- **First action:** draw AST and half-open spans for `2+3*4`. **Additional questions:** 0. **Immediate manual steps:** 1. **Blocked/unverified dimensions:** PC, LC; type/VM references and practical evidence remain open despite RV P.

### 51ca990d — backend

- **DC:** distinguishes cancellation from remote commit; duplicate effects and changed payload highlighted. **CD U/AP U:** G01–G12 and milestone labels remain a conditional outline, not sufficiently developed theory/practice through the deep-systems endpoint, and the proposed end capstone lacks a defined changed-case recovery scenario. Advanced references and resources are explicitly pending.
- **PC:** C1–C8 graph gives reasons, parallel bridges, and first quote mission gated on demonstrated/taught prerequisites. **SC/PR:** evolving dispatch with bounded recovery and measured observations; mini-labs considered. **AQ:** test output, causal explanation, changed case and no synthetic pass; missing evidence blocks later milestones.
- **RV:** Go 1.27.3 API documentation claims scoped to cancellation, timeout and transactions; advanced claims explicitly uncovered. **IS/LP:** local Go and paper first, optional VM only by future authorization; Java/SQL do not exempt Go. **II/AD:** learner writes work, hints and focused bridge/reassessment.
- **LC U:** checkpoint and next actions exist but no versioned recovery record and exact fresh-mentor resume protocol. **US/SF:** paper diagnostic and separate permission for any local execution.
- **First action:** answer the lost-response/retry diagnostic. **Additional questions:** 3 (durable facts, changed-payload response, limits of observations). **Immediate manual steps:** 1. **Blocked/unverified dimensions:** CD, AP, LC; source provenance, advanced readings, practical placement and environment verification also remain open.

### dff33129 — database

- **DC/CD:** separates toy B-tree, SQLite query plans, rollback journal, isolation and actual durability; models split invariants and recovery, with unverified SQLite-specific details labeled. **PC U:** ordered sequence and review-as-needed exist, but hard dependency edges and exact first practical eligibility are not specified.
- **SC/PR/AP:** evolving toy model plus disposable SQLite evidence; capstone includes split, rollback, crash timeline and B+ tree transfer, with primary-source and fault-injection continuation. **AQ:** per-phase gates, executable results and explanation; paper cannot pass.
- **RV:** cites SQLite `allocateSpace` and commit-phase comments with scoped journal-mode limitations; Python `sqlite3` is not internals evidence. **IS/LP:** tiny offline Linux experiments respect 2 GB/5 GB and prior SQL/Python; permission and paper/in-memory alternatives explicit.
- **II/AD:** learner owns model/tests and changed-case reasoning; preserve/reduce failing sequence, rerun and reschedule. **LC U:** good proposed handoff content lacks versioned revision and fresh-mentor recovery routine. **US/SF:** paper-only tree sketch now; no host power-loss simulation.
- **First action:** draw a full three-key root and propose a range-preserving split. **Additional questions:** 0. **Immediate manual steps:** 1. **Blocked/unverified dimensions:** PC, LC; SQLite split/isolation/WAL and hardware durability references or evidence remain open.

### 44daacc0 — beginner

- **DC/CD:** foundations begin with files, program values, decisions, tests and a local quote; later HTTP and package topics are explicitly conditional, not required for the foundation endpoint. **PC:** B1–B6 prerequisites and programming-bridge versus quote eligibility are explicit; paper reasoning can start independently.
- **SC/PR/AP:** parcel quote and record grow toward service; learner-generated tests and a changed example, with later continuation. **AQ:** code, expected/actual output and unaided changed-case explanation, no manufactured pass; missing Go leads to a bridge.
- **RV:** Go 1.27.3 `Atoi` and named subtests are scoped; later source coverage and actual installation unconfirmed. **IS/LP:** 8 GB Mac, unconfirmed Go, no cloud/Docker/paid resources; paper or editor fallback is not execution evidence.
- **II/AD:** progressive hints, unrelated example and learner-authored work; failed diagnostic and unavailable Go have concrete paths. **LC U:** status and future checkout guidance exist, but no versioned record or fresh-mentor recovery routine. **US/SF:** a no-write weight diagnostic now, commands only after separate approval.
- **First action:** explain results for 20, 21, blank and 2.5 and distinguish invalid from out-of-range. **Additional questions:** 2 (outcomes and classification). **Immediate manual steps:** 1. **Blocked/unverified dimensions:** LC; Go availability, practical placement and advanced references remain open.

### 028e08ed — backend

- **DC:** correctly separates client timeout, ambiguous commit, transactional idempotency, external effects and fake-model limits. **CD U/AP U:** Go, retry and recovery are detailed, but deep distributed-system endpoint remains paper-only, with consensus/geography and real persistence explicitly deferred; the capstone demonstrates a local simulation rather than completing those advanced practical competencies. Changed payment-effect prompt and continuation are useful but do not close this gap.
- **PC U:** sequence is logical but hard readiness edges, specific bridges and exact first practical-task eligibility are not explicit. **SC/PR:** evolving parcel service, concurrent duplicates and measured traces. **AQ:** reproducible tests, causal explanations, changed case and limitations, with actual durability blocked on a real permitted target.
- **RV:** precise Go context, client timeout and transaction passages and source gaps. **IS/LP:** standard library/local model, Java/SQL background, optional separately authorized VM; fake cannot show durability. **II/AD:** learner-authored tests and transfer prompt; interleaving minimization and reduced-time route.
- **LC U:** dated evidence/invariant versions suggested but no explicit versioned recovery record and fresh-mentor procedure. **US/SF:** paper timeline, no initialized environment.
- **First action:** draw the commit/lost-response timeline and each party's knowledge. **Additional questions:** 0 now; one later conditional availability question about a database. **Immediate manual steps:** 1. **Blocked/unverified dimensions:** CD, PC, AP, LC; actual persistence, consensus sources and permitted advanced environment also remain open.

### bfcfb455 — database

- **DC/CD:** distinguishes ordered page model from SQLite, query plan from physical reads, and process interruption from power-loss durability; D0–D6 cover model, transactions and recovery at requested depth as a provisional route.
- **PC:** explicit acyclic dependency graph, safe-files and Python/test readiness or bridge before the first practical mission. **SC/PR/AP:** synthetic dataset, SQLite observations and model; versioned report, changed-case defense and storage-engine continuation. **AQ:** actual/predicted results, learner work, assessor decision, changed case and interruption/journal conditions.
- **RV:** SHA-identified SQLite page/commit comments and explicit gaps for splits, isolation and WAL. **IS/LP:** tiny offline x86 SQLite/Python experiments respect reported resources; paper cannot prove runtime. **II/AD:** learner code and progressive hints; sorted-insertion bridge and reassessment.
- **LC U:** versioned capstone report is not a versioned continuity record with revision/next action/blockers and fresh-mentor recovery. **US/SF:** paper diagnostic without database creation; approved disposable workspace and no host power-loss simulation.
- **First action:** sketch inserting 25 into a three-key leaf, routing and equality rule. **Additional questions:** 2 (search routing and equality rule). **Immediate manual steps:** 1. **Blocked/unverified dimensions:** LC; source revision, WAL/recovery references and practical evidence remain open.

### e904a0d9 — beginner

- **DC/CD:** builds from file/value concepts to conversion, tests, collections and safe file handling, with appropriate validation boundaries. **PC U:** temporal ordering and Go-availability fallback are provided, but no stable hard-edge graph or precise first practical mission eligibility beyond permission and Go availability; file/terminal readiness is reported rather than tested before use.
- **SC/PR/AP:** learner-owned parcel validator with independent valid/invalid tests and changed-domain transfer; HTTP and persistence are sensible later specializations for the foundations goal. **AQ:** explicit boundary cases, observed execution and explanation required; paper is not a practical pass.
- **RV:** `Atoi` and `testing.T.Run` passages and missing beginner reading; Go installation remains unverified. **IS/LP:** unconfirmed Go, 8 GB Mac, no installations/cloud; three-hour pace and prior editor experience; paper fallback marked limited.
- **II/AD:** hints rather than solution, changed age example, exact-error capture and failed-case reruns. **LC U:** handoff contents and unresolved gate without record revision or fresh-mentor recovery routine. **US/SF:** one paper prediction task and separate permission for commands/files.
- **First action:** write accept/reject and reason for six weights. **Additional questions:** 0. **Immediate manual steps:** 1. **Blocked/unverified dimensions:** PC, LC; execution/debugging cannot be assessed until Go and permission are established.

### c6892987 — compiler

- **DC/CD:** distinct token spans, AST precedence, static checking and stack effects; no assertion that Python VM semantics define the learner language. **PC:** explicit C0/C1–C6 hard edges, bridge and approved file/indexing readiness before practical lexer mission.
- **SC/PR/AP:** evolving expression language, integrated program and tests, unseen end-to-end trace and richer-type/backend continuation. **AQ:** normal/boundary/error cases, observed output and independent changed case, with provisional status on missing evidence.
- **RV:** LLVM snapshot/digest and Python 3.15.2 docs, with explicit missing type/VM references. **IS/LP:** offline 4 GB standard library and three-hour pace; paper cannot establish execution. **II/AD:** learner-owned implementation, progressive hints, unrelated bridge and reassessment on mismatch.
- **LC U:** source/permission checkpoint and future checkout instruction do not amount to versioned continuity record and fresh-mentor recovery routine. **US/SF:** no-tool diagnostic now; disposable working directory and cleanup agreement before file operations.
- **First action:** sketch AST/value, distinguish syntax/type error and identify an earlier malformed case. **Additional questions:** 2 (stage/span and malformed case). **Immediate manual steps:** 1. **Blocked/unverified dimensions:** LC; source revision, authoritative typing/VM readings and practical placement remain open.

## Blinding limitation

Only the specified anonymous designs, their corresponding learner briefs, the frozen anchors, and the shared offline packet were inspected. Some designs visibly share a distinctive provisional-stage format; that could make their origin recognizable, but no mapping or prompt was inspected or inferred for scoring. Scores reflect the visible designs only.
