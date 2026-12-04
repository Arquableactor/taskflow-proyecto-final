import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CLAVE_SESION, entrar, salir, usuarioActivo, validarCredenciales } from '../../app/js/sesion.js';
import { almacenFalso } from './almacen-falso.js';

test('con las credenciales correctas abre la sesión', () => {
  const almacen = almacenFalso();
  assert.equal(entrar('admin', 'TaskFlow2026', almacen).ok, true);
  assert.equal(usuarioActivo(almacen), 'admin');
});

test('ignora los espacios alrededor del usuario', () => {
  const almacen = almacenFalso();
  assert.equal(entrar('  admin  ', 'TaskFlow2026', almacen).ok, true);
  assert.equal(usuarioActivo(almacen), 'admin');
});

test('con una contraseña equivocada no guarda la sesión', () => {
  const almacen = almacenFalso();
  const { ok, errores } = entrar('admin', 'otra', almacen);
  assert.equal(ok, false);
  assert.equal(errores.general, 'Usuario o contraseña incorrectos.');
  assert.equal(usuarioActivo(almacen), null);
});

test('pide usuario y contraseña', () => {
  const { errores } = validarCredenciales('', '');
  assert.equal(errores.usuario, 'El usuario es obligatorio.');
  assert.equal(errores.clave, 'La contraseña es obligatoria.');
  assert.equal(errores.general, undefined);
});

test('acepta 30 y 64 caracteres pero no 31 y 65', () => {
  assert.equal(validarCredenciales('u'.repeat(30), 'c'.repeat(64)).errores.usuario, undefined);
  const { errores } = validarCredenciales('u'.repeat(31), 'c'.repeat(65));
  assert.equal(errores.usuario, 'El usuario no puede tener más de 30 caracteres.');
  assert.equal(errores.clave, 'La contraseña no puede tener más de 64 caracteres.');
});

test('salir borra la sesión', () => {
  const almacen = almacenFalso({ [CLAVE_SESION]: 'admin' });
  salir(almacen);
  assert.equal(usuarioActivo(almacen), null);
});
