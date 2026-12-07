# Seed mission — Validate a parcel before quoting

**Unit:** G01 entry bridge. **Prerequisites:** access to an editor or paper; verify ability to save or share a small artifact. **Goal:** distinguish inputs, conditions and outcomes and design a boundary test before writing a CLI.

Create a learner-written validation function in a locally available language; if blocked, begin with a decision table and keep implementation pending. A parcel may be accepted only if its weight is a whole number from 1 to 20 inclusive. No pricing, command interface, storage or dependencies. Use local language documentation and [the framework methodology](../../../framework/LEARNING_METHODOLOGY.md) for prediction-first practice.

- B1: Predict and check weights 1 and 20 (accepted), 0 and 21 (rejected), and a fractional input (rejected).
- B2: Show which conditions drive each result and explain why a normal case alone is insufficient.
- B3: Submit function revision and reproducible outputs with at least one independently chosen boundary case. A table alone does not satisfy practical verification.

Review: What case distinguishes inclusive from exclusive bounds? How would your checks change if weight arrived as text? Experiment idea: compare a checklist containing only ordinary weights against one with boundaries; predict which implementation mistakes each could detect. Use [framework assessment](../../../framework/ASSESSMENT_PROTOCOL.md).
