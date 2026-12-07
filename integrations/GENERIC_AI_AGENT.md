# Any AI agent

1. Open a learner-owned Axiomvera copy or give the tool an approved repository snapshot. Point it at `AGENTS.md`; some tools do not load that file automatically.
2. Use [bootstrap](../prompts/BOOTSTRAP.md) for a blank academy, [resume](../prompts/RESUME_SESSION.md) otherwise. Explicitly name the [mentor](../prompts/MENTOR.md) or [lab assistant](../prompts/LAB_ASSISTANT.md) role.
3. If the tool cannot read the repo, supply sanitized text from the [restore set](../framework/SESSION_PROTOCOL.md), with file paths and snapshot identity. Do not upload secrets or private artifacts without approval. If any required file is missing, have the agent report it.
4. Read-only or chat-only agents return proposed changes by path; apply and save them yourself. For tool-enabled agents, approve only scoped operations and inspect the resulting diff. Neither access nor a tool capability is permission to publish, push, run infrastructure or solve learner work.

## Choose by capability, not product

| Available access | What to do |
| --- | --- |
| Local files and shell | Open your learner checkout. Have the tool identify the revision and uncommitted changes, review its plan, and approve scoped commands. |
| GitHub repository only | Grant approved access only to the learner repository. Confirm read/write separately; review proposed changes as a diff. Do not assume shell execution, Git commits or publication. |
| Chat only | Supply a sanitized, path-labeled snapshot of `AGENTS.md`, the prompt, relevant framework and template files, and selected package files if any. Apply proposed edits yourself. No files or infrastructure are initialized by a chat output alone. |
| Authorized remote lab | Open or supply the repository independently of lab access. Confirm scope and what may move between environments. The mentor can plan remote work; only run commands after approval. Keep credentials outside learner records and prompts. |
