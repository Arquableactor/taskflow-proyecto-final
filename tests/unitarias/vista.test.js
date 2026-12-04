import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SIN_TAREAS, escapar, filaTarea, listaHTML, mensajeVacio } from '../../app/js/vista.js';

test('escapa los caracteres especiales de HTML', () => {
  assert.equal(escapar(`<b>"Tom" & 'Ana'</b>`), '&lt;b&gt;&quot;Tom&quot; &amp; &#39;Ana&#39;&lt;/b&gt;');
});

test('el texto del usuario no se convierte en HTML', () => {
  const fila = filaTarea({ id: '1', titulo: '<img src=x onerror=alert(1)>', descripcion: '<script>' });
  assert.doesNotMatch(fila, /<img|<script/);
});

test('la fila muestra prioridad, fecha legible y estado', () => {
  const fila = filaTarea({ id: '1', titulo: 'Leer', fecha: '2026-12-15', prioridad: 'alta', completada: true });
  assert.match(fila, /Prioridad alta/);
  assert.match(fila, /15 dic 2026/);
  assert.match(fila, /class="tarea hecha"/);
  assert.match(fila, / checked>/);
});

test('sin prioridad válida la etiqueta dice media', () => {
  assert.match(filaTarea({ id: '1', titulo: 'x', prioridad: 'urgente' }), /Prioridad media/);
});

test('el mensaje de lista vacía explica el motivo', () => {
  assert.equal(mensajeVacio({ total: 0, enFiltro: 0, filtro: 'todas', busqueda: '' }), SIN_TAREAS);
  assert.equal(mensajeVacio({ total: 2, enFiltro: 0, filtro: 'completadas', busqueda: '' }), 'No hay tareas completadas.');
  assert.equal(mensajeVacio({ total: 2, enFiltro: 2, filtro: 'todas', busqueda: ' xyz ' }), 'Ninguna tarea coincide con "xyz".');
});

test('la lista vacía escapa el mensaje', () => {
  assert.equal(listaHTML([], 'a<b'), '<li class="vacia">a&lt;b</li>');
});
