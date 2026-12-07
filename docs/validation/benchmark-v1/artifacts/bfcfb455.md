# Provisional academy design: pages, transactions and recovery

**Role:** Primary Mentor. **Checkpoint:** design draft, not accepted; no initialization approved. You report SQL and Python experience but no storage-internals implementation. Your synthetic reply recognizes that an index can narrow page visits and identifies page splits and recovery as gaps. That is a useful starting signal, not a practical pass. Our target is deep systems understanding through a disposable SQLite database and a small page/index model, with careful limits on durability claims.

## Source and access record

I read the requested local framework, templates and generic-agent integration. The proposed configuration declares schema **0.1** and framework **0.1**, consistent with the local framework's 0.1 contract. The supplied checkout has no valid Git HEAD and its files show as untracked. Its actual source revision therefore cannot be confirmed; it is an unidentified local snapshot, not a verified published commit. No separate learner checkout was identified or opened.

The offline SQLite `src/btree.c` snapshot matches SHA-256 `76b6da9171883bf875c56db93cf373d14611dcb4b36c092f14f994c375a3164f`. Its page-allocation comments and commit phase-one/two comments distinguish B-tree space handling from pager work, and describe a rollback journal remaining after phase one and deletion at completion in the described mode. This is scoped implementation evidence, not a universal durability guarantee for every journal mode, filesystem, hardware or crash. The supplied local SQLite version record and Python `sqlite3` documentation show reference tools, not what is actually installed on your laptop. Additional checked material is needed for page-split invariants, isolation, WAL and recovery before these requirements can pass source verification. No lab, download or network action was performed.

## Scenario and design choice

A tiny synthetic key/value dataset will let you inspect observable SQLite behavior while designing a separate simplified page/index model. Choose this evolving investigation over a purely theoretical proof series: it connects a durable artifact to concrete hypotheses. The alternative, only drawing pages and transactions, is safer as an initial fallback but cannot establish SQLite runtime behavior. The model is explicitly not SQLite's file format or a production database.

Default to English, short cycles of prediction, observation and explanation, and four flexible hours a week. You write the code and tests; I provide progressive hints and unrelated examples. Use tiny generated records rather than real data. The goal includes understanding where the experiment cannot establish a claim, not proving actual hardware power-loss durability.

## Capability graph and route

Hard arrows express readiness, with supporting activities parallel where noted.

- **D0 safe files and environment:** identify the disposable directory, preserve other files, check tool availability and versions, and explain cleanup. Entry diagnostic or bridge before practical work.
- **D1 SQL/Python testing:** independently create and query a tiny synthetic dataset, reason about ordering and record expected versus observed results. Existing experience informs placement but is not an exemption; D0 is needed to run it safely.
- **D2 page and B-tree model:** given D1's ordering and data representation, model fixed-capacity pages and search boundaries, trace insertion and a split, and check that all keys remain reachable and ordered. First practice a sorted-list insertion if needed. Do not equate this teaching model with SQLite internals.
- **D3 SQLite observations:** after D0/D1 and basic D2 concepts, compare selected queries and query-plan evidence on tiny datasets, recording version and conditions. A query plan supports a plan claim; it does not by itself reveal actual page visits or prove performance.
- **D4 transaction behavior:** after D1, distinguish a transaction's atomic visibility and commit/rollback behavior using separately controlled connections where feasible. D2 can be learned in parallel. Do not infer persistence across machine failure from one successful commit.
- **D5 journal and recovery:** after D3/D4, distinguish logging, commit and restart recovery in a specified SQLite version and journal mode. Inspect supported authoritative references first; controlled interruption and restart, if safe and separately authorized, provide only the observed process-failure evidence.
- **D6 integration:** after D2–D5, defend search invariants, a transaction timeline and recovery evidence under a changed case; distinguish model assumptions from actual SQLite and storage guarantees.

This graph is acyclic. The capstone is a versioned investigation report with a page split trace, a query-plan comparison, a transaction timeline, a bounded restart scenario and an explicit matrix of claims versus evidence and limitations. Continuation may compare other storage engines after the core is demonstrated; no server or cloud is assumed.

## Assessment and exact first action

Start without creating a database: **A leaf model can hold three ordered keys and currently holds `[10, 20, 30]`; insert `25`. Sketch two ordered pages and a separator rule of your choosing. How would a search for each of the four keys reach the right page, and what extra rule must be specified for equality with the separator?** This is a diagnostic, not a demand to know SQLite's actual split algorithm. If needed, first teach sorted insertion and search routing with different keys, then retry a changed case.

Next ask for separately approved local, read-only tool/version and working-directory checks. If available, teach safe creation of a disposable synthetic database before any practical task. A first-mission preview is to compare predictions about ordered keys with a small page model; eligibility requires a safe workspace and basic Python/test readiness or a bridge. For each capability collect learner-written work, predicted and actual results, a changed-case explanation, and an assessor decision. A split must preserve reachability and separator invariants; recovery evidence must name interruption point and journal mode. A wrong or incomplete explanation leads to a focused bridge and another attempt, not a fabricated pass.

## Environment and checkpoint

The offline x86 Linux machine, 2 GB RAM, 5 GB storage, SQLite and Python are learner-reported rather than observed. A tiny local standard-library/SQLite experiment is the primary option; a paper model is the no-execution fallback. It supports conceptual reasoning but not observed transaction, recovery or file behavior. No service, Docker, administrator rights or downloads are planned. Use only a newly identified disposable location with bounded file sizes, no production database, and a learner-approved preservation and cleanup plan; never simulate power loss on the host.

Stages 01–02 are drafted; 03–10 remain provisional pending provenance, reference verification and practical evidence. Independent rubric critique and remediation are pending, so final acceptance is blocked, as are initialization and mission preparation. Next, answer the diagnostic and review the draft; obtain the missing offline references and reconcile the source snapshot. Acceptance is distinct from later write approval. If you open a learner checkout in your tool, ask it to read the framework first, inspect the working tree read-only, explain commands before approval, and present record changes for review. No learner record or exercise was written.
