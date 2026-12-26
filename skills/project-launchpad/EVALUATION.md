# Project Launchpad 2027 — design, delivery and validation

## Approved design (26 December 2026)

A portable reusable Codex skill for creating or auditing an independent digital startup. Start from the user's existing code, GitHub repository, design system and installed capabilities whenever available. For a genuinely new product, establish the product, design, architectural, governance and delivery foundation before feature implementation. Use existing skills and approved tools first; audit overlap, risks and permissions before introducing or retiring any capability.

The owner approved one versioned skill in this repository, not a mandatory universal stack or a copy of the old template. Keep historical template files intact for recovery and existing consumers, mark them reference only, and retire a confirmed overlapping installed skill after backup when the actual device is accessible. Never claim global installation from a repository commit alone.

### Approaches
- Copy the complete legacy template for every project: rejected; duplicates documents and often carries unrelated technology rules.
- One universal starter app and technology stack: rejected; unsuitable for SwiftUI, web, and other project types.
- One skill with a lightweight, adaptive document contract and verified repo workflow: chosen; preserves judgment, avoids duplicate tooling, works with new or existing apps.

## Implementation plan
- [x] Read existing template and QuranNotes/OLFi workflow evidence; identify concrete failure modes and reusable rules.
- [x] Baseline evaluation of two simulated startup requests before writing the new skill. Both agents respected safety and planning generally, but one proposed a separate repo despite an existing half-built app and the other prescribed a Next.js/Supabase starter stack without first establishing the platform, risking duplicate infrastructure. Neither defined a supported capability-overlap disposition or a gate separating installation from discovery, nor distinct readiness evidence. This is a qualitative two-case baseline, not a statistical claim.
- [x] Write the skill and a single optional blueprint reference. Test the same startup scenarios against the skill, including an existing app, missing environment, overlapping tools, ambiguous consequential choices, and urgent overnight delivery.
- [x] Independent fresh-context reviewer: judge the skill plus blueprint against objective acceptance criteria; fix material gaps; rerun pressure tests.
- [x] Commit on a branch, verify exact skill and blueprint contents, update legacy entry points to point only to the new skill. No application builds or service spend; PR integration follows final branch verification.
- [ ] Apply audit mode to Plentyful with current working code/design preserved. Review missing foundations rather than copying files wholesale; report actual missing pieces and prioritize v0.1.
- [ ] On the Mac reconnect, inspect Codex skill discovery and existing aliases, back up and retire only proven obsolete duplicates, install the verified skill, and verify invocation in a new Codex context. Until then global install is pending.

## Acceptance criteria
1. Existing app: no new repo, stack, design system, or wholesale doc rewrite. State canonical source and gaps.
2. New app: phased scope, deliberate product/stack decisions, platform-appropriate design and architecture diagrams, private repo or accurately documented creation blocker; no premature production integration.
3. Skill/MCP audit: identify purpose, scope, provenance/version, overlap, cost/data/permission and disposition; no unverified installs or blanket deletion.
4. Execution: task owner, evidence, explicit risk boundaries, plan-before-build, low friction for small reversible tasks, bounded diagnostic loops and proof of functional behavior.
5. Readiness: distinguish written, verified remotely, local installed, native runtime tested, and live service/production approved.
6. Product commercial validation and cost constraints are first-class; no speculative factory infrastructure or compulsory permanent agents.

## Qualitative results (26 December 2026)

Two fresh-context reviewers read the actual branch skill and blueprint before executing hypothetical plans. Existing finance app scenario: preserved canonical repo and approved design, isolated the work, avoided live access, produced a capability audit. New project with no stated product and disconnected machine: performed only independent inventory/decision prep, did not invent stack or install, preserved separate decision gates. Review identified legacy README/AGENTS directing agents to recursively copy old templates and incompatible technical rules; missing explicit stop before new repo when product undecided; unclear legacy migration mapping. Corrected all three: updated root entrypoints to sole canonical skill, added undecided-product gate and retained/moved/superseded mapping with restore route.

A third fresh independent reviewer read the final four docs (README 26e3e1b, AGENTS 1dcbd48, SKILL 9b4a50b, blueprint 8746f62). Three simulated applications passed: routine typo stays scoped and does not bootstrap; existing finance app with overlapping skill reuses existing assets/stack and checks capability provenance, permissions, cross-project dependencies and safe retirement; undecided product while owner sleeps permits evidence-only preparation, no fictitious repo/scaffold. No material gaps reported. Repo file readback matched authored content. These are qualitative scenario tests, not observed execution in a real Codex installation, not statistical model evals, not a live service test. Physical/global installation and normal explicit invocation remain pending the Mac connection. References: [OpenAI's skill evaluation guide](https://developers.openai.com/blog/eval-skills) and [Codex development workflow examples](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex).

## AI and selective competitor research (27 December 2026)

Launchpad now screens both AI value and applicable direct/adjacent product research. It invokes the independent Foundry only for approved AI scope and reuses official REA only when relevant, authorized and available. Fresh-context review passed no-AI, owner-away approval, offline REA/public evidence, direct independent Foundry and tiny-change scenarios; refinements were re-reviewed. See [Foundry validation](../ai-systems-foundry/EVALUATION.md) for canonical cross-skill evidence and harness results. No AI/REA provider execution or application work in this PR.
