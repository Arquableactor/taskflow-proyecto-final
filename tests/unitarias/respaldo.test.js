import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { exportar, importar } from '../../app/js/respaldo.js';

const tareas = [
  { id: '1', titulo: 'Leer', descripcion: '', fecha: '2026-12-01', prioridad: 'alta', completada: true },
  { id: '2', titulo: 'Escribir', descripcion: 'informe', fecha: '', prioridad: 'baja', completada: false }
];

test('lo exportado se importa igual', () => {
  assert.deepEqual(importar(exportar(tareas)), { tareas, descartadas: 0 });
});

test('rechaza un archivo que no es JSON', () => {
  assert.throws(() => importar('esto no es JSON'), { message: 'El archivo no contiene JSON válido.' });
});

test('rechaza un JSON que no es una lista', () => {
  assert.throws(() => importar('{"id":"1"}'), { message: 'El archivo no tiene una lista de tareas.' });
});

test('rechaza una lista sin tareas válidas', () => {
  assert.throws(() => importar('[{"titulo":""}, 3, null]'), { message: 'El archivo no contiene tareas válidas.' });
});

test('descarta inválidas y repetidas y las cuenta', () => {
  const texto = JSON.stringify([
    { id: 'a', titulo: 'Buena' },
    { id: 'a', titulo: 'Repetida' },
    { id: 'b', titulo: 'x'.repeat(101) },
    { id: 'c', titulo: 'Fecha mala', fecha: '2026-02-30' },
    { id: 'd', titulo: 'Descripción numérica', descripcion: 5 }
  ]);
  const { tareas: importadas, descartadas } = importar(texto);
  assert.deepEqual(importadas.map((t) => t.titulo), ['Buena']);
  assert.equal(descartadas, 4);
});

test('solo copia los campos de la tarea y corrige la prioridad', () => {
  const { tareas: [tarea] } = importar('[{"id":"z","titulo":" Hola ","prioridad":"urgente","completada":"si","extra":1}]');
  assert.deepEqual(tarea, { id: 'z', titulo: 'Hola', descripcion: '', fecha: '', prioridad: 'media', completada: false });
});

test('el módulo no usa eval ni Function', () => {
  const codigo = readFileSync(new URL('../../app/js/respaldo.js', import.meta.url), 'utf8');
  assert.doesNotMatch(codigo, /\beval\s*\(|new\s+Function/);
});
