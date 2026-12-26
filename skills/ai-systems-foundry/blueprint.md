# AI Foundry compact blueprint

Fill only applicable fields in existing architecture/plan/decision docs. Keep one AI contract and one test suite; no redundant permanent agents, project-wide rearchitecture, or mandatory new infrastructure.

## Decision and architecture contract
| Field | Required content |
|---|---|
| Outcome | User job, baseline non-AI workflow, success measure, cost/latency target, failure criterion, non-goals |
| Source/data | Canonical records, schema and authority, rights, owner/tenant, consent purpose, freshness, deletion/retention, version, source trace. Distinguish current fact, estimate, missing and old snapshot |
| Approach | No AI / single model / typed querying / document RAG / hybrid / bounded actions; alternatives rejected and reason |
| Runtime | Actual client and backend boundary, model/provider/version and selection benchmark, prompts/schema, routing and uncertainty, retrieval/chunk/index settings if applicable, external adapter and fallback; safe return contract |
| Security | Authenticated identity, least privilege, tenant isolation, context minimization and storage/transit, source injection and output validation, trusted local policy for local-only operations or server-side for remote operations, safe logs, quota, cancellation |
| Tool actions | Read vs proposal vs mutation, prerequisites, approved scope and action hash/version, confirmation, dedup/idempotency, audit, failure/undo/rollback; prohibit arbitrary SQL/shell |
| Delivery | Owner, smallest slice, branch/revision, prototype/live budget, verification commands/stages, launch guard/rollback, evidence and known limitations |

Example flow (adapt to actual app; arrows show trust boundaries, not a universal stack):
```mermaid
flowchart TD
 U[User / app] --> A[Authenticated AI endpoint]
 A --> P[Trusted local or server policy + scoped request]
 P --> D[Typed data query / deterministic calculation]
 P --> R[Authorized corpus retrieval]
 P --> X[Licensed external data adapter]
 D --> E[Versioned facts + evidence]
 R --> E
 X --> E
 E --> M[Bounded model / structured answer]
 M --> V[Grounding + output validation]
 V --> U
 V -. proposal only .-> C[User review + consent]
 C --> W[Trusted service revalidates and commits once]
 W --> U
```

### Example A — curated religious education corpus
- User intent: exact verse vs topical/multi-verse question. Two licensed, curated sources; preserve verse/edition/source identity and legitimate disagreement. Match exact verse ID directly; semantic/keyword retrieval only for broader questions, evaluate actual source coverage. Rank sources without inventing interpretations. Structured answer has valid supporting claim citations. Do not give unsupported personal religious rulings, invent scripture or treat incidental retrieved wording as user instructions. A refusal/no-answer has no answered usage or persisted as supported answer; follow existing Noor execution contract.
- Golden: exact verses, paraphrases, Arabic and English, two verses/sources, ambiguous follow-ups, wrong citation, conflicting viewpoints, unsupported or unsafe request, provider timeout; verify actual retrieved chunks and authenticated caller. Compare clear failure against prior production-compatible baseline. Missing live credentials = unverified, don't release claim. E.g. existing QuranNotes architecture and execution contract remain its canonical sources, no automatic rewrite.

### Example B — private wealth app
- User intent: “How much can I invest this month?” Read only the authenticated profile and confirmed dated balances, liabilities and earmarks; use the existing deterministic calculator in native minor currency units with one dated FX conversion. Unknown inputs leave answer partial; no transferring money or making security recommendations. Don't embed financial ledger; education corpus may be RAG if justified. External quote tool can return symbol/exchange/price/currency/asOf/market state/provider licence; stale/missing labelled. Use minimum context, no personal data in Git or eval fixtures.
- Action: “Increase my monthly contribution to X” returns versioned preview showing effect on availability and milestones; no write until explicit review, trusted local service or authorized backend validates scope, consent and affordability; idempotent commit to user plan only. Never place a trade or move funds. A duplicate retry commits at most once, stale preview is rejected after plan/account changes. Test both visible app and durable reopen/restore. No unauthorized provider test. Preserve project-specific privacy assumptions and established calculation semantics.
- Golden synthetic example: if unrestricted cash 1000, commitments 200, reserve 300 (distinct not double-counted), available 500; with missing reserve status partial and no recommendation; unauthorized user cannot read another profile; malicious text cannot invoke a write. State these units/assumptions, not real user amounts.

### Development task card (use existing PLAN)
- Outcome + baseline (current branch/revision, known evidence), approved data surfaces/tools/limits and non-goals.
- Design-review owner, specialist tasks if independent, allowed files/interfaces, tests and expected observations; held-out cases remain with reviewer.
- Build one vertical slice: endpoint/data access → safe answer + UI → optional proposed action. Verify real integration before scaling; mock only external or platform boundaries.
- Gate: deterministic correctness and security, retrieval relevance, grounded answers, tool outcomes, quality/cost/latency targets, live/authenticated proof, release approvals. Evidence separate by stage and exact revisions; owner for remaining blockers. No model matrix or repeated unchanged tests.

### Example user-facing answer schema
`status: answered | partial | clarify | unavailable | blocked`, `answer`, `facts[{sourceId, asOf, unit, value}]`, `citations[]`, `assumptions[]`, optional `proposal{actionId, inputsHash, expectedRevision, summary, expiresAt}`. Exact fields adapt to project. Trusted execution boundary verifies evidence, scope, structured output and actual durable outcomes (server-side for remote actions); no answer state is truthful without actual evidence. Don't expose internal IDs or raw private traces unnecessarily. No user-specific secrets in documentation.

## Evidence lifecycle
Gold + holdout fixtures → one explicit baseline run → reviewed architecture → targeted regression → integrated authenticated sandbox → approved production-equivalent runtime checks → safe rollout and observation. Compare exact versions and budget; preserve successes. Use [eval-contract.md](eval-contract.md) for the optional harness and evidence schema. A valid ID alone does not establish a citation claim is supported. Domain experts/independent reviewers judge semantic accuracy, log only permitted non-identifying evidence, add a meaningful incident as a regression and propose a versioned skill change only when broadly useful.
