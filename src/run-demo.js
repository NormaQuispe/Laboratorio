import fs from 'node:fs';
import { collectMeasuredEvidence, validateRestrictiveRules } from './evidence.js';
import { runSuggestiveAudit } from './ai-auditor.js';
import { runExplorer } from './explorer.js';

const evidence = collectMeasuredEvidence();
const restrictiveGate = validateRestrictiveRules(evidence);
const audit = runSuggestiveAudit(evidence);
const explorer = runExplorer(evidence);
const report = {
  generatedAt: new Date().toISOString(),
  disclaimer: 'Demo local sin llamada a API, sin clave y sin workflow remoto.',
  restrictiveGate,
  audit,
  explorer,
};

fs.writeFileSync('evidence/demo-report.json', `${JSON.stringify(report, null, 2)}\n`);
console.log(`Gate restrictivo: ${restrictiveGate.passed ? 'APROBADO' : 'RECHAZADO'}`);
console.log(`Sugerencias de IA: ${audit.findings.length}`);
console.log(`Pruebas propuestas: ${explorer.proposedCases.length}`);
console.log('Evidencia actualizada: evidence/demo-report.json');
