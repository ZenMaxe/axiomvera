# Axiomvera example journeys

These are short illustrations, not default curricula or additional packages. Evidence listed is expected, not observed.

| Domain and fictional profile | Project and curriculum sketch | First mission and evidence |
| --- | --- | --- |
| Backend and distributed systems: experienced service developer new to asynchronous coordination | Local public-library reservation service. Model invariants → persist transactions → compare retries and duplicate delivery. Requires tests and transaction reasoning before async workflow. | Model a single-copy reservation and document one failure case; submit boundary tests and explain invariant under duplicate requests. |
| DevOps and SRE: developer new to operating services, laptop only | Operate a toy status service. Start with local process health → quantify availability → drill recovery. Before recovery, demonstrate process lifecycle and describe a good health signal. | Define and measure one local health signal during a bounded restart; submit raw observations and explain why the signal can mislead. |
| AI engineering: analyst with scripting skill, no cloud budget | Classify synthetic support snippets. Define labeling rubric → evaluate a rule-based baseline → compare a local model only if available and justified. Requires basic sampling and confusion-matrix reasoning. | Create a tiny labeled set and reproducible baseline; report ambiguous examples and explain a failure mode. No model or paid API required. |
