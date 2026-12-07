# Security and privacy

For a sensitive issue, use a previously verified private maintainer channel, or GitHub’s private vulnerability reporting once the maintainer enables and verifies it. If neither exists, do not post the report publicly. Do not open a public issue with secrets, personal learning records or undisclosed vulnerabilities. Report affected revision, impact and safe mitigation context without including private archives.

Use [lab and publication safety](framework/SAFETY.md). Do not provide credentials to the builder, prompts or versioned records. The website has no learner backend. Treat local storage, downloads, clipboard and AI sessions as separate privacy boundaries. Package authors must submit only reviewed public files and static artwork. The website builds whitelisted documentation and package assets, not individual learning state.

## Private vulnerability reporting for the public alpha

Once the public repository exists, an owner must enable **Settings → Security → Advanced Security (or Code security) → Private vulnerability reporting**. Confirm that **Security → Advisories → Report a vulnerability** is available to a non-maintainer before inviting reports. Until verified, do not use Issues, pull requests, or discussions as substitutes for private reporting.

Use the private form for the affected version, potential impact, and minimum safe context using synthetic data. Do not attach real learner records, credentials, or raw private logs. Maintainers should restrict access, acknowledge receipt when able, and coordinate remediation and disclosure with the reporter. Publish only reviewed, redacted advisory information. No response-time guarantee is made. Read [GitHub's instructions](https://docs.github.com/en/code-security/security-advisories/working-with-repository-security-advisories/enabling-private-vulnerability-reporting-for-a-repository).
