import { fechaLegible } from './fechas.js';
import { prioridadDe } from './reglas.js';

export const SIN_TAREAS = 'Todavía no tienes tareas. Agrega la primera con el formulario.';

const ENTIDADES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function escapar(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, (caracter) => ENTIDADES[caracter]);
}

export function mensajeVacio({ total, enFiltro, filtro, busqueda }) {
  if (total === 0) return SIN_TAREAS;
  if (enFiltro === 0) return `No hay tareas ${filtro}.`;
  return `Ninguna tarea coincide con "${busqueda.trim()}".`;
}

export function filaTarea(tarea) {
  const titulo = escapar(tarea.titulo);
  const prioridad = prioridadDe(tarea.prioridad);
  const fecha = fechaLegible(tarea.fecha);

  return `<li class="tarea${tarea.completada ? ' hecha' : ''}" data-id="${escapar(tarea.id)}">
  <input type="checkbox" data-accion="completar" aria-label="Completar: ${titulo}"${tarea.completada ? ' checked' : ''}>
  <div class="tarea-cuerpo">
    <p class="tarea-titulo">${titulo}</p>
    ${tarea.descripcion ? `<p class="tarea-desc">${escapar(tarea.descripcion)}</p>` : ''}
    <p class="tarea-datos">
      <span class="etiqueta ${prioridad}">Prioridad ${prioridad}</span>
      ${fecha ? `<time class="tarea-fecha" datetime="${escapar(tarea.fecha)}">${fecha}</time>` : ''}
    </p>
  </div>
  <button type="button" class="enlace" data-accion="editar" aria-label="Editar: ${titulo}">Editar</button>
  <button type="button" class="enlace peligro" data-accion="eliminar" aria-label="Eliminar: ${titulo}">Eliminar</button>
</li>`;
}

export function listaHTML(tareas, vacio = SIN_TAREAS) {
  if (tareas.length === 0) return `<li class="vacia">${escapar(vacio)}</li>`;
  return tareas.map(filaTarea).join('');
}
