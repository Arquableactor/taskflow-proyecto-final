# Historias de usuario

Usuario de prueba: `admin`, contraseña `TaskFlow2026`.

Los puntos se estimaron con la escala 1, 2, 3, 5, 8. La clave de Jira va entre paréntesis (PF-?) y es la misma que aparece en el `describe` de cada spec.

| Historia | Jira | Puntos | Casos |
|---|---|---|---|
| HU-01 Iniciar sesión | PF-? | 3 | CP-01 a CP-03 |
| HU-02 Cerrar sesión | PF-? | 1 | CP-04 a CP-06 |
| HU-03 Crear tarea | PF-? | 5 | CP-07 a CP-09 |
| HU-04 Listar y filtrar por estado | PF-? | 3 | CP-10 a CP-12 |
| HU-05 Buscar por texto | PF-? | 2 | CP-13 a CP-15 |
| HU-06 Editar tarea | PF-? | 3 | CP-16 a CP-18 |
| HU-07 Eliminar tarea | PF-? | 2 | CP-19 a CP-21 |
| HU-08 Priorizar tareas | PF-? | 3 | CP-22 a CP-24 |
| HU-09 Ver avance y contadores | PF-? | 2 | CP-25 a CP-27 |
| HU-10 Exportar e importar tareas | PF-? | 8 | CP-28 a CP-30 |
| Total | | 32 | 30 |

## HU-01 Iniciar sesión (PF-?)

Como usuario quiero entrar con mi usuario y contraseña para que solo yo vea mis tareas.

Puntos: 3. Hay que validar dos campos, cada uno con su largo máximo, y el tablero tiene que mandar al login si no hay sesión.

Criterios de aceptación:
- Con `admin` / `TaskFlow2026` se abre el tablero y arriba dice "Usuario: admin".
- El usuario admite hasta 30 caracteres y la contraseña hasta 64.
- Los espacios antes o después del usuario no cuentan.
- Si ya hay sesión abierta, `login.html` lleva directo al tablero.

Criterios de rechazo:
- Con datos incorrectos sale "Usuario o contraseña incorrectos." y no se guarda la sesión.
- Usuario vacío: "El usuario es obligatorio.". Contraseña vacía: "La contraseña es obligatoria.".
- Usuario de más de 30 caracteres: "El usuario no puede tener más de 30 caracteres.".
- Contraseña de más de 64: "La contraseña no puede tener más de 64 caracteres.".

## HU-02 Cerrar sesión (PF-?)

Como usuario quiero cerrar sesión para que otra persona en la misma computadora no vea mis tareas.

Puntos: 1. Solo hay que borrar la sesión y redirigir al login.

Criterios de aceptación:
- El botón "Cerrar sesión" borra la sesión y lleva a `login.html`.
- Las tareas no se borran: al entrar otra vez siguen ahí.

Criterios de rechazo:
- Si después de salir se escribe `index.html` en la barra de direcciones, el tablero no se muestra y se vuelve al login.
- Después de salir no debe quedar la clave `taskflow:sesion` en `sessionStorage`.

## HU-03 Crear tarea (PF-?)

Como usuario quiero crear tareas con título, descripción, fecha y prioridad para anotar lo que tengo pendiente.

Puntos: 5. El formulario tiene cuatro campos y hay que validar el título, la descripción y la fecha, incluidas fechas que no existen. Además las tareas se guardan en el navegador.

Criterios de aceptación:
- Con un título válido la tarea aparece en la lista como pendiente y el total sube en 1.
- La fecha se ve como "15 dic 2026" y la prioridad como "Prioridad alta", "Prioridad media" o "Prioridad baja".
- El título acepta hasta 100 caracteres y la descripción hasta 500.
- Después de guardar, el formulario queda limpio y con prioridad media.

Criterios de rechazo:
- Un título vacío o solo de espacios muestra "El título es obligatorio." y no se crea nada.
- El campo título no deja escribir el carácter 101 ni la descripción el 501.
- Una fecha que no existe se rechaza con "La fecha no es válida.".

## HU-04 Listar y filtrar por estado (PF-?)

Como usuario quiero marcar tareas como hechas y filtrar la lista por estado para ver solo lo que me falta o lo que ya terminé.

Puntos: 3. Lleva la casilla de completar, tres filtros que muestran cuál está activo y un mensaje distinto cuando un filtro queda vacío.

Criterios de aceptación:
- La casilla marca la tarea como completada y su título se tacha.
- "Pendientes" muestra solo las no completadas, "Completadas" solo las completadas y "Todas" la lista entera.
- El filtro activo se ve marcado (`aria-pressed="true"`).
- Si con un filtro puesto una tarea deja de cumplirlo, sale de la lista en ese momento.

Criterios de rechazo:
- Un filtro sin resultados no puede dejar la lista en blanco: debe decir "No hay tareas pendientes." o "No hay tareas completadas.".
- Filtrar no cambia ni borra tareas: el total sigue igual.

## HU-05 Buscar por texto (PF-?)

Como usuario quiero buscar mis tareas por texto para encontrar rápido la que necesito.

Puntos: 2. Es un filtro sobre la lista que ya existe. Lo único extra es ignorar mayúsculas y acentos.

Criterios de aceptación:
- Busca en el título y en la descripción mientras se escribe, sin importar mayúsculas ni acentos.
- Con una sola letra ya filtra.
- Al borrar la búsqueda se ven todas otra vez.
- Las tareas siguen ahí después de recargar la página.

Criterios de rechazo:
- Si nada coincide, la lista dice `Ninguna tarea coincide con "texto".` en vez de quedar en blanco.
- Buscar no cambia ni borra tareas: el total sigue igual.

## HU-06 Editar tarea (PF-?)

Como usuario quiero editar una tarea para corregir su título, descripción, fecha o prioridad.

Puntos: 3. Usa el mismo formulario y las mismas validaciones que crear, pero hay que manejar el modo edición, el botón "Cancelar" y la vuelta a "Nueva tarea".

Criterios de aceptación:
- "Editar" llena el formulario con los datos de la tarea y el encabezado cambia a "Editar tarea".
- Al guardar, la lista muestra los datos nuevos y el formulario vuelve a "Nueva tarea".
- Se acepta cualquier fecha real, incluido el 29 de febrero de un año bisiesto.

Criterios de rechazo:
- Con el título vacío sale "El título es obligatorio.", el formulario sigue en "Editar tarea" y la tarea no cambia.

## HU-07 Eliminar tarea (PF-?)

Como usuario quiero borrar las tareas que ya no necesito para mantener la lista limpia.

Puntos: 2. Usa la confirmación del navegador y el mensaje de lista vacía.

Criterios de aceptación:
- "Eliminar" pide confirmación con el texto `¿Eliminar la tarea "<título>"?`.
- Al confirmar, la tarea se va y el total baja en 1.
- Al borrar la última, la lista dice "Todavía no tienes tareas. Agrega la primera con el formulario.", los contadores quedan en 0 y el avance en 0%.

Criterios de rechazo:
- Si se cancela la confirmación, la tarea se queda y los contadores no cambian.

## HU-08 Priorizar tareas (PF-?)

Como usuario quiero ponerle prioridad alta, media o baja a mis tareas para ver primero las importantes.

Puntos: 3. Son el selector, el orden de la lista y el manejo de las tareas guardadas con una prioridad que no existe.

Criterios de aceptación:
- La lista va de alta a media a baja, sin importar el orden en que se crearon.
- Si no se elige prioridad, la tarea queda en media.
- Entre tareas de la misma prioridad, la más reciente va arriba.
- Cambiar la prioridad al editar reordena la lista.

Criterios de rechazo:
- Una tarea guardada sin prioridad o con un valor que no existe (por ejemplo "urgente") no puede romper la lista ni quedarse sin etiqueta: se muestra y se ordena como media.

## HU-09 Ver avance y contadores (PF-?)

Como usuario quiero ver cuántas tareas tengo, cuántas me faltan y qué porcentaje llevo para saber cómo voy.

Puntos: 2. Son cuentas sobre la lista. Solo hay que cuidar el redondeo y el caso sin tareas.

Criterios de aceptación:
- Total, Pendientes, Completadas y Avance se actualizan al crear, completar, editar o borrar.
- El avance es el porcentaje de completadas redondeado hacia abajo: con 2 de 3 dice 66%.
- Sin tareas el avance es 0%.

Criterios de rechazo:
- Los contadores no cambian al filtrar o buscar: siempre cuentan todas las tareas.
- El avance no puede decir 100% mientras quede alguna pendiente.

## HU-10 Exportar e importar tareas (PF-?)

Como usuario quiero guardar mis tareas en un archivo JSON y cargarlas después para tener un respaldo o pasarlas a otro navegador.

Puntos: 8. Es la historia más grande. Hay que descargar el archivo, revisar cada tarea que trae, descartar las repetidas, limitar el tamaño, pedir confirmación antes de reemplazar y manejar varios mensajes de error.

Criterios de aceptación:
- "Exportar JSON" descarga `taskflow-tareas.json` con todas las tareas y dice "Tareas exportadas: N.".
- "Importar JSON" con un archivo bueno carga sus tareas y dice "Tareas importadas: N.".
- Si ya hay tareas, antes de reemplazarlas pregunta "Se reemplazarán tus N tareas actuales por las M del archivo. ¿Continuar?".
- Las tareas inválidas o con id repetido se descartan y se avisa cuántas: "Descartadas por inválidas o repetidas: K.".
- Se aceptan archivos de hasta 1.000.000 bytes.

Criterios de rechazo:
- Un archivo que no es JSON: "El archivo no contiene JSON válido." y las tareas no cambian.
- Un JSON que no es una lista: "El archivo no tiene una lista de tareas.".
- Una lista sin ninguna tarea válida: "El archivo no contiene tareas válidas." y no se borra lo guardado.
- Un archivo de más de 1.000.000 bytes: "El archivo es demasiado grande.".
- Exportar sin tareas: "No hay tareas para exportar." y no se descarga nada.
- Si se cancela la confirmación: "Importación cancelada. Tus tareas no cambiaron.".
