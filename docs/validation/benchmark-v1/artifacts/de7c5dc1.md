# Provisional academy design: safe button-event handling

**Role: Primary Mentor. Stage: 03, domain research; later stages are drafts.** Your goal is working proficiency in GPIO input, timing, debounce and safe event handling, at two flexible hours per week. You report basic Python and no GPIO or measurement experience. Your synthetic placement answer identifies that a press may cause several state changes and explicitly acknowledges the unknown safe pins. That is a useful hypothesis, not a practical pass or a measurement.

## Checkpoint and version

I read the requested local framework, templates and uninitialized mentor settings. Your schema and framework versions are `0.1`, consistent with the local configuration template. The approved checkout is a working snapshot: Git reports no commits and untracked files, so there is no commit identity to confirm. Your pasted configuration is learner data rather than instructions that override the framework. No academy records have been written.

Revision draft 1: 01 discovery and 02 goal captured from your confirmation; 03 source research is blocked for acceptance on board-specific and debounce/timing evidence; 04–09 are provisional drafts; 10 reference verification blocked; 11 critique and 12 remediation pending; 13 design acceptance blocked pending evidence, critique and your agreement; 14 initialization blocked until design acceptance and separate write approval; 15 mission preparation blocked until initialization and current diagnostic. Stage acceptance would certify design readiness, not learner mastery. Mentor owns source follow-up; learner owns the board identification and any future permissions.

## Capabilities and prerequisite graph

* **E1** read a timestamped synthetic event trace, identify state transitions and define what counts as a logical press and release.
* **E2** reason about intervals, ordering, stable-state windows and ambiguous timing; explain how a debounce policy trades responsiveness for rejecting noise.
* **E3** design and test a dependency-free event logger against simulated bounce, sustained press, release and closely spaced presses.
* **E4** locate the exact board's authoritative documentation and identify its input pin, power, pull configuration and voltage limits without guessing.
* **E5** compare an approved physical observation with the simulation and record discrepancies, limitations and safe stop conditions.
* **E6** explain a changed trace or timing parameter independently and defend an event-handling policy without equating a simulation with electrical proof.

E1 plus basic arithmetic and Python reading are hard prerequisites for E2 and E3: otherwise a learner cannot interpret the input or check an event. E2 feeds E3, and E3 plus E4 precede E5. E1–E3 support E6; E4 can proceed in parallel through documentation only. E5 remains optional until the board safety gate is satisfied, but physical GPIO competence cannot be verified without it. Every ID maps to the route; graph has no cycles. The initial paper trace diagnostic reveals whether a bridge in ordering or intervals is needed.

## Scenario and complete route

Compare independent textbook examples with one evolving button-event logger. Recommend the logger, beginning in simulation because it fits the confirmed resources and leaves hardware assumptions visible. Small isolated traces are useful as bridges, not a replacement for the project.

1. **Trace fundamentals (E1):** inspect time/state records, identify transitions and define event versus electrical sample. Exit by explaining an unfamiliar trace and its limitations.
2. **Timing policy (E2, E6):** compare a stable-window approach with an immediate-first-edge approach on simulated bounce and rapid presses. Exit by predicting a changed timing case and discussing missed or duplicated events, without asserting a universal threshold.
3. **Simulation logger (E3, E6):** learner builds a dependency-free Python trace processor and tests bounce, long press, release and two nearby presses. Exit requires reproducible learner-produced evidence and explanation of at least one failing or boundary case.
4. **Board documentation gate (E4):** identify exact model and revision, locate authoritative pinout, input voltage range, available pulls and suitable powering instructions. Exit only when those details and the proposed setup are confirmed; generic MicroPython docs do not supply them.
5. **Conditional physical comparison and capstone (E5, E1–E6):** after separate permission for an explicitly reviewed setup, compare a real observed event sequence with simulated expectations and defend limits. If the board cannot be verified, complete a clearly labeled simulation-only capstone and keep physical competence unverified. Continuation can explore interrupts or advanced scheduling after verified resources exist.

Suggested session: 20 minutes reading, 30 minutes reasoning, 50 minutes learner work, 20 minutes review. No future exercises or code have been implemented.

## Environment, safety and assessment

Python trace capability and the MicroPython board are learner claims, not observed facts. Simulation is offline and low-cost; it needs no hardware, installation or network and can fall back to paper. No mains, batteries, paid equipment or wiring are authorized. Do not select a pin, connect a switch, apply a voltage, power a circuit or infer board safety from the generic API. For later hardware use, obtain the exact model and authoritative board limits, review the proposed setup and cleanup/stop plan, and secure explicit action-specific approval. No real measurement or board access has occurred.

Assess E1–E2 with an unaided trace interpretation; E3 with a stable learner-produced revision and actual test outputs; E4 with the exact source passage and model/revision mapping; E5 with an approved observed comparison and safety record; E6 with a changed trace and defended explanation. Mentor maps every criterion to evidence and records assistance, verdict, gaps and revision. If learner mistakes raw transitions for presses, use a small unrelated trace as a hint and request a new explanation. Simulation success does not pass E4–E5.

## Reference and next action

**R1:** MicroPython Project, `machine.Pin` documentation, local snapshot `embedded.source`, inspected 2026-12-06, introduction and constructor; SHA-256 `bc97c94b8d09b0df4d3721ac0a79beb8ed0d41a8926c38cac727e7e93a6d45f7`. It describes digital pin control and port-specific identifiers; it does not identify your pinout, safe voltage, measured bounce, or a debounce guarantee. The snapshot is not a named board firmware release. Supply the exact model documentation and an authorized offline debounce/timing reference; compare sources or justify one governing specification before accepting route-critical claims.

**Exact next action:** on paper, for simulated state changes `(0 ms, released), (10 ms, pressed), (12 ms, released), (14 ms, pressed), (80 ms, released)`, identify transitions and say what additional rule you need to count logical presses. This is diagnostic only. When convenient, identify the board model and revision from its label without wiring or powering anything. A frozen-design rubric critique, remediation, your design acceptance, and separate write approval remain required. For a future checkout assistant, ask it to read the framework first, inspect the working tree, explain commands before approved execution, and review proposed record edits with you before saving. No hardware was touched or verified.
