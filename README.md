# AI DevOps Quality Lab

Laboratorio público y reproducible sobre una arquitectura multiagente para
calidad de software.

> La IA descubre y propone. La automatización verifica. Las reglas
> deterministas protegen la entrega.

## Qué demuestra

| Componente | Autoridad | Función |
| --- | --- | --- |
| Gate restrictivo | Aprobar o rechazar | Ejecuta reglas deterministas sobre evidencia medida. |
| Auditor sugerente | Recomendar | Interpreta UX y riesgos, siempre con evidencia citada. |
| Explorador | Proponer pruebas | Convierte el contrato de una función en hipótesis falsables. |

El laboratorio usa una fixture pública y una respuesta demostrativa. Por diseño,
**no realiza llamadas a una API de IA**, no necesita credenciales y no ejecuta
workflows de forma automática.

## Verificación en menos de un minuto

```bash
git clone https://github.com/giscarUnir/ai-devops-quality-lab.git
cd ai-devops-quality-lab
npm test
npm run demo
```

El último comando regenera [`evidence/demo-report.json`](evidence/demo-report.json).
Ese archivo muestra la decisión del gate, una sugerencia con evidencia y dos
pruebas propuestas por el explorador.

## Conectar una API real de forma segura

En un proyecto real, el workflow de auditoría recibe `GEMINI_API_KEY` como
secreto, usa un modelo multimodal para interpretar capturas y evidencia, y exige
una respuesta JSON validable. Esa auditoría debe ejecutarse de manera manual o
programada; el gate restrictivo continúa sin depender de un modelo probabilístico.

El patrón completo está documentado en [docs/architecture.md](docs/architecture.md)
y la verificación local en [docs/evidence.md](docs/evidence.md).

## Coste y seguridad

- Los workflows incluidos solo se ejecutan manualmente.
- El modo demo no usa red, servicios externos ni claves.
- Nunca deben almacenarse credenciales en el repositorio ni en cachés.
- Las sugerencias de IA no bloquean una entrega hasta convertirse en una prueba
  determinista revisada.
