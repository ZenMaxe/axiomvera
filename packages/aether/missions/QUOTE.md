# Seed mission — Local parcel quote

**Unit:** G01. **Prerequisites:** assessed programming/test reasoning and an available Go environment (see [entry checks](../PREREQUISITES.md)). **Goal:** express a domain rule independently of input/output; handle invalid inputs deliberately.

Build a local command that quotes a synthetic parcel: 100 base credits plus 4 per whole distance unit and an extra 25 for priority. Accept integer distances 1–1,000 and service class `standard` or `priority`. Learner chooses argument layout and documents it. No storage, network, concurrency or third-party packages. Consult [Go docs](../REFERENCES.md) for running programs and tests.

| Criterion | Observable check |
| --- | --- |
| Q1 | Standard at 5 units yields 120 credits; priority at 5 yields 145. |
| Q2 | Boundaries 1 and 1,000 are accepted; 0, 1,001, non-integer distance, missing input and unknown service class fail clearly without a successful quote. |
| Q3 | Pricing rule can be tested independently of argument handling; learner-written tests cover normal and rejected cases. |

Submit source revision, run instructions, test and invocation outputs, and independent reasoning. Why separate the rule from interaction? What changes if fractional distances enter the domain? What does a passing test not prove? Experiment idea: compare observable failure behavior of malformed arguments against your predicted cases. Use [framework assessment](../../../framework/ASSESSMENT_PROTOCOL.md).
