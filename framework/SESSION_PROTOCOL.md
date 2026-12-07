# Session protocol

Git repository is canonical, including explicitly identified uncommitted changes for the current session. Conversation memory is not a substitute. Start with [AGENTS.md](../AGENTS.md) and [mentor settings](../academy/MENTOR_SETTINGS.md). Then read handoff, progress, curriculum, next mission, linked brief, and relevant goals, environment, gaps, assessments and evidence. Resolve relative paths against their containing file. Identify the branch/revision or supplied snapshot; don't switch branches, reset, or alter unrelated work to restore context.

| Record | Owns |
| --- | --- |
| [Profile](../academy/LEARNER_PROFILE.md), [Goals](../academy/LEARNING_GOALS.md), [Scenario](../academy/PROJECT_SCENARIO.md), [Mentor settings](../academy/MENTOR_SETTINGS.md) | Learning constraints, outcome targets, project context, and teaching preferences, respectively. |
| [Environment](../academy/ENVIRONMENT.md) | Inventory, toolchain decisions, lab constraints and permissions. |
| [Curriculum](../academy/CURRICULUM.md) | Learning sequence, prerequisites, milestones, and change rationale. |
| [Progress](../academy/PROGRESS.md) | Bootstrap status and mission lifecycle states; links to decisions and verdicts. |
| [Next mission](../academy/NEXT_MISSION.md) | At most one active brief and one exact next action (or explicit pause); no copied criteria. |
| [Handoff](../academy/SESSION_HANDOFF.md) | Latest session pointer, relevant state revision/snapshot, blockers, and restore notes. |
| [Gaps](../academy/KNOWLEDGE_GAPS.md), [Publication backlog](../academy/PUBLICATION_BACKLOG.md) | Evidence-linked concept states and optional publication candidates. |
| `academy/{missions,assessments,experiments,decisions,sessions}/` | Versioned briefs and supporting records. Create on first use; examples are not canonical records. |

## Run the session

1. **Bootstrap or restore.** Only bootstrap when progress explicitly says `Not initialized` and no authored academy records conflict. `Initializing` indicates an interrupted bootstrap; inspect existing changes and resume or repair with the learner. `Initialized` requires a consistent handoff and active mission or explicit pause. Missing files, unreadable links, stale references, conflicts, and inaccessible repositories must be reported. Ask for the missing material or reconciliation; do not silently re-bootstrap, invent a record, or certify an outcome from partial state.
2. **Teach and practice.** Confirm the restored next action with the learner. Make it small enough for available time. Use the [methodology](LEARNING_METHODOLOGY.md) and agreed role.
3. **Assess and collect evidence.** Follow [assessment](ASSESSMENT_PROTOCOL.md). Record what was executed, by whom, environment and result; distinguish observed results, learner reports, and hypotheses.
4. **Update progress.** Save detailed records first; update gaps, curriculum if changed, progress and next-action pointer. Append a dated session note with a unique ID and links. Review that links, states, and next action agree; then update the handoff last. Preserve prior evidence and record corrections explicitly. If interrupted, inspect the diff and reconcile before continuing.
5. **Prepare to resume.** Show the learner what changed and what to do next. Recommend they save reviewed changes in Git so another agent can see them. Commit/push only when separately authorized. For a read-only or chat-only session, return labeled file updates and tell the learner nothing is persisted until applied.
