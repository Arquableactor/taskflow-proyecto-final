# Plan de pruebas

TaskFlow es una aplicación web para manejar tareas con inicio de sesión. Está hecha con HTML, CSS y JavaScript, sin frameworks. Las tareas se guardan en `localStorage` y la sesión en `sessionStorage`. La sirve un servidor pequeño en Node (`app/server.js`) que solo usa módulos que ya trae Node.

Documentos relacionados: [historias de usuario en Jira](https://arquableactor.atlassian.net/jira/software/projects/PF/boards/3), [casos de prueba](casos-de-prueba.md) y [matriz de trazabilidad](matriz-trazabilidad.md).

## 1. Requerimientos

### Funcionales

| Id | Requerimiento | Historia |
|---|---|---|
| RF-01 | Iniciar sesión con usuario y contraseña. Ninguno puede estar vacío, el usuario tiene máximo 30 caracteres y la contraseña 64. Solo entra `admin` / `TaskFlow2026`. | HU-01 |
| RF-02 | Sin sesión, `index.html` manda a `login.html` antes de mostrar nada. | HU-02 |
| RF-03 | "Cerrar sesión" borra la sesión y vuelve al login sin borrar las tareas. | HU-02 |
| RF-04 | Crear una tarea con título obligatorio (máximo 100), descripción opcional (máximo 500), fecha opcional que exista y prioridad. | HU-03 |
| RF-05 | Marcar y desmarcar una tarea como completada. | HU-04 |
| RF-06 | Filtrar la lista por estado (todas, pendientes, completadas) y avisar cuando un filtro no tiene tareas. | HU-04 |
| RF-07 | Buscar por título o descripción mientras se escribe, sin importar mayúsculas ni acentos. | HU-05 |
| RF-08 | Editar una tarea con las mismas validaciones de crear, o cancelar la edición. | HU-06 |
| RF-09 | Eliminar una tarea después de confirmar. | HU-07 |
| RF-10 | Prioridad alta, media o baja (media por defecto). La lista se ordena de alta a baja y en empate conserva su orden. | HU-08 |
| RF-11 | Mostrar total, pendientes, completadas y porcentaje de avance redondeado hacia abajo. | HU-09 |
| RF-12 | Exportar las tareas al archivo `taskflow-tareas.json`. | HU-10 |
| RF-13 | Importar tareas desde un JSON. Se descartan las inválidas o repetidas y se pide confirmación antes de reemplazar. | HU-10 |

### No funcionales

| Id | Requerimiento | Historia |
|---|---|---|
| RNF-01 | Las tareas siguen ahí al recargar o al cerrar sesión (`localStorage`, clave `taskflow:tareas`). La sesión dura lo que dura la pestaña (`sessionStorage`, clave `taskflow:sesion`). | HU-02, HU-05 |
| RNF-02 | El texto que escribe el usuario se escapa antes de ponerlo en la página (`escapar` en `vista.js`), y el archivo importado se lee con `JSON.parse`, nunca con `eval`. | HU-03, HU-10 |
| RNF-03 | No se leen archivos de más de 1.000.000 bytes, para que la página no se congele, y un archivo sin tareas válidas no borra lo guardado. | HU-10 |
| RNF-04 | Una tarea guardada sin prioridad o con una prioridad desconocida se trata como media y no rompe la lista. | HU-08 |
| RNF-05 | Las fechas se guardan como texto `AAAA-MM-DD` y se muestran como "15 dic 2026", sin correrse un día por la zona horaria. | HU-03, HU-06 |
| RNF-06 | Los errores salen en español al lado de su campo y el cursor va al primer campo con error. El filtro activo se indica con `aria-pressed` y los mensajes usan `role="alert"` o `role="status"`. | HU-01, HU-04 |
| RNF-07 | La app no usa frameworks ni paquetes externos. En `package.json` solo hay `devDependencies`, que son las herramientas de prueba. | Todas |

## 2. Criterios para aceptar o rechazar una ejecución

Una ejecución de las pruebas se acepta cuando:

1. `npm run test:e2e` termina con los 30 casos en verde y `npm test` con las 37 pruebas unitarias en verde.
2. El reporte `reports/reporte-pruebas.html` salió de esa misma ejecución y trae la captura de los 30 casos.
3. Cada caso revisa algo concreto de la pantalla: un texto, el orden de la lista, un contador, la URL o lo guardado en el navegador.
4. Nadie tuvo que tocar nada durante la ejecución: los diálogos y la selección de archivos los hace Selenium.
5. Una historia corrida sola (`npx mocha --grep "HU-08"`) da el mismo resultado que dentro de la suite completa.

Una ejecución se rechaza cuando:

1. Un caso falla y al repetirlo pasa sin haber cambiado nada. Se rechaza aunque la repetición salga bien, y se investiga el caso.
2. El reporte es más viejo que el último cambio en `app/` o en `tests/`.
3. Se cambió lo que espera una prueba para que pase, sin cambiar antes el criterio de la historia.
4. Falla el entorno: Chrome no abre, el puerto 3100 está ocupado o ChromeDriver no corresponde con Chrome. Esa ejecución se anula y se repite, y no se cuenta como error de la app.
5. Algún spec usa selectores directamente en vez de los Page Objects, o alguna prueba se grabó con Selenium IDE.

## 3. Herramientas

| Herramienta | Para qué se usa | Por qué |
|---|---|---|
| Selenium WebDriver 4 | Maneja un Chrome real en los 30 casos. | La materia pide Selenium WebDriver escrito en código, y Selenium IDE está penalizado. Además controla el navegador de verdad, así que se pueden probar el `confirm()` al borrar e importar, el selector de archivos (se le pasa la ruta con `sendKeys`) y la descarga real del JSON. Se programa en JavaScript, el mismo lenguaje de la app. |
| Mocha | Corre los specs. | Tiene ganchos globales (`mochaGlobalSetup` y `mochaHooks`): con ellos el servidor se levanta una sola vez y cada caso abre un Chrome nuevo, todo desde `tests/soporte/ganchos.js`. Lee módulos ES sin configurar nada y corre los casos uno detrás de otro, que es lo que hace falta con un navegador por caso y un solo puerto. Jest necesita `--experimental-vm-modules` para ESM y por defecto reparte los archivos en procesos paralelos. |
| Chai | Aserciones. | `deep.equal` revisa el orden exacto de la lista, que importa en HU-08, y `members` compara sin orden donde no importa (HU-04, HU-05). |
| mochawesome | Reporte HTML. | Con `inline=true` sale un solo archivo que se abre sin internet y se puede subir al repositorio. Con `addContext` se mete la captura de cada caso dentro del reporte, y al lado de cada resultado muestra el código de la prueba. |
| Page Object Model | `PaginaLogin` y `PaginaTablero` son lo único que conoce el HTML. | Los 30 casos usan las mismas acciones (`entrarComoAdmin`, `crear`, `completar`, `importar`...). Si cambia un id se arregla en un solo archivo, y los specs se leen casi igual que los pasos del caso de prueba. |
| node:test | 37 pruebas unitarias en `tests/unitarias/`. | Viene con Node, así que no agrega dependencias. Prueba en milisegundos la lógica (validación, fechas, orden, búsqueda, importación) con combinaciones que en el navegador serían lentas. |

## 4. Cronograma

Las fechas se llenan en el documento final.

Pruebas automatizadas:

| Actividad | Alcance | Comando | Fecha |
|---|---|---|---|
| Pruebas unitarias | 37 pruebas de lógica | `npm test` | [FECHA-1] |
| E2E sprint 1 | HU-01 a HU-05 (CP-01 a CP-15) | `npx mocha --grep "HU-0[1-5]"` | [FECHA-2] |
| E2E sprint 2 | HU-06 a HU-10 (CP-16 a CP-30) | `npx mocha --grep "HU-(0[6-9]\|10)"` | [FECHA-3] |
| Regresión completa y reporte final | 30 casos y 37 unitarias | `npm test` y `npm run test:e2e` | [FECHA-4] |

Pruebas manuales:

| Actividad | Alcance | Fecha |
|---|---|---|
| Revisar los criterios con el Product Owner | 10 historias | [FECHA-5] |
| Prueba exploratoria | Diseño, textos y ventana angosta | [FECHA-6] |
| Recorrido con teclado | Login y tablero usando solo Tab, Enter y Espacio | [FECHA-7] |
| Revisión del reporte | Que tenga 30 casos y 30 capturas y que cuadre con `casos-de-prueba.md` | [FECHA-8] |

## 5. Plantilla de caso de prueba

| Campo | Qué va |
|---|---|
| Id | CP-NN, seguido y sin saltos |
| Historia | HU-NN y nombre |
| Tipo | Camino feliz, Negativa o Límites |
| Script | Spec que lo automatiza |
| Precondiciones | Cómo debe estar el sistema antes de empezar |
| Pasos | Lo que se hace, en orden |
| Datos de prueba | Los valores exactos que se usan |
| Resultado esperado | Lo que debe verse al final, con los textos exactos |
| Resultado obtenido | Lo que pasó al ejecutarlo |
| Estado | Aprobado, Fallido o Bloqueado |
| Responsable | Quién lo ejecuta y lo mantiene |

## 6. Equipo de pruebas

Este equipo es propuesto. El proyecto es individual y todos los roles los hace [PENDIENTE: nombre del estudiante].

| Rol | Qué hace |
|---|---|
| Product Owner | Escribe y prioriza las historias en Jira, aprueba sus criterios y da una historia por terminada cuando pasan sus tres casos. |
| Scrum Master | Organiza los sprints y las reuniones, mantiene el tablero al día y resuelve los bloqueos. |
| Líder de pruebas | Mantiene este plan y la matriz, y decide si una ejecución se acepta o se rechaza (sección 2). |
| Automatizador | Escribe los specs y los Page Objects, corre la suite y sube el reporte a `reports/`. |
| Tester manual | Hace las pruebas manuales de la sección 4 y registra los defectos en Jira. |
| Desarrollador | Corrige los defectos y mantiene en verde las pruebas unitarias. |

## 7. Plan de automatización

Qué se automatiza:

- Los 30 casos E2E, tres por historia: camino feliz, negativa y límites.
- 37 pruebas unitarias de `sesion`, `reglas`, `fechas`, `almacen`, `respaldo` y `vista`.

Qué queda manual y por qué:

| Prueba | Por qué es manual |
|---|---|
| Revisión del diseño | Selenium revisa textos y estados, pero no puede decir si algo se ve bien. |
| Teclado y lector de pantalla | Las pruebas revisan atributos como `aria-pressed`, pero cómo se siente usarlo lo tiene que ver una persona. |
| Revisión del reporte | El reporte es la evidencia y lo debe revisar alguien distinto de quien lo generó. |
| Aprobar las historias | Es una decisión del Product Owner, no una comprobación técnica. |

Datos de prueba:

- Cada spec tiene sus propios datos con nombres de tareas normales (por ejemplo "Pagar la inscripción"). Ningún caso usa datos que dejó otro.
- Los límites se arman en el código con `repeat` y `padEnd` para que se vea el tamaño: `'u'.repeat(30)`, `'A'.repeat(100)` y un archivo de exactamente 1.000.000 bytes.
- CP-23 necesita una tarea con una prioridad que el formulario no permite. Para eso `PaginaTablero.cargarEnAlmacen` la escribe directo en `localStorage` y recarga la página.
- Los archivos para importar se crean en una carpeta temporal que se hace al empezar la ejecución y se borra al terminar. Esa misma carpeta recibe la descarga de "Exportar JSON".

Aislamiento:

- Cada caso abre un Chrome con perfil nuevo, así que `localStorage` y `sessionStorage` empiezan vacíos y el orden de los casos no importa.
- Al terminar cada caso se toma la captura, se agrega al reporte y se cierra el navegador aunque el caso haya fallado.
- El servidor se levanta una vez por ejecución en el puerto 3100 (se cambia con `PUERTO_PRUEBAS`).
- ChromeDriver arranca con `LANG=es_ES.UTF-8` para que el campo de fecha pida dd/mm/aaaa aunque el sistema esté en otro idioma.

Cómo se ejecuta:

| Comando | Qué hace |
|---|---|
| `npm test` | Pruebas unitarias |
| `npm run test:e2e` | Los 30 casos con el navegador visible; genera el reporte |
| `HEADLESS=1 npm run test:e2e` | Lo mismo sin abrir ventanas |
| `npm run test:demo` | Los 30 casos en cámara lenta: 0,7 s entre acciones y 2 s al final de cada caso |
| `npx mocha --grep "HU-10"` | Una sola historia (también reescribe el reporte) |

Cada caso tiene 30 s de límite (120 s en cámara lenta) y las esperas de elementos son de 5 s.
