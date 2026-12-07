# Axiomvera v0.1.2-alpha — release notes

This prerelease makes setup shorter. After the Academy Builder's questions, learners can copy one prompt into an agent that can run commands (Claude Code, Codex or similar). The agent makes the private copy with the learner's approval, then starts the academy from their answers and asks only for what is missing. The manual path is unchanged. The website also has a new engineering-blueprint design.

Framework and schema 0.1, the Aether v0.1.0 curriculum and assessments, and benchmark results are unchanged.

## v0.1.1-alpha

Axiomvera is an experimental, open-source Markdown and Git framework for personal AI-assisted academies. This prerelease improves how learners discover a learning path, configure it, and hand off to their own AI mentor.

- A clearer homepage, original responsive Aether dispatch artwork, and a readable view of its planned milestones.
- Native Builder experience and package choices, a prominent mentor handoff, visible copy feedback, and optional prompt and JSON inspection.
- Updated READMEs and two silent demonstrations from the real browser interface, using synthetic learner answers.

**Start here:** [Site and Builder](https://zenmaxe.github.io/axiomvera/) · [Quick start](../README.md#quick-start) · [Aether](../packages/aether/README.md) · [Builder demo](demo/onboarding.mp4) · [Product walkthrough](demo/walkthrough.mp4).

The Builder prepares configuration and bootstrap instructions only. It does not initialize an academy, assess learners, operate a lab, or contact a mentor. Keep learner records in a separate private or local repository. Framework and schema 0.1, the Aether v0.1.0 curriculum and assessments, and benchmark results are unchanged.

**Known limits:** The synthetic benchmark found clearer prerequisites and recovery plans against a strong standalone prompt. All nine scoring gains were Unverified-to-Pass, not corrections of failed designs; curriculum depth tied. Learning outcomes remain unverified. [Methods, results and limits](validation/benchmark-v1/RESULTS.md). Chromium checks are not a screen reader, physical device, second browser engine, or accessibility conformance audit. The [locked-tooling advisory findings](validation/ALPHA-DEPENDENCIES.md) remain; only the static reviewed site is deployed.

See the [local review and regression evidence](demo/FINAL-REVIEW.md), [artwork provenance](demo/ARTWORK.md), and [alpha feedback policy](ALPHA-FEEDBACK.md). The [initial prerelease](https://github.com/ZenMaxe/axiomvera/releases/tag/v0.1.0-alpha) remains available.
