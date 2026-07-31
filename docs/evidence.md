# Cómo verificar este laboratorio sin coste

No necesitas una clave de API ni una cuenta de proveedor de IA.

1. Instala Node.js 20 o superior.
2. Ejecuta `npm test`.
3. Ejecuta `npm run demo`.
4. Abre `evidence/demo-report.json`.

La prueba demuestra tres propiedades:

- El gate restrictivo toma una decisión basada en reglas medibles.
- El auditor solo entrega sugerencias que citan evidencia.
- El explorador entrega hipótesis falsables para convertirse en regresiones.

Los workflows del repositorio se declaran solo con `workflow_dispatch`, por lo
que no consumen minutos automáticamente. Las acciones manuales requieren que el
propietario del repositorio las ejecute.
