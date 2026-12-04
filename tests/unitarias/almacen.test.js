import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLAVE_TAREAS, guardarTareas, leerTareas } from '../../app/js/almacen.js';
import { almacenFalso } from './almacen-falso.js';

test('sin datos guardados devuelve una lista vacía', () => {
  assert.deepEqual(leerTareas(almacenFalso()), []);
});

test('lo que se guarda se vuelve a leer igual', () => {
  const almacen = almacenFalso();
  const tareas = [{ id: '1', titulo: 'Leer' }];
  guardarTareas(tareas, almacen);
  assert.deepEqual(leerTareas(almacen), tareas);
});

test('datos dañados o que no son lista no rompen la app', () => {
  assert.deepEqual(leerTareas(almacenFalso({ [CLAVE_TAREAS]: '{roto' })), []);
  assert.deepEqual(leerTareas(almacenFalso({ [CLAVE_TAREAS]: '{"a":1}' })), []);
});
