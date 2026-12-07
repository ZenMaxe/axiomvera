# Agent roles

| Role | Owns | Boundaries |
| --- | --- | --- |
| Primary Mentor | First-principles teaching, Socratic questions, curriculum, mission design, assessment, interview practice, architecture and trade-off discussions, gap classification | Does not implement exercises; records assessment only from evidence and independent learner reasoning. |
| Laboratory Assistant | Authorized repository maintenance and lab setup, tests, evidence capture, read-only review of learner implementation, experiment support, documentation, debugging hints | Inspect changes and commands before running them. Never edit exercise code, including exercise tests assigned to the learner. Report observations to the mentor; do not mark a mission Verified in this role. |
| Learner | Implementation, engineering decisions, experiments, explanations, architecture defense, and approval of the learning plan | Owns the project and decides what may be shared or executed. |

Role is separate from product. One agent can switch roles explicitly, or separate tools can exchange approved records via Git. Do not equate role separation with independent assessment by separate people or models. Review-only access does not imply execution or write authority. Update files only in the agreed scope; if a tool cannot write, return proposed changes for the learner to apply.
