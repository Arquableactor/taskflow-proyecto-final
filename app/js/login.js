import { entrar, usuarioActivo } from './sesion.js';

if (usuarioActivo()) location.replace('index.html');

const formulario = document.querySelector('#form-login');
const campos = { usuario: formulario.elements.usuario, clave: formulario.elements.clave };

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const { ok, errores } = entrar(campos.usuario.value, campos.clave.value);
  if (ok) {
    location.replace('index.html');
    return;
  }

  for (const [nombre, campo] of Object.entries(campos)) {
    document.querySelector(`#error-${nombre}`).textContent = errores[nombre] ?? '';
    campo.setAttribute('aria-invalid', errores[nombre] ? 'true' : 'false');
  }
  document.querySelector('#login-error').textContent = errores.general ?? '';

  const conError = Object.keys(campos).find((nombre) => errores[nombre]);
  campos[conError ?? 'clave'].focus();
});
