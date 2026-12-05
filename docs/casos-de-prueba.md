# Casos de prueba

Los 30 casos automatizados con la plantilla de la sección 5 del [plan de pruebas](plan-de-pruebas.md). Los pasos y los datos son los que ejecuta cada spec de `tests/specs/`, y el resultado obtenido es el de [`reports/reporte-pruebas.html`](../reports/reporte-pruebas.html).

Las fechas van como dd/mm/aaaa porque así las escribe Selenium en el campo de fecha.

| Caso | Historia | Tipo | Estado |
|---|---|---|---|
| [CP-01](#cp-01) | HU-01 Iniciar sesión (PF-1) | Camino feliz | Aprobado |
| [CP-02](#cp-02) | HU-01 Iniciar sesión (PF-1) | Negativa | Aprobado |
| [CP-03](#cp-03) | HU-01 Iniciar sesión (PF-1) | Límites | Aprobado |
| [CP-04](#cp-04) | HU-02 Cerrar sesión (PF-2) | Camino feliz | Aprobado |
| [CP-05](#cp-05) | HU-02 Cerrar sesión (PF-2) | Negativa | Aprobado |
| [CP-06](#cp-06) | HU-02 Cerrar sesión (PF-2) | Límites | Aprobado |
| [CP-07](#cp-07) | HU-03 Crear tarea (PF-3) | Camino feliz | Aprobado |
| [CP-08](#cp-08) | HU-03 Crear tarea (PF-3) | Negativa | Aprobado |
| [CP-09](#cp-09) | HU-03 Crear tarea (PF-3) | Límites | Aprobado |
| [CP-10](#cp-10) | HU-04 Listar y filtrar por estado (PF-4) | Camino feliz | Aprobado |
| [CP-11](#cp-11) | HU-04 Listar y filtrar por estado (PF-4) | Negativa | Aprobado |
| [CP-12](#cp-12) | HU-04 Listar y filtrar por estado (PF-4) | Límites | Aprobado |
| [CP-13](#cp-13) | HU-05 Buscar por texto (PF-5) | Camino feliz | Aprobado |
| [CP-14](#cp-14) | HU-05 Buscar por texto (PF-5) | Negativa | Aprobado |
| [CP-15](#cp-15) | HU-05 Buscar por texto (PF-5) | Límites | Aprobado |
| [CP-16](#cp-16) | HU-06 Editar tarea (PF-6) | Camino feliz | Aprobado |
| [CP-17](#cp-17) | HU-06 Editar tarea (PF-6) | Negativa | Aprobado |
| [CP-18](#cp-18) | HU-06 Editar tarea (PF-6) | Límites | Aprobado |
| [CP-19](#cp-19) | HU-07 Eliminar tarea (PF-7) | Camino feliz | Aprobado |
| [CP-20](#cp-20) | HU-07 Eliminar tarea (PF-7) | Negativa | Aprobado |
| [CP-21](#cp-21) | HU-07 Eliminar tarea (PF-7) | Límites | Aprobado |
| [CP-22](#cp-22) | HU-08 Priorizar tareas (PF-8) | Camino feliz | Aprobado |
| [CP-23](#cp-23) | HU-08 Priorizar tareas (PF-8) | Negativa | Aprobado |
| [CP-24](#cp-24) | HU-08 Priorizar tareas (PF-8) | Límites | Aprobado |
| [CP-25](#cp-25) | HU-09 Ver avance y contadores (PF-9) | Camino feliz | Aprobado |
| [CP-26](#cp-26) | HU-09 Ver avance y contadores (PF-9) | Negativa | Aprobado |
| [CP-27](#cp-27) | HU-09 Ver avance y contadores (PF-9) | Límites | Aprobado |
| [CP-28](#cp-28) | HU-10 Exportar e importar tareas (PF-10) | Camino feliz | Aprobado |
| [CP-29](#cp-29) | HU-10 Exportar e importar tareas (PF-10) | Negativa | Aprobado |
| [CP-30](#cp-30) | HU-10 Exportar e importar tareas (PF-10) | Límites | Aprobado |

## CP-01

| Campo | Valor |
|---|---|
| Id | CP-01 |
| Historia | HU-01 Iniciar sesión (PF-1) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu01-iniciar-sesion.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; `login.html` abierta |
| Pasos | 1. Escribir el usuario<br>2. Escribir la contraseña<br>3. Pulsar "Entrar" |
| Datos de prueba | Usuario `admin`, contraseña `TaskFlow2026` |
| Resultado esperado | Se abre `index.html` y arriba dice "Usuario: admin" |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-02

| Campo | Valor |
|---|---|
| Id | CP-02 |
| Historia | HU-01 Iniciar sesión (PF-1) |
| Tipo | Negativa |
| Script | `tests/specs/hu01-iniciar-sesion.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; `login.html` abierta |
| Pasos | 1. Escribir el usuario<br>2. Escribir una contraseña equivocada<br>3. Pulsar "Entrar" |
| Datos de prueba | Usuario `admin`, contraseña `ClaveEquivocada1` |
| Resultado esperado | Mensaje "Usuario o contraseña incorrectos."; la URL sigue en `login.html`; `sessionStorage['taskflow:sesion']` es `null` |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-03

| Campo | Valor |
|---|---|
| Id | CP-03 |
| Historia | HU-01 Iniciar sesión (PF-1) |
| Tipo | Límites |
| Script | `tests/specs/hu01-iniciar-sesion.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; `login.html` abierta |
| Pasos | 1. Pulsar "Entrar" con ambos campos vacíos<br>2. Entrar con un usuario de 30 caracteres y una contraseña de 64<br>3. Entrar con un usuario de 31 caracteres y una contraseña de 65 |
| Datos de prueba | `''`/`''`; `'u'×30`/`'c'×64`; `'u'×31`/`'c'×65` |
| Resultado esperado | Paso 1: "El usuario es obligatorio." y "La contraseña es obligatoria.". Paso 2: sin error de campo, solo "Usuario o contraseña incorrectos.". Paso 3: "El usuario no puede tener más de 30 caracteres." y "La contraseña no puede tener más de 64 caracteres."; sin sesión guardada |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-04

| Campo | Valor |
|---|---|
| Id | CP-04 |
| Historia | HU-02 Cerrar sesión (PF-2) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu02-cerrar-sesion.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Pulsar "Cerrar sesión" |
| Datos de prueba | — |
| Resultado esperado | La URL cambia a `login.html`; `sessionStorage['taskflow:sesion']` es `null` |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-05

| Campo | Valor |
|---|---|
| Id | CP-05 |
| Historia | HU-02 Cerrar sesión (PF-2) |
| Tipo | Negativa |
| Script | `tests/specs/hu02-cerrar-sesion.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Pulsar "Cerrar sesión"<br>2. Abrir directamente `http://localhost:3100/index.html` |
| Datos de prueba | — |
| Resultado esperado | El navegador termina en `login.html`, no en `index.html`; la sesión sigue en `null` |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-06

| Campo | Valor |
|---|---|
| Id | CP-06 |
| Historia | HU-02 Cerrar sesión (PF-2) |
| Tipo | Límites |
| Script | `tests/specs/hu02-cerrar-sesion.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Crear una tarea<br>2. Pulsar "Cerrar sesión"<br>3. Volver a iniciar sesión como `admin` |
| Datos de prueba | Tarea "Repasar apuntes de la semana" |
| Resultado esperado | El listado muestra solo "Repasar apuntes de la semana" y "Total" es 1 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-07

| Campo | Valor |
|---|---|
| Id | CP-07 |
| Historia | HU-03 Crear tarea (PF-3) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu03-crear-tarea.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Escribir título, descripción y fecha<br>2. Elegir la prioridad<br>3. Pulsar "Agregar tarea" |
| Datos de prueba | Título "Entregar práctica de Selenium"; descripción "Subir el enlace del repositorio a la plataforma"; fecha 15/12/2026; prioridad alta |
| Resultado esperado | El listado tiene solo esa tarea, con fecha "15 dic 2026" y "Prioridad alta"; "Total" 1 y "Pendientes" 1 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-08

| Campo | Valor |
|---|---|
| Id | CP-08 |
| Historia | HU-03 Crear tarea (PF-3) |
| Tipo | Negativa |
| Script | `tests/specs/hu03-crear-tarea.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Escribir un título de solo espacios y una descripción<br>2. Pulsar "Agregar tarea" |
| Datos de prueba | Título `'   '` (3 espacios); descripción "Sin título" |
| Resultado esperado | Error "El título es obligatorio."; el listado queda vacío y "Total" es 0 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-09

| Campo | Valor |
|---|---|
| Id | CP-09 |
| Historia | HU-03 Crear tarea (PF-3) |
| Tipo | Límites |
| Script | `tests/specs/hu03-crear-tarea.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Crear una tarea con título de 100 caracteres<br>2. Escribir un título de 101 caracteres<br>3. Comprobar el largo del campo y pulsar "Agregar tarea" |
| Datos de prueba | `'A'×100`; `'B'×101` |
| Resultado esperado | La tarea de 100 "A" existe; el campo solo admite 100 caracteres; se crea la tarea de 100 "B"; "Total" 2 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-10

| Campo | Valor |
|---|---|
| Id | CP-10 |
| Historia | HU-04 Listar y filtrar por estado (PF-4) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu04-filtrar-estado.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; tareas creadas: "Leer el capítulo 3", "Resolver la práctica 2", "Enviar correo al profesor" |
| Pasos | 1. Marcar como completada "Resolver la práctica 2"<br>2. Pulsar "Pendientes"<br>3. Pulsar "Completadas"<br>4. Pulsar "Todas" |
| Datos de prueba | Las tres tareas de la precondición |
| Resultado esperado | La fila completada lleva la clase `hecha`. "Pendientes" queda pulsado y muestra "Leer el capítulo 3" y "Enviar correo al profesor"; "Completadas" muestra solo "Resolver la práctica 2"; "Todas" muestra las tres |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-11

| Campo | Valor |
|---|---|
| Id | CP-11 |
| Historia | HU-04 Listar y filtrar por estado (PF-4) |
| Tipo | Negativa |
| Script | `tests/specs/hu04-filtrar-estado.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; las mismas tres tareas, ninguna completada |
| Pasos | 1. Pulsar "Completadas" |
| Datos de prueba | — |
| Resultado esperado | Listado vacío con el mensaje "No hay tareas completadas."; "Total" sigue en 3 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-12

| Campo | Valor |
|---|---|
| Id | CP-12 |
| Historia | HU-04 Listar y filtrar por estado (PF-4) |
| Tipo | Límites |
| Script | `tests/specs/hu04-filtrar-estado.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; las mismas tres tareas |
| Pasos | 1. Completar "Leer el capítulo 3" y "Resolver la práctica 2"<br>2. Pulsar "Pendientes"<br>3. Completar "Enviar correo al profesor" con el filtro activo<br>4. Pulsar "Completadas" |
| Datos de prueba | — |
| Resultado esperado | Con "Pendientes" solo queda "Enviar correo al profesor"; al completarla el listado queda vacío con "No hay tareas pendientes."; "Completadas" muestra las 3 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-13

| Campo | Valor |
|---|---|
| Id | CP-13 |
| Historia | HU-05 Buscar por texto (PF-5) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu05-buscar-texto.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; tareas creadas: "Preparar informe de laboratorio", "Comprar materiales", "Estudiar para el parcial" |
| Pasos | 1. Escribir en el buscador<br>2. Recargar la página |
| Datos de prueba | Búsqueda "informe" |
| Resultado esperado | Solo aparece "Preparar informe de laboratorio"; tras recargar aparecen las tres tareas |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-14

| Campo | Valor |
|---|---|
| Id | CP-14 |
| Historia | HU-05 Buscar por texto (PF-5) |
| Tipo | Negativa |
| Script | `tests/specs/hu05-buscar-texto.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; las mismas tres tareas |
| Pasos | 1. Escribir en el buscador |
| Datos de prueba | Búsqueda "xyz123" |
| Resultado esperado | Listado vacío con `Ninguna tarea coincide con "xyz123".`; "Total" sigue en 3 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-15

| Campo | Valor |
|---|---|
| Id | CP-15 |
| Historia | HU-05 Buscar por texto (PF-5) |
| Tipo | Límites |
| Script | `tests/specs/hu05-buscar-texto.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; las mismas tres tareas |
| Pasos | 1. Escribir un solo carácter en mayúscula<br>2. Borrar la búsqueda |
| Datos de prueba | Búsqueda "C" |
| Resultado esperado | Aparecen "Comprar materiales" y "Estudiar para el parcial"; al borrar vuelven las 3 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-16

| Campo | Valor |
|---|---|
| Id | CP-16 |
| Historia | HU-06 Editar tarea (PF-6) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu06-editar-tarea.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; tarea "Revisar correo" (fecha 01/12/2026, prioridad media) creada y en edición |
| Pasos | 1. Comprobar el título del formulario<br>2. Cambiar título y prioridad<br>3. Pulsar "Guardar cambios" |
| Datos de prueba | Título "Revisar correo institucional"; prioridad alta |
| Resultado esperado | El formulario dice "Editar tarea"; tras guardar el listado tiene solo "Revisar correo institucional" con "Prioridad alta", el formulario vuelve a "Nueva tarea" y "Total" es 1 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-17

| Campo | Valor |
|---|---|
| Id | CP-17 |
| Historia | HU-06 Editar tarea (PF-6) |
| Tipo | Negativa |
| Script | `tests/specs/hu06-editar-tarea.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; tarea "Revisar correo" en edición |
| Pasos | 1. Borrar el título<br>2. Pulsar "Guardar cambios" |
| Datos de prueba | Título vacío |
| Resultado esperado | Error "El título es obligatorio."; el formulario sigue en "Editar tarea"; el listado conserva "Revisar correo" |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-18

| Campo | Valor |
|---|---|
| Id | CP-18 |
| Historia | HU-06 Editar tarea (PF-6) |
| Tipo | Límites |
| Script | `tests/specs/hu06-editar-tarea.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; tarea "Revisar correo" en edición |
| Pasos | 1. Escribir la nueva fecha<br>2. Pulsar "Guardar cambios" |
| Datos de prueba | Fecha 29/02/2028 (año bisiesto) |
| Resultado esperado | La fila muestra "29 feb 2028" y el formulario vuelve a "Nueva tarea" |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-19

| Campo | Valor |
|---|---|
| Id | CP-19 |
| Historia | HU-07 Eliminar tarea (PF-7) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu07-eliminar-tarea.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; tareas "Pagar la inscripción" y "Llamar al asesor" |
| Pasos | 1. Pulsar "Eliminar" en "Pagar la inscripción"<br>2. Aceptar la confirmación |
| Datos de prueba | — |
| Resultado esperado | El diálogo dice `¿Eliminar la tarea "Pagar la inscripción"?`; queda solo "Llamar al asesor"; "Total" 1 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-20

| Campo | Valor |
|---|---|
| Id | CP-20 |
| Historia | HU-07 Eliminar tarea (PF-7) |
| Tipo | Negativa |
| Script | `tests/specs/hu07-eliminar-tarea.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; las mismas dos tareas |
| Pasos | 1. Pulsar "Eliminar" en "Pagar la inscripción"<br>2. Cancelar la confirmación |
| Datos de prueba | — |
| Resultado esperado | Siguen las dos tareas; "Total" 2 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-21

| Campo | Valor |
|---|---|
| Id | CP-21 |
| Historia | HU-07 Eliminar tarea (PF-7) |
| Tipo | Límites |
| Script | `tests/specs/hu07-eliminar-tarea.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; las mismas dos tareas |
| Pasos | 1. Eliminar "Pagar la inscripción" y aceptar<br>2. Eliminar "Llamar al asesor" y aceptar |
| Datos de prueba | — |
| Resultado esperado | Mensaje "Todavía no tienes tareas. Agrega la primera con el formulario."; "Total" 0; avance "0%" |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-22

| Campo | Valor |
|---|---|
| Id | CP-22 |
| Historia | HU-08 Priorizar tareas (PF-8) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu08-priorizar.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Crear tres tareas, cada una con una prioridad distinta, en orden baja, alta, media |
| Datos de prueba | "Ordenar el escritorio" (baja), "Pagar la luz" (alta), "Comprar café" (media) |
| Resultado esperado | Orden del listado: "Pagar la luz", "Comprar café", "Ordenar el escritorio"; etiquetas "Prioridad alta" y "Prioridad baja" en la primera y la última |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-23

| Campo | Valor |
|---|---|
| Id | CP-23 |
| Historia | HU-08 Priorizar tareas (PF-8) |
| Tipo | Negativa |
| Script | `tests/specs/hu08-priorizar.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Escribir tres tareas en `localStorage['taskflow:tareas']` y recargar (`PaginaTablero.cargarEnAlmacen`)<br>2. Pulsar "Editar" en la tarea con prioridad "urgente" |
| Datos de prueba | `cp23-1` "Tarea con prioridad urgente" (`urgente`), `cp23-2` "Tarea baja" (`baja`), `cp23-3` "Tarea alta" (`alta`) |
| Resultado esperado | Orden: "Tarea alta", "Tarea con prioridad urgente", "Tarea baja"; la tarea "urgente" muestra "Prioridad media" y al editarla el selector está en `media` |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-24

| Campo | Valor |
|---|---|
| Id | CP-24 |
| Historia | HU-08 Priorizar tareas (PF-8) |
| Tipo | Límites |
| Script | `tests/specs/hu08-priorizar.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Crear tres tareas sin elegir prioridad<br>2. Editar "Tarea 1" y cambiar su prioridad<br>3. Pulsar "Guardar cambios" |
| Datos de prueba | "Tarea 1", "Tarea 2", "Tarea 3"; nueva prioridad alta para "Tarea 1" |
| Resultado esperado | Con empate en media el orden es "Tarea 3", "Tarea 2", "Tarea 1"; después de subir "Tarea 1" a alta: "Tarea 1", "Tarea 3", "Tarea 2" |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-25

| Campo | Valor |
|---|---|
| Id | CP-25 |
| Historia | HU-09 Ver avance y contadores (PF-9) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu09-avance-contadores.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Crear cuatro tareas<br>2. Leer los contadores<br>3. Completar "Ir al banco"<br>4. Leer los contadores |
| Datos de prueba | "Lavar la ropa", "Hacer la tarea de física", "Ir al banco", "Regar las plantas" |
| Resultado esperado | Antes: Total 4, Pendientes 4, Completadas 0, Avance 0%. Después: Total 4, Pendientes 3, Completadas 1, Avance 25% |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-26

| Campo | Valor |
|---|---|
| Id | CP-26 |
| Historia | HU-09 Ver avance y contadores (PF-9) |
| Tipo | Negativa |
| Script | `tests/specs/hu09-avance-contadores.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Crear dos tareas y completar "Ir al banco"<br>2. Pulsar "Completadas"<br>3. Pulsar "Todas" y buscar |
| Datos de prueba | "Lavar la ropa", "Ir al banco"; búsqueda "ropa" |
| Resultado esperado | En los tres momentos: Total 2, Pendientes 1, Completadas 1, Avance 50%; la búsqueda muestra solo "Lavar la ropa" |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-27

| Campo | Valor |
|---|---|
| Id | CP-27 |
| Historia | HU-09 Ver avance y contadores (PF-9) |
| Tipo | Límites |
| Script | `tests/specs/hu09-avance-contadores.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Crear tres tareas<br>2. Completar "Uno"<br>3. Completar "Dos"<br>4. Completar "Tres" |
| Datos de prueba | "Uno", "Dos", "Tres" |
| Resultado esperado | Avance 33%, luego 66% (no 67%), y al final Total 3, Pendientes 0, Completadas 3, Avance 100% |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-28

| Campo | Valor |
|---|---|
| Id | CP-28 |
| Historia | HU-10 Exportar e importar tareas (PF-10) |
| Tipo | Camino feliz |
| Script | `tests/specs/hu10-exportar-importar.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; Chrome descarga en la carpeta temporal de la ejecución |
| Pasos | 1. Crear dos tareas<br>2. Pulsar "Exportar JSON" y leer el archivo descargado<br>3. Eliminar "Imprimir los apuntes"<br>4. Importar el archivo descargado y aceptar la confirmación |
| Datos de prueba | "Preparar la exposición" (alta), "Imprimir los apuntes"; archivo `taskflow-tareas.json` |
| Resultado esperado | Mensaje "Tareas exportadas: 2." y el archivo contiene los dos títulos. Diálogo "Se reemplazarán tus 1 tareas actuales por las 2 del archivo. ¿Continuar?". Mensaje "Tareas importadas: 2."; listado "Preparar la exposición", "Imprimir los apuntes"; la primera conserva "Prioridad alta" |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-29

| Campo | Valor |
|---|---|
| Id | CP-29 |
| Historia | HU-10 Exportar e importar tareas (PF-10) |
| Tipo | Negativa |
| Script | `tests/specs/hu10-exportar-importar.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin` |
| Pasos | 1. Crear una tarea<br>2. Importar un archivo que no es JSON |
| Datos de prueba | "Preparar la exposición"; archivo `cp29-invalido.json` con el texto `esto no es JSON` |
| Resultado esperado | Mensaje "El archivo no contiene JSON válido."; el listado sigue con "Preparar la exposición" y "Total" 1 |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |

## CP-30

| Campo | Valor |
|---|---|
| Id | CP-30 |
| Historia | HU-10 Exportar e importar tareas (PF-10) |
| Tipo | Límites |
| Script | `tests/specs/hu10-exportar-importar.spec.js` |
| Precondiciones | App corriendo en `http://localhost:3100` y Chrome recién abierto, sin datos guardados; sesión abierta como `admin`; sin tareas |
| Pasos | 1. Importar un archivo de exactamente 1 000 000 bytes<br>2. Importar el mismo archivo con un byte más |
| Datos de prueba | `cp30-1000000.json`: `[{"id":"cp30-1","titulo":"Tarea del archivo grande"}]` completado con espacios hasta 1 000 000 bytes; `cp30-1000001.json`: el mismo contenido más un espacio |
| Resultado esperado | Primero "Tareas importadas: 1." y el listado muestra "Tarea del archivo grande". Después "El archivo es demasiado grande." y el listado no cambia |
| Resultado obtenido | Igual al esperado |
| Estado | Aprobado |
| Responsable | Automatizador (rol propuesto) |
