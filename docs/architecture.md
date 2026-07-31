# Arquitectura de autoridad

```text
Cambio de código
       |
       v
Gate restrictivo ------------------------> aprueba o rechaza la salida
       ^
       | incorpora reglas verificadas
       |
Auditor de IA ---> hipótesis con evidencia ---> revisión técnica
Explorador IA ---> casos de prueba ----------> prueba de regresión
```

La separación es deliberada: un agente sugerente nunca obtiene autoridad de
bloqueo por el solo hecho de producir una respuesta. El gate solo ejecuta reglas
deterministas, repetibles y revisables.
