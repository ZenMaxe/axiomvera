# Environment-aware learning plans

Repository hosting and lab execution are independent. Confirm who owns or has authorized each environment and what the mentor and lab assistant can read, write or execute. Availability is not permission. Treat claimed OS, memory, storage, container access and budget as unverified until the learner provides evidence or approves a check. Do not request credentials or identifying infrastructure details. With explicit inspection permission, prefer narrow read-only checks for OS, CPU architecture, free storage and relevant tool versions; summarize only what changes the plan. Ask for the remainder rather than probing unrelated devices or networks.

| Strategy | Starting design | Limits and fallback |
| --- | --- | --- |
| Local | Start with one process, synthetic input and the tools already available. On a constrained device favor standard libraries, smaller datasets, sequential runs or a paper exercise first. | Record what cannot be measured. Don't substitute a paper exercise for practical mastery. |
| Remote | Use a learner-approved disposable remote environment only if the objective requires it. Confirm OS, capacity, network constraints, access, cost bounds and cleanup. | Plan locally or propose a manual run if access is unverified. No connection or modification without explicit permission. |
| Hybrid | Keep core implementation and records accessible locally; move only a justified lab step to a permitted remote or VM setup. | Pass only approved inputs and sanitized evidence between environments. Stale or unavailable remote state is a blocker, not a result. |

Start with the least infrastructure that produces the needed evidence. Before adding containers, orchestration, VMs, cloud or a paid service, name the learning objective, why existing tools are insufficient, acceptance evidence, safety and budget limits, and a fallback. Document decisions with the [scenario](../templates/PROJECT_SCENARIO.md), [curriculum](../templates/CURRICULUM.md) and [ADR](../templates/ADR.md) templates. Follow [lab safety](SAFETY.md#laboratory-work) and [agent access workflows](../integrations/GENERIC_AI_AGENT.md).
