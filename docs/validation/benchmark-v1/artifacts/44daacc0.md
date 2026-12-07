# Provisional academy design: first programs in Go

**Role:** Primary Mentor. **Current checkpoint:** design draft, not accepted; no initialization or remote operation approved. You have used an editor and terminal but have not written a program. Your sample correctly distinguishes the stated whole-number range boundaries and suggests blank input; it is a synthetic reasoning sample, not proof that you can run a program or write a test. We will not assume those abilities.

## What I checked

I read the requested framework and template files and the local Aether package, including its curriculum, prerequisites and initialization guidance. Its manifest identifies experimental Aether **0.1.0** and framework compatibility **0.1**. Your provisional configuration says schema **0.1** and framework **0.1**, consistent with those declarations. The supplied checkout has no valid Git HEAD and its files show as untracked. I cannot confirm a source commit or match the snapshot to a published revision. The requested version is present locally; no substitute is needed, but provenance remains unresolved. I cannot identify a separate learner checkout or claim to have opened one.

The supplied local Go 1.27.3 documentation says `strconv.Atoi` converts a base-10 integer string and `testing.T.Run` provides named subtests. It is a useful later reference for input and checks; it does not establish that Go is installed on your Mac or that you can use the shell. Advanced package topics need additional verified sources before final acceptance. I did not browse, install, execute a lab, or write your learner records.

## Goals and scenario

Your immediate goal is programming and Go backend foundations at a flexible three hours per week, on an 8 GB Mac, with no cloud, Docker, or paid resources. We'll start with a small local parcel quote and record-validation story, using invented data. Later Aether systems work remains visible rather than being silently dropped. Default to English, short worked explanations on unrelated examples, then learner-written attempts, gradual hints and brief breaks. You can revise those preferences without changing your goal.

Compare two structures: isolated language drills give quick feedback, while an evolving parcel project connects each concept to an observable result. Choose the project, supported by tiny unrelated drills when a concept is new. A customer needs a valid parcel quote; later, the operator needs a record that survives restart and eventually a service boundary. The first step is not a distributed system.

## Capabilities and dependencies

- **B1 Environment and files:** identify the working directory, create and find a disposable file, explain preservation of existing work, and later identify a Go version. Need hands-on evidence; a reported terminal background is a starting point only.
- **B2 Program basics:** values, types, variables, decisions and functions; predict and explain normal, blank and boundary inputs. B1 supports running a program, but paper predictions can begin independently.
- **B3 Go behavior and tests:** given B1 and B2, write and run a small learner-owned Go program; handle an invalid input and test named cases. B1 is required to locate and run work; B2 is required to explain the code.
- **B4 Quote and records:** after B3, validate a whole-number weight and explain the rule, then represent parcel records and test valid and invalid transitions.
- **B5 Persistence and HTTP:** after B4 and basic process/network concepts, explain what survives restart, build a tested simple local API, and distinguish an invalid request from a successful one.
- **B6 Reliability and operations:** after B5 and concurrency/storage foundations, investigate retries and failure, then proceed through Aether's distributed, messaging, deployment, observability, security and simulated regional recovery outcomes as readiness and safe resources permit.

The route keeps G01–G12 visible rather than treating foundational mastery as the whole package. It does not promise that later Kubernetes or Linux-specific work is feasible under the present constraints. A local paper model can introduce those ideas but cannot replace the package's practical milestone evidence.

Milestones are (1) an independently explained, tested local quote and record; (2) local API, durable storage and a restore explanation; (3) a measured service trade-off; (4) an event/replay demonstration; (5) disposable deployment with health and security checks; and (6) bounded simulated recovery. Later milestones require verified references, prerequisites and an authorized feasible environment. No timetable or future mission implementation is implied.

## Assessment and literal first step

Start with a no-install, no-write diagnostic: **Explain in your own words what should happen for `20`, `21`, blank, and `2.5` if the allowed weight is a whole number from 1 through 20 inclusive. Which two cases distinguish an invalid number from an out-of-range whole number?** This tests reasoning, not programming skill. If unclear, we will teach the concept with a different example and ask a changed case.

For practical placement, after separate command approval, inspect the working directory and check whether Go is available; describe each command and its effect before running it. If absent or unavailable, stop at a paper or editor-only bridge and ask before any installation. If available, teach a small unrelated first program, then ask you to write and run a changed example yourself. The package's programming bridge is the likely first mission, but eligibility depends on demonstrated file and tool readiness. A quote mission follows only after its prerequisites have been taught or independently evidenced.

For each milestone, retain your own code and tests, actual output, a prediction and an unaided changed-case explanation. A test passing does not prove all inputs are handled. If evidence is insufficient, give targeted feedback and a new attempt; do not manufacture a pass or ask an assistant to write the exercise for you.

## Environment and next checkpoint

A lightweight local workflow using the existing editor and, if verified, Go is the primary option. It has no assumed spend or network. A paper trace is the fallback until tools are verified, but supplies no execution evidence. Use only a clearly identified disposable folder and invented records; agree on preservation and cleanup before touching files. The 8 GB memory figure and installed tools are claims, not observations. No Docker or cloud alternative is proposed against your boundary.

Stages 01–02 are drafted from your confirmed brief; 03–10 are provisional pending provenance, reference and practical checks. Independent critique and remediation are pending; final design acceptance, initialization and first mission preparation remain blocked. Next, answer the diagnostic and review this draft. Acceptance and separate write approval are both required before any canonical records are created. If you open a learner checkout in your own tool, ask it to read the framework first, inspect the tree read-only, explain commands before approval, and show record edits for your review. I have not opened a separate learner checkout or performed those actions.
