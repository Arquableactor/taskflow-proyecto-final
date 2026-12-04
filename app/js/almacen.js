export const CLAVE_TAREAS = 'taskflow:tareas';

export function leerTareas(almacen = globalThis.localStorage) {
  try {
    const datos = JSON.parse(almacen.getItem(CLAVE_TAREAS) ?? '[]');
    return Array.isArray(datos) ? datos : [];
  } catch {
    return [];
  }
}

export function guardarTareas(tareas, almacen = globalThis.localStorage) {
  almacen.setItem(CLAVE_TAREAS, JSON.stringify(tareas));
}
