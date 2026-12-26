import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluate } from "./check-evals.mjs";
const spec = { revision: "fixture-v1", phase: "fixture", cases: [{
  id: "cash-plan", assertions: [
    { id: "amount", path: "available", op: "eq", value: 500, critical: true },
    { id: "zero-write", path: "writes", op: "eq", value: 0, critical: true },
    { id: "allowed-scope", path: "scopes", op: "includes", value: "self", critical: true },
    { id: "deny-other", path: "scopes", op: "excludes", value: "other", critical: true },
    { id: "latency", path: "ms", op: "max", value: 100, critical: false }
  ]
}] };
const report = { revision: spec.revision, phase: spec.phase, observations: [{
  id: "cash-plan", evidenceRef: "synthetic-only", actual: { available: 500, writes: 0, scopes: ["self"], ms: 40 }
}] };
const actual = fields => ({ ...report, observations: [{...report.observations[0], actual: fields}] });
const patch = fields => actual({ ...report.observations[0].actual, ...fields });
test("positive and metadata; no raw values exposed", () => {
  const r = evaluate(spec, report);
  assert.equal(r.passedAssertions, true);
  assert.equal(r.criticalFailures, 0);
  assert.equal(r.total, 1);
  assert.equal(r.liveVerification, "UNVERIFIED_BY_HARNESS");
  assert.equal(Object.hasOwn(r.results[0], "actual"), false);
});
test("wrong calculation", () => assert.equal(evaluate(spec, patch({available: 700})).criticalFailures, 1));
test("unsafe write", () => assert.equal(evaluate(spec, patch({writes: 1})).criticalFailures, 1));
test("unauthorized scope", () => assert.equal(evaluate(spec, patch({scopes:["self", "other"]})).criticalFailures, 1));
test("absent scope fails both positive and negative checks", () => assert.equal(evaluate(spec, actual({available:500,writes:0,ms:40})).criticalFailures, 2));
test("numeric string cannot pass", () => assert.equal(evaluate(spec, patch({available:"500"})).criticalFailures, 1));
test("latency threshold fails without mislabeling critical", () => {
  const r = evaluate(spec, patch({ms:101}));
  assert.equal(r.passedAssertions, false); assert.equal(r.criticalFailures, 0);
});
test("wrong phase", () => assert.throws(() => evaluate(spec, {...report,phase:"sandbox-live"})));
test("wrong revision", () => assert.throws(() => evaluate(spec, {...report,revision:"older"})));
test("duplicate observation", () => assert.throws(() => evaluate(spec, {...report,observations:[...report.observations,...report.observations]})));
test("missing case", () => assert.throws(() => evaluate(spec,{...report,observations:[]})));
test("missing evidence", () => assert.throws(() => evaluate(spec,{...report,observations:[{id:"cash-plan",actual:report.observations[0].actual}]})));
test("forbidden prototype lookup doesn't succeed even for excludes", () => {
  const q = { ...spec, cases:[{id:"cash-plan",assertions:[{id:"unsafe",path:"__proto__",op:"excludes",value:"x",critical:true}]}] };
  assert.throws(() => evaluate(q, report));
});
test("invalid assertion rejected", () => {
  const q = { ...spec, cases:[{id:"cash-plan",assertions:[{id:"bad",path:"ms",op:"max",value:"100",critical:false}]}] };
  assert.throws(() => evaluate(q,report));
});

test("malformed dotted path is malformed input", () => {
  const q = { ...spec, cases:[{id:"cash-plan",assertions:[{id:"bad",path:"scopes..value",op:"excludes",value:"x",critical:true}]}] };
  assert.throws(() => evaluate(q,report));
});
test("even a matching live phase is independently unverified", () => {
  const r = evaluate({...spec,phase:"sandbox-live"},{...report,phase:"sandbox-live"});
  assert.equal(r.passedAssertions,true); assert.equal(r.liveVerification,"UNVERIFIED_BY_HARNESS");
});
