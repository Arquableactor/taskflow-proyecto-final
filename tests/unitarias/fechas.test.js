import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fechaLegible, fechaValida } from '../../app/js/fechas.js';

test('acepta fechas que existen', () => {
  assert.equal(fechaValida('2026-12-15'), true);
  assert.equal(fechaValida('2028-02-29'), true);
});

test('rechaza fechas imposibles', () => {
  assert.equal(fechaValida('2026-02-29'), false);
  assert.equal(fechaValida('2026-02-30'), false);
  assert.equal(fechaValida('2026-13-01'), false);
});

test('rechaza otros formatos', () => {
  assert.equal(fechaValida('15/12/2026'), false);
  assert.equal(fechaValida(''), false);
  assert.equal(fechaValida(undefined), false);
});

test('muestra la fecha de forma legible sin correrse un día', () => {
  assert.equal(fechaLegible('2026-12-15'), '15 dic 2026');
  assert.equal(fechaLegible('2026-01-01'), '1 ene 2026');
});

test('sin fecha válida devuelve texto vacío', () => {
  assert.equal(fechaLegible(''), '');
  assert.equal(fechaLegible('2026-02-30'), '');
});
