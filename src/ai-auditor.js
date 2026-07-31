/**
 * El resultado representa la SALIDA de un agente multimodal sugerente.
 * No bloquea entregas. Cada sugerencia debe citar evidencia recolectada antes.
 *
 * Para conectar Gemini de verdad, esta función recibiría capturas y el bundle de
 * evidencia, llamaría al proveedor desde un workflow manual y validaría su JSON.
 */
export function runSuggestiveAudit(evidence) {
  return {
    agent: 'suggestive-ux-auditor',
    authority: 'suggest-only',
    findings: [
      {
        id: 'ux-status-after-input',
        severity: 'recommendation',
        confidence: 'high',
        claim: 'Mostrar una explicación del estado antes de habilitar Procesar reduce ambigüedad.',
        evidence: 'El control "Procesar" está visible y deshabilitado; no existen errores de consola.',
        nextStep: 'Convertir la recomendación aceptada en una prueba de regresión.',
      },
    ],
    perspectivesReviewed: evidence.measuredEvidence.perspectives,
  };
}
