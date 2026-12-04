import { fechaValida } from './fechas.js';

export const LIMITE_TITULO = 100;
export const LIMITE_DESCRIPCION = 500;
export const PRIORIDADES = ['alta', 'media', 'baja'];
export const PRIORIDAD_INICIAL = 'media';

export function revisarTarea({ titulo, descripcion, fecha } = {}) {
  const datos = {
    titulo: String(titulo ?? '').trim(),
    descripcion: String(descripcion ?? '').trim(),
    fecha: String(fecha ?? '').trim()
  };
  const errores = {};

  if (!datos.titulo) errores.titulo = 'El título es obligatorio.';
  else if (datos.titulo.length > LIMITE_TITULO) errores.titulo = `El título no puede tener más de ${LIMITE_TITULO} caracteres.`;

  if (datos.descripcion.length > LIMITE_DESCRIPCION) {
    errores.descripcion = `La descripción no puede tener más de ${LIMITE_DESCRIPCION} caracteres.`;
  }
  if (datos.fecha && !fechaValida(datos.fecha)) errores.fecha = 'La fecha no es válida.';

  return { datos, errores, valida: Object.keys(errores).length === 0 };
}

export function prioridadDe(valor) {
  return PRIORIDADES.includes(valor) ? valor : PRIORIDAD_INICIAL;
}

export function ordenarPorPrioridad(tareas) {
  const peso = (tarea) => PRIORIDADES.indexOf(prioridadDe(tarea.prioridad));
  return [...tareas].sort((a, b) => peso(a) - peso(b));
}

export function filtrarPorEstado(tareas, filtro) {
  if (filtro === 'pendientes') return tareas.filter((tarea) => !tarea.completada);
  if (filtro === 'completadas') return tareas.filter((tarea) => tarea.completada);
  return [...tareas];
}

function simplificar(texto) {
  return String(texto ?? '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export function buscar(tareas, texto) {
  const buscado = simplificar(texto).trim();
  if (!buscado) return [...tareas];
  return tareas.filter((tarea) =>
    simplificar(tarea.titulo).includes(buscado) || simplificar(tarea.descripcion).includes(buscado));
}

export function resumen(tareas) {
  const completadas = tareas.filter((tarea) => tarea.completada).length;
  return {
    total: tareas.length,
    pendientes: tareas.length - completadas,
    completadas,
    avance: tareas.length ? Math.floor((completadas * 100) / tareas.length) : 0
  };
}
