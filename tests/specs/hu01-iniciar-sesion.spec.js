import { expect } from 'chai';
import { until } from 'selenium-webdriver';
import { driver } from '../soporte/ganchos.js';
import { ESPERA } from '../soporte/ajustes.js';
import { ADMIN, PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

describe('HU-01 Iniciar sesión (PF-1)', () => {
  let login;

  beforeEach(async () => {
    login = new PaginaLogin(driver);
    await login.abrir();
  });

  it('CP-01 [Feliz] con admin y TaskFlow2026 entra al tablero', async () => {
    await login.entrar(ADMIN.usuario, ADMIN.clave);

    await driver.wait(until.urlContains('index.html'), ESPERA);
    expect(await new PaginaTablero(driver).usuario()).to.equal('admin');
  });

  it('CP-02 [Negativa] con una contraseña equivocada no entra', async () => {
    await login.entrar(ADMIN.usuario, 'ClaveEquivocada1');

    expect(await login.errorGeneral()).to.equal('Usuario o contraseña incorrectos.');
    expect(await driver.getCurrentUrl()).to.contain('login.html');
    expect(await login.sesionGuardada()).to.equal(null);
  });

  it('CP-03 [Límites] campos vacíos, 30/64 caracteres y 31/65 caracteres', async () => {
    await login.entrar('', '');
    expect(await login.errorUsuario()).to.equal('El usuario es obligatorio.');
    expect(await login.errorClave()).to.equal('La contraseña es obligatoria.');

    await login.entrar('u'.repeat(30), 'c'.repeat(64));
    expect(await login.errorUsuario()).to.equal('');
    expect(await login.errorClave()).to.equal('');
    expect(await login.errorGeneral()).to.equal('Usuario o contraseña incorrectos.');

    await login.entrar('u'.repeat(31), 'c'.repeat(65));
    expect(await login.errorUsuario()).to.equal('El usuario no puede tener más de 30 caracteres.');
    expect(await login.errorClave()).to.equal('La contraseña no puede tener más de 64 caracteres.');
    expect(await login.sesionGuardada()).to.equal(null);
  });
});
