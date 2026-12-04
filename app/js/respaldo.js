import { prioridadDe, revisarTarea } from './reglas.js';

export const NOMBRE_ARCHIVO = 'taskflow-tareas.json';
export const TAMANO_MAXIMO = 1_000_000;

export function exportar(tareas) {
  return JSON.stringify(tareas, null, 2);
}

function convertir(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) return null;
  if (typeof item.id !== 'string' || !item.id.trim() || typeof item.titulo !== 'string') return null;
  if ([item.descripcion, item.fecha].some((valor) => valor != null && typeof valor !== 'string')) return null;

  const { datos, valida } = revisarTarea(item);
  if (!valida) return null;
  return { id: item.id, ...datos, prioridad: prioridadDe(item.prioridad), completada: item.completada === true };
}

export function importar(texto) {
  let lista;
  try {
    lista = JSON.parse(texto);
  } catch {
    throw new Error('El archivo no contiene JSON válido.');
  }
  if (!Array.isArray(lista)) throw new Error('El archivo no tiene una lista de tareas.');

  const ids = new Set();
  const tareas = [];
  for (const item of lista) {
    const tarea = convertir(item);
    if (tarea && !ids.has(tarea.id)) {
      ids.add(tarea.id);
      tareas.push(tarea);
    }
  }
  if (tareas.length === 0) throw new Error('El archivo no contiene tareas válidas.');

  return { tareas, descartadas: lista.length - tareas.length };
}
