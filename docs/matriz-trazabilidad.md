# Matriz de trazabilidad

Une cada requerimiento del [plan de pruebas](plan-de-pruebas.md) con su historia, los casos que lo prueban y el resultado. Los resultados E2E salen de [`reports/reporte-pruebas.html`](../reports/reporte-pruebas.html) y los unitarios de `npm test` (37 de 37).

## Requerimiento, historia, casos y resultado

| Requerimiento | Historia | Casos E2E | Pruebas unitarias | Resultado |
|---|---|---|---|---|
| RF-01 Iniciar sesión | HU-01 | CP-01, CP-02, CP-03 | `sesion.test.js` | Aprobado |
| RF-02 Tablero protegido | HU-02 | CP-05 | — | Aprobado |
| RF-03 Cerrar sesión | HU-02 | CP-04, CP-06 | `sesion.test.js` | Aprobado |
| RF-04 Crear tarea | HU-03 | CP-07, CP-08, CP-09 | `reglas.test.js`, `fechas.test.js` | Aprobado |
| RF-05 Completar tarea | HU-04 | CP-10, CP-12 | — | Aprobado |
| RF-06 Filtrar por estado | HU-04 | CP-10, CP-11, CP-12 | `reglas.test.js`, `vista.test.js` | Aprobado |
| RF-07 Buscar | HU-05 | CP-13, CP-14, CP-15 | `reglas.test.js` | Aprobado |
| RF-08 Editar tarea | HU-06 | CP-16, CP-17, CP-18 | — | Aprobado, menos "Cancelar" (ver abajo) |
| RF-09 Eliminar tarea | HU-07 | CP-19, CP-20, CP-21 | — | Aprobado |
| RF-10 Prioridad y orden | HU-08 | CP-22, CP-23, CP-24 | `reglas.test.js` | Aprobado |
| RF-11 Contadores y avance | HU-09 | CP-25, CP-26, CP-27 | `reglas.test.js` | Aprobado |
| RF-12 Exportar | HU-10 | CP-28 | `respaldo.test.js` | Aprobado |
| RF-13 Importar | HU-10 | CP-28, CP-29, CP-30 | `respaldo.test.js` | Aprobado |
| RNF-01 Persistencia | HU-02, HU-05 | CP-06, CP-13 | `almacen.test.js` | Aprobado |
| RNF-02 Contenido seguro | HU-03, HU-10 | — | `vista.test.js` ("escapa los caracteres especiales de HTML", "el texto del usuario no se convierte en HTML"), `respaldo.test.js` ("el módulo no usa eval ni Function") | Aprobado |
| RNF-03 Importación robusta | HU-10 | CP-29, CP-30 | `respaldo.test.js` ("rechaza una lista sin tareas válidas") | Aprobado |
| RNF-04 Datos viejos | HU-08 | CP-23 | `reglas.test.js`, `vista.test.js` ("sin prioridad válida la etiqueta dice media") | Aprobado |
| RNF-05 Fechas sin desfase | HU-03, HU-06 | CP-07, CP-18 | `fechas.test.js` | Aprobado |
| RNF-06 Usabilidad y accesibilidad | HU-01, HU-04 | CP-03, CP-10 | — | E2E aprobado; recorrido con teclado [PENDIENTE: resultado de la revisión manual] |
| RNF-07 Sin dependencias | Todas | — | — | Cumple (revisión de `package.json`) |

El botón "Cancelar" de la edición (RF-08) no tiene un caso E2E: los tres casos de HU-06 guardan o fallan por validación, pero ninguno cancela.

## Historia y casos

| Historia | Feliz | Negativa | Límites | Requerimientos | Resultado |
|---|---|---|---|---|---|
| HU-01 Iniciar sesión (PF-1) | CP-01 | CP-02 | CP-03 | RF-01, RNF-06 | 3/3 |
| HU-02 Cerrar sesión (PF-2) | CP-04 | CP-05 | CP-06 | RF-02, RF-03, RNF-01 | 3/3 |
| HU-03 Crear tarea (PF-3) | CP-07 | CP-08 | CP-09 | RF-04, RNF-02, RNF-05 | 3/3 |
| HU-04 Listar y filtrar por estado (PF-4) | CP-10 | CP-11 | CP-12 | RF-05, RF-06, RNF-06 | 3/3 |
| HU-05 Buscar por texto (PF-5) | CP-13 | CP-14 | CP-15 | RF-07, RNF-01 | 3/3 |
| HU-06 Editar tarea (PF-6) | CP-16 | CP-17 | CP-18 | RF-08, RNF-05 | 3/3 |
| HU-07 Eliminar tarea (PF-7) | CP-19 | CP-20 | CP-21 | RF-09 | 3/3 |
| HU-08 Priorizar tareas (PF-8) | CP-22 | CP-23 | CP-24 | RF-10, RNF-04 | 3/3 |
| HU-09 Ver avance y contadores (PF-9) | CP-25 | CP-26 | CP-27 | RF-11 | 3/3 |
| HU-10 Exportar e importar tareas (PF-10) | CP-28 | CP-29 | CP-30 | RF-12, RF-13, RNF-02, RNF-03 | 3/3 |
| Total | | | | 13 RF y 7 RNF | 30/30 |
