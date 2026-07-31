export function runExplorer(evidence) {
  return {
    agent: 'test-explorer',
    authority: 'propose-tests',
    contract: evidence.contract,
    proposedCases: [
      {
        category: 'promise',
        name: 'No exfiltra el archivo',
        hypothesis: 'El flujo no genera solicitudes salientes inesperadas al procesar un archivo.',
        verification: 'Interceptar solicitudes y exigir cero destinos no permitidos.',
      },
      {
        category: 'validation',
        name: 'El botón refleja el estado de la entrada',
        hypothesis: 'Procesar permanece deshabilitado hasta recibir una entrada válida.',
        verification: 'Cargar una fixture inválida y comprobar que el botón continúa deshabilitado.',
      },
    ],
  };
}
