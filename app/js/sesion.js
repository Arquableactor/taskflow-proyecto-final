export const CLAVE_SESION = 'taskflow:sesion';
export const LIMITE_USUARIO = 30;
export const LIMITE_CLAVE = 64;

const CUENTA = { usuario: 'admin', clave: 'TaskFlow2026' };

export function validarCredenciales(usuario, clave) {
  const nombre = String(usuario ?? '').trim();
  const contrasena = String(clave ?? '');
  const errores = {};

  if (!nombre) errores.usuario = 'El usuario es obligatorio.';
  else if (nombre.length > LIMITE_USUARIO) errores.usuario = `El usuario no puede tener más de ${LIMITE_USUARIO} caracteres.`;

  if (!contrasena) errores.clave = 'La contraseña es obligatoria.';
  else if (contrasena.length > LIMITE_CLAVE) errores.clave = `La contraseña no puede tener más de ${LIMITE_CLAVE} caracteres.`;

  if (Object.keys(errores).length === 0 && (nombre !== CUENTA.usuario || contrasena !== CUENTA.clave)) {
    errores.general = 'Usuario o contraseña incorrectos.';
  }
  return { nombre, errores };
}

export function entrar(usuario, clave, almacen = globalThis.sessionStorage) {
  const { nombre, errores } = validarCredenciales(usuario, clave);
  const ok = Object.keys(errores).length === 0;
  if (ok) almacen.setItem(CLAVE_SESION, nombre);
  return { ok, errores };
}

export function usuarioActivo(almacen = globalThis.sessionStorage) {
  return almacen.getItem(CLAVE_SESION);
}

export function salir(almacen = globalThis.sessionStorage) {
  almacen.removeItem(CLAVE_SESION);
}
