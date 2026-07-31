import fixture from '../fixtures/tool-contract.json' with { type: 'json' };

/**
 * En el sistema real esta información la recolecta la automatización del navegador.
 * En este laboratorio se entrega una fixture pública para que cualquiera pueda
 * reproducir el flujo sin una clave, un navegador remoto ni consumo de API.
 */
export function collectMeasuredEvidence() {
  return structuredClone(fixture);
}

export function validateRestrictiveRules(evidence) {
  const failures = [];
  const processButton = evidence.measuredEvidence.controls.find(
    (control) => control.label === 'Procesar',
  );

  if (!processButton?.disabled) {
    failures.push('El botón Procesar debe iniciar deshabilitado sin una entrada válida.');
  }
  if (evidence.measuredEvidence.network.unexpectedOutboundRequests !== 0) {
    failures.push('Se detectó tráfico saliente inesperado.');
  }
  if (evidence.measuredEvidence.console.errors !== 0) {
    failures.push('Se detectaron errores de consola.');
  }
  for (const item of evidence.measuredEvidence.contrast) {
    if (!item.passesAA) failures.push(`Contraste insuficiente en ${item.selector}.`);
  }

  return { passed: failures.length === 0, failures };
}
