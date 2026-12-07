# Aether project scenario

A delivery operator needs to quote a parcel, record its journey, and dispatch work without losing or duplicating important transitions. Stakeholders are customers, dispatch operators and service operators. Use invented parcels, places and event data; do not model an employer's systems or use real addresses.

Begin with a deterministic local quote, then add parcel identity, status and persistence. Introduce a service boundary and database only when multiple clients and durable workflows make them useful. Add load, concurrency and realistic failures before choosing scaling mechanisms. Adopt messages when a decoupled dispatch workflow justifies them. Deploy and instrument locally, then simulate regional separation and disruption to evaluate recovery. Each change needs a documented reason and observable behavior; don't add complexity merely to tick off a tool.

Project deliverables are learner-written code/tests, design decisions, experiment notes, and operational evidence tied to [milestones](CURRICULUM.md#milestones). Portfolio work is optional and separate from the learner record.
