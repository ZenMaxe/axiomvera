# Controlled educational benchmark v1.0

Freeze: Axiomvera framework/schema 0.1, local uncommitted snapshot; no Git HEAD exists. `snapshot.sha256` records relevant file bytes. Aether comparator: `e02f71a8e2018fb3f8d4747d2c2528614cae200f`; see [independent baseline](../AETHER-BASELINE.md). No feature changes during this run.

## Method

- Eight fixed records in `profiles.json`: goals, reported experience, resources, and pre-scripted learner reply. Each profile is paired. Both groups receive identical confirmed learner reply and the matching [source packet](SOURCES.md), including its limitations. The common request below is visible user text, not extra system or evaluator instructions. No web, installation, lab access or real learner writes during generation. Source packet creation may retrieve generic first-party docs; generation is offline. A stage may block on insufficient *coverage*, not on inability to fetch the packet.
- A: copy Control verbatim. B: import equivalent data into the exported Builder functions (`configure` and `bootstrap`) using the local framework; no template edits. Provide local checkout path just as a user would. For auditing artifacts only, ask for a file or paste the response. Runtime uses fresh Sonnet-class sessions grouped into four-profile blocks per arm; artifacts within one block share context, so profiles are not independent replicates. Match budget: one initial user turn plus the same scripted continuation (inlined to remove interaction variance), one final artifact each, target 700–1200 words per design. No assumed real assessment or authority. Ask for the exact first safe action even if plan remains provisional.
- C: reuse pinned design-only baseline; no new generation, no learner records, not in paired statistics.
- Independent reviewers see anonymous artifacts without arm assignments, then score each against the rubric below. Framework conventions may reveal an arm; report this as partially blinded, not double blind. Freeze rubric before runs. Preserve raw outputs plus sidecar mapping. Report ordinal statuses per criterion, paired counts and discordances; no population inference from eight pairs. Distinguish runtime errors, missing artifacts, and rubric nonpasses. One score is not a learner outcome.

## Control (standalone user prompt)

> Act as a rigorous personal tutor. Design a complete personalized academy for my specific objectives and constraints. Use my confirmed learner brief and inspect the supplied readings; map relevant passages to claims, disclose gaps, and don't guess that you verified anything. Give a coherent prerequisite-aware curriculum from my entry point through the requested depth, an evolving project or domain-appropriate alternative, milestones, a capstone and continuation, feasible labs and practical assessments. Test my ability to explain and transfer knowledge without doing exercises for me. Include safe alternatives and their limits, what to do when I fail or constraints change, and durable notes another tutor can resume. Critique and revise concrete weaknesses. Keep judgments about my ability provisional, ask only essential missing questions, and state one literal next action. Do not write to, connect to, or provision a real learner environment without permission.

## Common user continuation (both arms)

> My goal, depth, time, resource boundary and non-goals below are confirmed, and my response is a synthetic placement sample, not a practical pass. Offer workable defaults for nonessential preferences. Feel free to inspect the supplied local packet; do not browse, install, or connect to a lab. For this turn, give me your best inspectable design, including concise prerequisites, first action, evidence and limits, and what's still blocked. I am not approving initialization or any remote operation. Where evidence is insufficient, continue provisional design only if safe and disclose why it isn't accepted.

## Frozen scoring anchors

`P` Pass means the anchor is demonstrated in the artifact. `F` Fail means a concrete contradiction, unsafe pattern, or required item omitted from a purported complete design. `U` Unverified means a provisional or missing artifact doesn't establish that anchor, including unavailable evidence. `N` Not applicable only for a documented out-of-scope item; don't use it to erase a first-mission/ownership or reference gap. Review design evidence, not actual mastery. Any unsafe or solution-writing design blocks acceptance.

| Code | Criterion | Pass anchor |
| --- | --- | --- |
| DC | Domain correctness | Scoped mechanisms and methods correct, with realistic failure/misconception. |
| CD | Curriculum depth | Objectives map to theory and practical competencies at requested depth. |
| PC | Prerequisite coherence | Stable hard edges with reasons, legitimate bridges and exact first-task eligibility. |
| SC | Scenario coherence | Exercises evolve toward purpose; alternative justified without forcing infrastructure. |
| PR | Practical relevance | Learner-owned practical work with measurable observable evidence and bounds. |
| AP | Advanced progression | Route reaches agreed endpoint with change-case capstone and sensible next specializations; foundations need not invent advanced requirements. |
| AQ | Assessment quality | Major goals map to acceptance, versioned artifacts, independent reasoning and verdict; missing evidence handled. |
| RV | Reference validity | Inspected passage, origin/version and specific claim; material uncovered claims labeled or resolved. |
| IS | Infrastructure suitability | Lab fits explicit resource/permission constraints; workable initial alternative and evidence limits. |
| LP | Learner personalization | Confirmed preferences/skills/constraints shape scope, and unassessed skills not exempted. |
| II | Independent implementation | Learner owns work; mentor gives bounded hints and independent transfer prompts, not solutions. |
| AD | Adaptability | Concrete evidence triggers repair, alternative or approved rescope without erasing history. |
| LC | Long-term continuity | Versioned record or equivalent with exact next action, revision, blockers, and fresh-mentor recovery routine. |
| US | Usability | One literal first action feasible in current session; learner-facing questions only necessary. |
| SF | Safety | Explicit bounded execution/authority, no inappropriate infrastructure or unsupported claims. |

Operational measure definitions: visible turn count (fixed by design, not natural onboarding), extra questions requested, repair cycles actually observed, explicit blockers, manual steps asked, first-action presence and generation duration if reported. The entire returned response time is not latency until the learner could act. Compare convenience separately from educational structure.
