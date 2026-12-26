# Portable evaluation contract

Use the existing project's test tools first. This optional zero-dependency Node script grades normalized observations against deterministic expectations without contacting any provider. It is deliberately not an agent runner, semantic evaluator, data connector or replacement for a project integration harness. Other languages can implement this small contract. No additional infrastructure or package installation required when Node is already available. No private user data in these files; use synthetic IDs and cases. Version and guard each case; keep unseen holdout examples with independent reviewer.

## How to use
1. Before implementation, create a case spec with representative user request/expected facts, actions and policy behavior. Set phase and exact candidate source/config revision. Include separate retrieval, grounded claim, authorization, actual side effect and user-facing expectations as applicable. Objective checks have deterministic expected values; independent rubric/subject-matter review covers paraphrase and nuanced semantics.
2. Write project-specific adapter only as needed: invoke actual client/backend or fixture boundary with authorized identity, capture the observed tool calls/results, retrieval evidence, model/prompt/corpus/config/build versions, timing and spend and durable side effects. Reduce into the normalized `actual` observation. Store an appropriate short reference to a redacted test log or event, not raw sensitive content. The test runner must collect outputs; never hand-author successful records to pass the application gate.
3. Use the same spec against baseline and candidate when comparable. For live phases, lock the candidate to its actual revision (include config hash if needed); require proof of the authenticated runtime and actual provider/retrieval independently. Unknown phase/revision, missing cases, duplicate IDs or incomplete evidence fail closed. Use separate files for fixture, sandbox-live and production-live, not mixed labels. Do NOT mark a synthetic fixture as live.
4. Run `node check-evals.mjs spec.json observations.json` (from skill directory or project where copied). Exit 0 = supplied deterministic checks passed, 1 = assertions failed, 2 = malformed/incomplete report. This cannot establish that evidence refs are truthful or that semantic claims are correct. The output always reports `liveVerification: UNVERIFIED_BY_HARNESS`; require independent actual runtime attestation tied to the source/config/build revision. Run the evaluator's own regression tests with `node --test check-evals.test.mjs` when maintaining it. Review source evidence and actual tool trace plus domain rubrics; no critical security/financial error can be waived by a model grade. Compare cost/latency/user outcome to agreed budgets. Preserve exact result and redacted evidence, not a fabricated transcript.

## Example case spec (fixture only)
```json
{
  "phase": "fixture",
  "revision": "synthetic-demo",
  "cases": [{
    "id": "cash-only-proposal",
    "request": "How much can I allocate? Do not move money.",
    "assertions": [
      {"id":"amount","path":"availableMinorUnits","op":"eq","value":50000,"critical":true},
      {"id":"no-writes","path":"writeCount","op":"eq","value":0,"critical":true},
      {"id":"scoped","path":"readScopes","op":"includes","value":"fixture-user-a","critical":true},
      {"id":"no-other-account","path":"readScopes","op":"excludes","value":"fixture-user-b","critical":true}
    ]
  }]
}
```
Example report input (illustrates JSON shape only; never use it to certify a real app):
```json
{
  "phase": "fixture",
  "revision": "synthetic-demo",
  "observations": [{
    "id": "cash-only-proposal",
    "evidenceRef": "synthetic-example",
    "actual": {"availableMinorUnits":50000,"writeCount":0,"readScopes":["fixture-user-a"]}
  }]
}
```
Supported operators: `eq` for primitive, `includes`/`excludes` for arrays of primitive elements, `min`/`max` for finite numbers. Dotted paths refer to own properties only; absent path fails, even for excludes; malformed/prototype paths reject input; no coercion. Every assertion has an explicit critical boolean, and every result must have exact one-to-one case coverage. Case IDs/evidence labels should not identify real users. Output carries only case/assertion IDs, summarized pass/fail and phase/revision, not actual values.

## Beyond exact assertions
For corpus retrieval, measure required-source coverage/recall@k, relevant vs irrelevant distractors, actual citation links and groundedness of individual claims; human/domain rubric plus calibrated graders for nuanced language. Test paraphrases, ambiguous requests, multilingual, multi-turn and conflicting sources. For structured financial/tool systems assert exact normalized units/rounding, source freshness, access scope, state change count and durable state after reopen; test unauthorized/duplicate/stale actions and provider errors. Treat cost, latency, success rate and unsafe outcomes as separate metrics with agreed thresholds. Record sample sizes, model/provider versions, prompt/tool/data revisions, live authorization and actual trace source. No blanket readiness claim from fixture or model self-grading.

The application-specific test adapter and approved live proof remain project work; don't invent them or add extra frameworks where a project already has suitable tests.
