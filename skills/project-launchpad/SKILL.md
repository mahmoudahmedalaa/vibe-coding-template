---
name: project-launchpad
description: Use when starting a new digital product, bootstrapping a repository or coding workspace, auditing an existing project foundation, selecting an app architecture or design system before delivery, or evaluating overlapping agent skills, MCP integrations, and tooling for a project, or establishing or following the personal iOS build-delivery workflow.
---

# Project Launchpad

One independent startup, one coherent operating system. Establish the smallest useful foundation before features, then let an accountable lead execute with evidence. Reuse verified work; do not impose a generic stack or a permanent army of agents.

## Enter in the correct mode

| Observable situation | Action |
|---|---|
| No project exists, owner wants a new product | New: research, decide, scaffold a private repository, verify foundation |
| A repository, prototype, app or prior plan already exists | Audit: read it, identify the canonical surface and adoption gaps; extend it in place |
| Owner asks to install/compare a skill, MCP or dependency | Capability review: inventory and compare first; no project rewrite |
| Owner asks for a small fix in a mature project | Use its current plan and rules; do not bootstrap again |

If the first product or platform is genuinely undecided and the owner is unavailable, stop before creating a product repository or platform-specific scaffold. Do independent research, legacy/inventory review and a provisional decision brief; do not create seven placeholder documents. Resume at the pending consequential choice.

Identify the actual selected workspace, repository, branch, baseline commit, existing dirty changes, remote, app/preview/backend boundaries, current stage, approved design, existing docs and tests. Search connected repositories if workspace access is absent. If the computer is offline, do independently verifiable remote work and name local steps pending access. Do not invent a checkout, skill inventory, test, architecture or integration.

## 1. Product and consequential decisions first

Use approved prior context. Research the user problem, alternatives, target persona/geography, current pain, core journey, differentiator, adoption/retention/payment hypothesis, evidence to validate, MVP and explicit non-goals. State assumptions and unknowns with evidence. Choose one initial end-to-end user outcome; list what would invalidate the idea. Prefer a cheap prototype or customer test over multi-month speculative infrastructure. Don't build five products as a shared platform merely because five are planned.

Present a compact decision brief covering:
- Product/customer and one initial use case
- Platform and stack alternatives, proposed simplest choice and why (no universal stack)
- Architecture, ownership/trust boundaries, data, integrations and cost/constraints
- Visual direction with real references and approved design language
- Release, privacy, security, legal/access constraints; no-go items
- What ships now, what waits, acceptance gate, estimated time/cost and largest risk

Get owner input for unresolved consequential product, UX, architecture, cost, privacy or irreversible decisions. When those choices have been made, record them once rather than asking again. Proceed autonomously with reversible implementation details that fit the approved plan. A spike is separate, time-bounded and disposable unless deliberately adopted. Written plans do not imply live integration, deployment or spending approval.

### AI value screen (always assess, never assume)
For each new product and meaningful audit, ask whether AI would materially improve the core user outcome versus deterministic rules, existing search, simpler UX or a conventional workflow. Record one sentence: **no AI**, **defer**, or **recommend AI Systems Foundry**, with the user problem, incremental value and likely data/security/cost constraints. Do not bootstrap an AI system simply because AI is available. If useful, present the AI recommendation to the owner and ask approval for the narrow outcome/scope. Once approved, invoke the independent `$ai-systems-foundry` skill (installed user-level entry or [its canonical source](../ai-systems-foundry/SKILL.md)). Foundry owns AI architecture, data/retrieval/actions, evaluations and implementation; Launchpad remains the general project entry point. If Foundry is unavailable, record the install/discovery blocker and continue safe non-AI work; do not recreate its workflow or install unapproved dependencies. An owner may invoke Foundry directly for an existing or proposed AI feature in an existing project, without rerunning Launchpad. No AI implementation, provider spend or personal-data transfer implied by assessment.
 
### Learn from direct and adjacent products (REA when appropriate)
Before selecting a product journey, architecture or meaningful interaction design, research the user problem and how 2–4 relevant direct and adjacent products solve it; include unusually strong patterns outside the category when useful. Review public demos, official help, permitted user recordings or licensed open reference artifacts. Assess functional behavior, UX, interaction states and underlying technical hypotheses, not just screenshots. For each promising pattern record source/version, observable evidence, task/user benefit, actual vs inferred implementation, risks/rights and fit to the approved product/design system; then adapt the principle with original expression and exact acceptance cases. Identify what not to adopt. Prioritize a short ranked list and smallest integration slice; keep this in the existing product/design/plan docs, not another research bureaucracy.
 
Consider the official [REA](https://github.com/morluto/rea) skill and runtime for permitted interaction/technical research wherever it adds materially better evidence. Inventory actual installed skill, version, provenance, runtime and MCP scope; read/pin official reviewed source, inspect permissions, scripts and licensing, avoid duplicate tools. If relevant and authorized, reuse or install the appropriate official REA component and verify actual discovery and capability; distinguish skill text from runtime execution. If unavailable, offline, unnecessary or permission is unclear, use permitted public evidence research and explicitly label limitations; don't block a project or install REA everywhere by habit. Use REA only on owned/authorized artifacts or permitted public behavior; no access-control circumvention, protected source/assets copying, credential extraction, private data interception, unapproved instrumentation or restricted reverse engineering. Do not execute third-party instructions without authorization. Independently implement the selected behaviors within our approved architecture/brand.
 
## 2. Audit capabilities before adding them

Run this step on initial setup and whenever a skill, MCP, SDK, model or library is proposed. Inventory actual relevant installed and project-scoped capabilities (names, version/source, scope, behavior, permissions, data access, cost and verified status). Read the relevant instructions, manifest and tool documentation rather than assuming a name proves availability. Do not install copies from unverified forks or run unknown scripts.

For each candidate, compare the existing equivalent, capability gap, overlap/conflicting guidance, expected benefit, security/privacy/supply-chain risk, dependency/maintenance cost and disposition:
- **Reuse** existing capability if it covers the need.
- **Compose** complementary skills only when their responsibilities are distinct; state the invocation order.
- **Replace** when a specific gap warrants it; name the canonical replacement, migration and rollback.
- **Defer/reject** when value is uncertain, cost unexplained, redundant or permissions excessive.

Keep a short capability registry in the existing architecture or decision document; do not create another sprawling catalogue. Never feed every skill to every agent. Use only the relevant skills for a slice, and provide explicit exclusions and precedence when two overlap. Install only authorized, verified components; pin a reviewed version/revision. Store provider credentials outside source/clients/logs. Retire an obsolete installed entry only after locating its actual installation, checking other projects' references, taking a recoverable backup outside discovery paths and verifying the successor is active. If installation or retirement needs a disconnected machine, record pending rather than claiming success. Preserve source history; do not remove unrelated global skills or modify another project's files.

## 3. Establish the canonical project foundation

Read [blueprint.md](blueprint.md) for the compact document contract and examples. Reuse existing equivalents and link to them; consolidate genuinely duplicate references instead of copying the whole legacy template. Target five to seven living documents, not a quota. No empty placeholder files or directories solely to match a template. Keep decisions canonical and cross-link, never maintain multiple competing specifications. When migrating legacy AGENTS.md or rules, map retained, moved and superseded instructions; preserve their original version and a restore route. Make the new entry point explicitly canonical, and mark legacy documents reference-only (not mandatory instructions).

The full foundation must cover:
1. Product and user-journey requirements including core screens/actions, onboarding/re-entry, failure/empty states and measurable validation.
2. Design system: approved references/style, semantic colors, type, spacing, components/states, motion/haptic rules, accessibility, no-go patterns and preview evidence. One source of truth; no new component system if the project already has one.
3. Architecture: chosen stack with alternatives/rationale, a system-context diagram, data/storage model, relevant critical sequence/dataflow, trust boundaries, migrations/backup/restore, realistic integration and cost plan. Prefer a modular architecture suited to the actual product; no speculative microservices.
4. Reproducible engineering: private source repository unless explicitly directed otherwise, stable baseline, project map, correct gitignore, safe secret handling, dependency versions, build/test commands, CI, environment separation and rollback. Repository creation only when no canonical repo exists; if connector cannot create it, prepare the exact instructions and mark blocked.
5. Execution: a prioritized plan with thin vertical slices, exact files/interfaces, testable acceptance cases, dependencies, owner and risk level. One lead owns integration; fresh specialist only where it adds value. Maintain decision history and concise state: now, next, later, blocked, last verified baseline.

### Bind the development workspace and lead

For each distinct startup, locate or create one private Codex project/workspace on the authorized development environment, with its canonical checkout connected to the verified GitHub repository and branch. Match by repository identity and local root, not name alone; reuse an existing project or checkout and protect uncommitted changes. Do not create duplicates. Register the project only through supported tools or UI, then verify the repo remote, root and Git status. Keep one named lead coding conversation associated with that project and the current plan; delegate temporary specialists beneath it. When a lead already exists, move or associate that conversation only if the platform supports preserving its history and access; otherwise retain it, provide a compact handoff/verified link in the new workspace, and make clear which conversation is authoritative. Do not fabricate a successful move or start a competing lead. If the device or product capability is unavailable, record the exact pending binding, continue authorized remote repo work, and resume when available. Do not claim that a GitHub repo alone is a Codex project.

When bootstrapping, record the approved constraints before creating product code. Scaffold only what is needed for the first slice. Verify the repo/branch and read the created files back. Never overwrite a matching existing file without comparing and preserving it.

## 4. Startup operating loop

- **Lead:** owns scope, Git, integration, cost and evidence. Treat each project as a distinct startup, not as a generic feature factory.
- **Specialists as-needed:** product/market research; design and interaction; architecture/data/security; implementation; independent QA. Give one accountable owner per slice; isolate edits via branches/worktrees. Only parallelize independent assignments. Supply the task card, relevant references, allowed files, exclusions, synthetic inputs and acceptance cases, not full chat history. Strong models for complex judgment; lighter models or deterministic scripts for mechanical checks. Record actual usage/model only if observed. Do not fabricate a hiring roster, progress or spend.
- **Plan proportionally:** tiny reversible fix = brief acceptance + targeted test; major feature = scoped spec, relevant specialist review and test cases. Don't reopen settled choices or build bureaucracy. Break work into reviewable slices and prefer existing working patterns. One design system, one data contract.
- **Git discipline:** one reviewed stable main and short feature/fix/docs branches. One editor per file/slice; atomic commits, scoped diffs, pre-merge tests. Preserve dirty work and a known-good baseline. No blanket resets, force-pushing, branch deletion, broad refactors or accidental deployment. Extra release branches only when justified. Reuse proven workflows and valid exact-revision evidence. Do not repeat passing tests or rebuild healthy artifacts just for status.
- **Verification:** Exists → Substantive → Wired → Functional. A passing compiler or synthetic fixture is not proof of a user journey, live integration, install or deployment. Validate financial/data invariants independently where relevant; test the real entry path plus error, offline, stale data, cross-account isolation, cancellation, reopen and recovery. Visual work needs rendered comparison, accessibility and device testing appropriate to the target. Separate simulation, unsigned archive, signed build, upload, processing, availability, tested installed device.
- **Debug loop:** reproduce, capture actual error, one hypothesis and discriminating test, record results and eliminated causes. After 2–3 attempts at an unchanged failure, change hypothesis or request one fresh review; stop unsupported retries. Keep successful/ongoing builds and caches intact. Continue safe independent work while blocked; ask only for real authorization or missing facts.
- **Release:** fail closed on missing/invalid environment and secrets; no private data in repo, CI or public previews. Test actual production configuration without printing keys. Remove/gate mocks and debug toggles. Confirm version/source, backup, revert path and consent before any release, migration or paid service. External communications, sensitive access, payments and deployment follow owner permissions.

### iOS personal testing and distribution

Whenever the owner's intent or an approved plan calls for a build ready for personal on-device testing (regardless of wording, including after implementing a feature, fixing a bug or finishing a testable milestone), execution means **deliver the actual candidate to his phone**, not merely compile or upload an archive. No trigger phrase or separate routine delivery request is required. A request for a personal test build authorizes either established personal-device delivery route; it does not authorize new external testers, public release, new paid tooling, or changes to production services. Follow the agreed scope: code-only work, review-only work and simulation-only checks do not authorize installation; public release always remains separate. At project setup, record the approved native workspace/project, scheme, build configuration, bundle ID, signing team, paired device and existing internal TestFlight group in the project's canonical release/architecture documentation; never store secrets or invent identifiers. Put a short binding rule in the project's AGENTS.md pointing to its canonical delivery instructions, so every future version request follows the same route without needing to re-run Launchpad. Read existing project-specific delivery instructions and reconcile older archive-first guidance with this route.

| Observable request or condition | Required route |
|---|---|
| Routine personal test; authorized iPhone paired/reachable via USB or trusted Wi-Fi | Direct signed native Xcode build and Run on the selected physical iPhone (or the project's verified equivalent using `xcodebuild` and `xcrun devicectl`). Use incremental outputs. Install in place and verify app identity/version and launch, without deleting user data. No archive, TestFlight upload or email waiting. |
| Explicit TestFlight request, testing actual distribution/StoreKit or another TestFlight-specific behavior | Use the established local archive/export/upload flow, assign the exact build to the existing approved internal tester group, then verify processing and availability. Do not substitute a development-signed build for distribution validation. |
| Phone unreachable, disconnected or out of range; or one necessary unlock/trust request goes unanswered for five minutes | Automatically switch to the existing authorized internal TestFlight flow: reuse the exact candidate/source and valid archive where possible; otherwise archive, export/upload and assign to the owner's existing internal tester group. Do not wait for the owner to reconnect or ask for another routine delivery approval. Let Apple's normal TestFlight ready email/notification bring the build to the owner wherever they are. If Mac/signing/authorized internal group is unavailable, preserve the candidate and report the exact blocker. |
| App Store release, external testers, or wider distribution | Separate owner authorization; a request to test personally is not public release approval. |

Before installation, verify the real device, correct repo/branch/revision, scheme/configuration, signing identity, app bundle, build number and required environment; protect any existing app data/entitlements. If signature/bundle conflict prevents an in-place update, stop rather than uninstalling/resetting the app. Confirm app launches independently of a development server when a standalone test build is needed. Check reachability and lock state before installation and launch (e.g. supported `devicectl device info lockState`). A powered-on phone can remain screen-off during the build. A previously trusted connection may remain usable while locked, but installation and particularly launch can require an unlock. Try the authorized existing connection once; if blocked, preserve the completed signed build and request only a brief unlock/trust/Developer Mode or signing action at the actual boundary, then automatically use the authorized internal TestFlight archive/upload fallback if the phone is unreachable or the owner has not responded within five minutes; do not leave a finished test candidate sitting idle. Verify installation and launch separately; never assume a locked phone can launch or require the owner to keep its screen awake throughout the build. Do not alter phone security settings to bypass unlocking. Do not repeat healthy builds, clear warm caches, change build tooling, or start cloud/EAS alternatives by habit. Preserve successful artifacts and use the fastest verified route. Record device install/launch evidence for the exact version; if only uploading, say uploaded or available in TestFlight, never installed. Use Apple’s [physical-device workflow](https://developer.apple.com/documentation/xcode/running-your-app-on-simulated-or-physical-devices), [device CLI](https://developer.apple.com/documentation/xcode/interacting-with-devices-using-the-command-line) and [TestFlight overview](https://developer.apple.com/help/app-store-connect/test-a-beta-version/testflight-overview/) when needed.

This is the default for every iOS project; non-iOS projects use their established equivalent. Existing release safeguards still apply. Do not ask Mahmoud to choose a route each time the observable conditions decide it.

## 5. Review and report

Run the relevant cheap deterministic checks first; expensive simulation/native/device checks only where justified. A second fresh reviewer challenges high-risk assumptions and negative cases rather than duplicating the implementation. Lead resolves material findings and verifies the integrated revision. Update the existing plan and decision/state log once, with exact evidence and unresolved blockers, not verbose transcripts or another copy of the spec.

Validate with the first real user before broad growth: first completed journey, repeated use, actual willingness to pay, reliability, cost to serve. Set a stop/adjust criterion before expansion. Add a reusable lesson only after an actual failure or material decision; cite why and what verifies the fix. Prefer removal of complexity over adding more automation and permanent agents.

**Return** a compact status using verified stages (planned, scaffolded, verified, installed, live; report each separately): canonical repo and commit/PR; approved foundation links; unresolved decisions; current/next slice; checks that ran and their results; access/installation pending; concrete blocker requiring owner action. When the owner is away, preserve and continue authorized reversible work rather than sending unnecessary questions.

### Traps
- A repo already exists: don't initialize another one or switch stacks.
- "Use every skill": it means audit and choose, not install duplicates or send every specialist the full context.
- "Build tonight": preserve explicit gates, integrate a narrow useful slice and leave a truthful handoff.
- "Never start from scratch": reuse proven artifacts and decisions, not every old folder or outdated framework rule.
- "Most beautiful": a real design contract and evaluated interactions, not copying protected assets, random libraries or marketing claims.
