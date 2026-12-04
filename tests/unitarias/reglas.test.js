import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buscar, filtrarPorEstado, ordenarPorPrioridad, prioridadDe, resumen, revisarTarea } from '../../app/js/reglas.js';

const tarea = (titulo, extra = {}) => ({ id: titulo, titulo, descripcion: '', completada: false, ...extra });

test('una tarea con título es válida y se limpian los espacios', () => {
  const { valida, datos } = revisarTarea({ titulo: '  Estudiar  ', descripcion: ' repaso ' });
  assert.equal(valida, true);
  assert.deepEqual(datos, { titulo: 'Estudiar', descripcion: 'repaso', fecha: '' });
});

test('el título es obligatorio', () => {
  assert.equal(revisarTarea({ titulo: '   ' }).errores.titulo, 'El título es obligatorio.');
});

test('el título admite 100 caracteres y la descripción 500', () => {
  assert.equal(revisarTarea({ titulo: 'a'.repeat(100), descripcion: 'd'.repeat(500) }).valida, true);
  const { errores } = revisarTarea({ titulo: 'a'.repeat(101), descripcion: 'd'.repeat(501) });
  assert.equal(errores.titulo, 'El título no puede tener más de 100 caracteres.');
  assert.equal(errores.descripcion, 'La descripción no puede tener más de 500 caracteres.');
});

test('una fecha que no existe no es válida', () => {
  assert.equal(revisarTarea({ titulo: 'x', fecha: '2026-02-30' }).errores.fecha, 'La fecha no es válida.');
});

test('una prioridad desconocida o ausente es media', () => {
  assert.equal(prioridadDe('alta'), 'alta');
  assert.equal(prioridadDe('urgente'), 'media');
  assert.equal(prioridadDe(undefined), 'media');
});

test('ordena de alta a baja y respeta el orden en los empates', () => {
  const lista = [tarea('b1', { prioridad: 'baja' }), tarea('m1'), tarea('a1', { prioridad: 'alta' }), tarea('m2', { prioridad: 'media' })];
  assert.deepEqual(ordenarPorPrioridad(lista).map((t) => t.titulo), ['a1', 'm1', 'm2', 'b1']);
  assert.equal(lista[0].titulo, 'b1');
});

test('filtra por estado', () => {
  const lista = [tarea('a'), tarea('b', { completada: true })];
  assert.deepEqual(filtrarPorEstado(lista, 'pendientes').map((t) => t.titulo), ['a']);
  assert.deepEqual(filtrarPorEstado(lista, 'completadas').map((t) => t.titulo), ['b']);
  assert.equal(filtrarPorEstado(lista, 'todas').length, 2);
});

test('busca en título y descripción sin importar mayúsculas ni acentos', () => {
  const lista = [tarea('Exposición final'), tarea('Comprar pan', { descripcion: 'en la PANADERÍA' })];
  assert.deepEqual(buscar(lista, 'EXPOSICION').map((t) => t.titulo), ['Exposición final']);
  assert.deepEqual(buscar(lista, 'panaderia').map((t) => t.titulo), ['Comprar pan']);
  assert.equal(buscar(lista, '   ').length, 2);
  assert.equal(buscar(lista, 'nada').length, 0);
});

test('el resumen redondea el avance hacia abajo', () => {
  const lista = [tarea('a', { completada: true }), tarea('b', { completada: true }), tarea('c')];
  assert.deepEqual(resumen(lista), { total: 3, pendientes: 1, completadas: 2, avance: 66 });
});

test('sin tareas el avance es cero', () => {
  assert.deepEqual(resumen([]), { total: 0, pendientes: 0, completadas: 0, avance: 0 });
});
