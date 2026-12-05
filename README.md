w# TaskFlow

Proyecto final de Programación III (ITLA). TaskFlow es una aplicación web para organizar tareas, con inicio de sesión, y está probada de punta a punta con Selenium WebDriver en JavaScript.

## Entregables

| Entregable | Enlace |
|---|---|
| Tablero Scrum (Jira) | https://arquableactor.atlassian.net/jira/software/projects/PF/boards/3?filter=&groupBy=none&atlOrigin=eyJpIjoiY2M4NDNlOGIyZjA2NDc0ZWE0YzViZDkwOGJlMDY2ZjkiLCJwIjoiaiJ9 |
| Reporte de pruebas | [reports/reporte-pruebas.html](reports/reporte-pruebas.html) |
| Plan de pruebas | [docs/plan-de-pruebas.md](docs/plan-de-pruebas.md) |
| Casos de prueba | [docs/casos-de-prueba.md](docs/casos-de-prueba.md) |
| Matriz de trazabilidad | [docs/matriz-trazabilidad.md](docs/matriz-trazabilidad.md) |

Para ver el reporte hay que descargar el archivo y abrirlo en el navegador. Trae el resultado de cada caso y la captura de pantalla de cómo terminó.

## Qué se prueba

30 casos automatizados de inicio y cierre de sesión, manejo de tareas, filtros, búsqueda, prioridades, contadores y respaldo en JSON. Lo que hace cada caso está en [docs/casos-de-prueba.md](docs/casos-de-prueba.md).

## Cómo ejecutar

Se necesita Node.js 20.19 o más nuevo y Google Chrome. La primera vez, Selenium descarga solo el ChromeDriver que corresponde.

```bash
npm install
npm run test:e2e              # los 30 casos; genera reports/reporte-pruebas.html
HEADLESS=1 npm run test:e2e   # igual, sin abrir ventanas
npm run test:demo             # en cámara lenta, para ver cada paso
npm test                      # pruebas unitarias
npm run dev                   # la app en http://localhost:3000
```

Las pruebas levantan la app solas en el puerto 3100, y cada caso abre un Chrome limpio.

Usuario de prueba: `admin`, contraseña `TaskFlow2026`.

## Estructura

```
app/              index.html, login.html, estilos.css, server.js
  js/             sesion, reglas, fechas, almacen, respaldo, vista, tablero, login
tests/
  specs/          pruebas E2E con Selenium
  paginas/        Page Objects: PaginaLogin y PaginaTablero
  soporte/        ganchos de Mocha y ajustes
  unitarias/      pruebas de la lógica con node:test
reports/          reporte HTML con las capturas
docs/             plan de pruebas, casos y matriz
```
