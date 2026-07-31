import test from 'node:test';
import assert from 'node:assert/strict';
import { collectMeasuredEvidence, validateRestrictiveRules } from '../src/evidence.js';
import { runSuggestiveAudit } from '../src/ai-auditor.js';
import { runExplorer } from '../src/explorer.js';

test('el gate restrictivo aprueba solo evidencia que cumple reglas verificables', () => {
  const result = validateRestrictiveRules(collectMeasuredEvidence());
  assert.equal(result.passed, true);
  assert.deepEqual(result.failures, []);
});

test('cada sugerencia del auditor contiene evidencia y no tiene autoridad de bloqueo', () => {
  const audit = runSuggestiveAudit(collectMeasuredEvidence());
  assert.equal(audit.authority, 'suggest-only');
  assert.ok(audit.findings.every((finding) => finding.evidence.length > 0));
});

test('el explorador produce hipótesis falsables que pueden convertirse en reglas', () => {
  const explorer = runExplorer(collectMeasuredEvidence());
  assert.equal(explorer.authority, 'propose-tests');
  assert.ok(explorer.proposedCases.every((item) => item.hypothesis && item.verification));
});
