# Project Launchpad 2027

A reusable bootstrap and audit skill for independent digital startups. This is the active successor to the former vibe-coding template; the old folders remain historical reference material for existing projects and lessons, not a second workflow.

## Project entry point and independent AI specialist

Use [project-launchpad/SKILL.md](skills/project-launchpad/SKILL.md) and its [compact blueprint](skills/project-launchpad/blueprint.md). It adapts to new projects, existing repositories, or a skill/MCP overlap audit. It does not force a shared architecture, design identity or technology stack. Launchpad always considers whether AI adds material user value and, where warranted and explicitly approved, invokes [AI Systems Foundry](skills/ai-systems-foundry/SKILL.md). It also considers competitor and adjacent-product research with REA when relevant and authorized.

Invoke it in Codex as `$project-launchpad Bootstrap a new project: [idea]`, `$project-launchpad Audit this existing project`, or `$project-launchpad Compare the requested skills and existing tools`.

Invoke `$ai-systems-foundry` independently for approved design, implementation, evaluation or repair of an AI system. Foundry's [blueprint](skills/ai-systems-foundry/blueprint.md) and [optional deterministic evaluation contract](skills/ai-systems-foundry/eval-contract.md) are separate from the general project setup. No duplicate workflow or automatic AI integration.

To make both available across local Codex projects, copy the reviewed skill folders `skills/project-launchpad/` (SKILL.md and blueprint.md) and `skills/ai-systems-foundry/` (SKILL.md, blueprint.md, eval-contract.md and check-evals.mjs) to the verified user-level Codex skills directory, typically `~/.agents/skills/` (evaluation evidence can stay in the source repo). Inspect existing installations and precedence first; retire only a confirmed duplicate after backup outside discovery paths, and verify invocation in a new session. [Official Codex skill installation guidance](https://developers.openai.com/api/reference/cli). A Git commit does not mean the skill is installed. No automatic script execution or dependency installation is required.

## Operating approach

Product evidence and approved choices → design and architecture foundation → private canonical repo → risk-proportional scoped roadmap → selective agents → functional verification and release gates. Keep five to seven living documents or equivalent records and one canonical active instruction set. Use the audit mode on existing projects; do not copy this repository wholesale into a product.

The original `00-research/` through `05-checklists/` and prior documentation remain read-only reference. Their tool-specific commands, default stacks, automatic deploy/clean rules, and old mandatory read order are not active instructions. Adopt only an individually relevant, verified pattern into the target project's own plan.

[Design, plan and qualitative evaluations](skills/project-launchpad/EVALUATION.md).
