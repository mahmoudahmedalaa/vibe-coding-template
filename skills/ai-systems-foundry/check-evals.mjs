// Optional zero-dependency deterministic grader. Does not call models or providers.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const own = (o, k) => o !== null && typeof o === "object" && Object.hasOwn(o, k);
const plain = o => o !== null && typeof o === "object" && !Array.isArray(o);
const nonempty = s => typeof s === "string" && s.trim().length > 0;
const phases = new Set(["fixture", "sandbox-live", "production-live"]);
const ops = new Set(["eq", "includes", "excludes", "min", "max"]);
const primitive = v => v === null || ["string", "boolean", "number"].includes(typeof v);
function validPath(path) {
  return nonempty(path) && path.split(".").every(p => /^[A-Za-z0-9_-]+$/.test(p) &&
    !["__proto__", "prototype", "constructor"].includes(p));
}
function readPath(obj, path) {
  if (!validPath(path)) return { found: false };
  for (const key of path.split(".")) {
    if (!own(obj, key)) return { found: false };
    obj = obj[key];
  }
  return { found: true, value: obj };
}
function check(actual, rule) {
  const result = readPath(actual, rule.path);
  if (!result.found) return false;
  const v = result.value, e = rule.value;
  switch (rule.op) {
    case "eq": return primitive(v) && primitive(e) && v === e;
    case "includes": return Array.isArray(v) && v.every(primitive) && v.includes(e);
    case "excludes": return Array.isArray(v) && v.every(primitive) && !v.includes(e);
    case "min": return Number.isFinite(v) && Number.isFinite(e) && v >= e;
    case "max": return Number.isFinite(v) && Number.isFinite(e) && v <= e;
    default: return false;
  }
}
function unique(rows, label) {
  if (!Array.isArray(rows) || !rows.length) throw Error(label + " must be nonempty");
  const map = new Map();
  for (const row of rows) {
    if (!plain(row) || !nonempty(row.id) || map.has(row.id)) throw Error("Invalid/duplicate " + label + " ID");
    map.set(row.id, row);
  }
  return map;
}
export function evaluate(spec, report) {
  if (!plain(spec) || !plain(report) || !nonempty(spec.revision) || spec.revision !== report.revision ||
      !phases.has(spec.phase) || report.phase !== spec.phase) throw Error("Revision or phase mismatch");
  const cases = unique(spec.cases, "case");
  const observations = unique(report.observations, "observation");
  if (cases.size !== observations.size || [...observations.keys()].some(id => !cases.has(id))) throw Error("Case coverage mismatch");
  const results = [];
  for (const [id, row] of cases) {
    const observation = observations.get(id);
    if (!observation || !plain(observation.actual) || !nonempty(observation.evidenceRef)) throw Error("Missing observation/evidence reference for " + id);
    const assertions = unique(row.assertions, "assertion");
    const failures = [];
    for (const [assertionId, rule] of assertions) {
      if (!validPath(rule.path) || !ops.has(rule.op) || !own(rule, "value") ||
          !primitive(rule.value) || (typeof rule.value === "number" && !Number.isFinite(rule.value)) ||
          (["min", "max"].includes(rule.op) && !Number.isFinite(rule.value)) ||
          typeof rule.critical !== "boolean") throw Error("Invalid assertion " + assertionId);
      if (!check(observation.actual, rule)) failures.push({ id: assertionId, critical: rule.critical });
    }
    results.push({ id, passed: failures.length === 0, failures });
  }
  const failed = results.filter(x => !x.passed).length;
  const criticalFailures = results.reduce((n, x) => n + x.failures.filter(f => f.critical).length, 0);
  // No raw user values in output. All evidence references are checked separately by the reviewer.
  return { phase: report.phase, revision: report.revision, total: results.length, passed: results.length - failed,
    failed, criticalFailures, passedAssertions: failed === 0, liveVerification: "UNVERIFIED_BY_HARNESS", results,
    disclaimer: "Deterministic assertions only. Phase and evidence are supplied by the adapter; independently verify real traces and semantic claims." };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length !== 4) throw Error("Usage: node check-evals.mjs spec.json observations.json");
    const result = evaluate(...process.argv.slice(2).map(file => JSON.parse(readFileSync(file, "utf8"))));
    console.log(JSON.stringify(result, null, 2));
    if (!result.passedAssertions) process.exitCode = 1;
  } catch (e) { console.error("Evaluation input invalid: " + e.message); process.exitCode = 2; }
}
