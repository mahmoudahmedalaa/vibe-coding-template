# Compact project foundation

Adapt to the actual project and its stage; names below are a convention, not a requirement to create duplicates. For existing work, map equivalent documents to these outputs and edit only gaps.

```
product-repo/
  AGENTS.md          # concise entry, approved boundaries, how to work
  README.md          # owner-facing project map, setup, test, release/status links
  docs/
    PRODUCT.md       # purpose, user journey, MVP, non-goals, validation/metrics
    DESIGN.md        # design system, approved examples, reusable components
    ARCHITECTURE.md  # diagram, stack rationale, data, cost, integrations/security
    DECISIONS.md     # dated decision + rationale, alternatives, evidence, rollback
    PLAN.md          # stages, scoped tasks, now/next/later/blocked, verification
  <actual-source>/    # platform-specific, e.g. App or src; don't invent both
  <actual-tests>/     # platform-specific
  .github/workflows/  # only applicable verified CI
  .gitignore
  .env.example       # only if config needed; names/placeholders, never secrets
```

## Product acceptance
One sentence about the problem and who suffers. Evidence/alternatives, concrete core journey and first value moment, measurable success and falsification. MVP and non-goals. Identify personas, navigation, permissions, empty/loading/error/offline/re-entry and how a returning user continues. Each proposed feature supports a user outcome and has testable acceptance cases.

## Design acceptance
Record approved style/reference links and what to borrow; differentiate brand from references. Semantic color and typography, spacing/radii, component catalogue, interaction states with motion/reduced motion and touch targets, accessibility/localization, preferred words, no-go visual patterns. Use one shared token source in implementation. For changes, compare recorded before/after on the actual target device or clearly label mock evidence. No proprietary asset or code copying.

## Architecture acceptance
Explain the technical choice against realistic alternatives, likely change drivers and rejected complexity. Provide the following diagrams in Mermaid or a supported equivalent; label unknowns as unknown, actual vs proposed separately. Prefer fewer diagrams with clear purpose.

Example (a local-first wealth app, illustrative not a required stack):
```mermaid
flowchart LR
  U[User] --> A[Native app]
  A --> D[(Protected local store)]
  A -. future authorized read-only sync .-> S[Backend adapter]
  S -. consent and provider approval .-> B[Bank provider]
  S --> DB[(Scoped server data store)]
```
Data map: primary entities/relations, ownership, currency/unit, source/date/revisions, auth and tenant boundaries; schema/migrations and backup/restore. For one risky journey draw a sequence (e.g. review local update → validate → persist → confirm → refresh; distinguish failed/queued/confirmed). Identify external systems and permission boundaries, secrets, failure/timeout/staleness/retry, security/privacy, pricing and estimated operating costs. No paid integration/production access based on a diagram alone.

## Agent task card (place in PLAN, not a separate ticket factory)
- Outcome and source decision / acceptance criterion
- Baseline commit and current state, required inputs/references
- Allowed files/surface, exclusions, dependency/interfaces
- Owner/reviewer, complexity and model strategy, expected output
- Tests and expected results (one positive plus critical negatives), visual/native verification as applicable
- Rollback, stop/ask boundary, result and actual evidence
- Status: now / next / later / blocked / verified. No unbounded retry.

## Capability audit (place in ARCHITECTURE or DECISIONS)
| Capability | Existing coverage & scope | Proposed gap | Overlap/conflict, risk & cost | Decision/owner | Version & test evidence |
|---|---|---|---|---|---|
| Native chart renderer | Approved in app; no external calls | New interactive drilldown | New library would duplicate renderer, inflate bundle and design styles | Reuse | current revision + targeted test |

Review before installing, updating, removing or combining tools. Confirm actual discovery and data permissions. Archive a replaced local skill outside auto-discovery and log restore path privately. Keep one canonical active entry point. Do not disable unrelated skills.

## Minimal verification & delivery checklist
- Product, no-go constraints, design and architecture decisions recorded.
- Existing repo or new private remote verified; dirty changes protected. Feature branch with scoped commits.
- Dedicated Codex project/workspace, checkout remote/root and named lead conversation linked and verified (or explicit pending device/capability blocker); preserve existing lead history rather than duplicating it.
- Secrets excluded, dependencies pinned, CI relevant to actual platform.
- First real user path works with durable state/errors; tests and visual checks recorded at exact revision.
- Before live service: consent/authorization, contract, cost and environment verification; test separately.
- For iOS: record the verified native workspace/scheme, configuration, bundle ID, signing identity, paired-device route and internal TestFlight fallback in the existing release/architecture document. Default to direct in-place Xcode installation and launch for personal testing when the device is reachable; explicit TestFlight or distribution-only tests use the existing internal TestFlight process. Verify exact installed build; preserve app data and warm outputs.
- Before distribution: signed release identity, approved source, app configuration, rollback, upload/processing/install distinctions.
- One concise state update and owner report; no additional documents simply to restate other files.
