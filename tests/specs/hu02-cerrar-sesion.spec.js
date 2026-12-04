import { expect } from 'chai';
import { until } from 'selenium-webdriver';
import { driver } from '../soporte/ganchos.js';
import { ESPERA } from '../soporte/ajustes.js';
import { PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

describe('HU-02 Cerrar sesión (PF-?)', () => {
  let login;
  let tablero;

  beforeEach(async () => {
    login = new PaginaLogin(driver);
    await login.entrarComoAdmin();
    tablero = new PaginaTablero(driver);
  });

  it('CP-04 [Feliz] cierra la sesión y vuelve al login', async () => {
    await tablero.cerrarSesion();

    expect(await driver.getCurrentUrl()).to.contain('login.html');
    expect(await login.sesionGuardada()).to.equal(null);
  });

  it('CP-05 [Negativa] después de salir el tablero no abre escribiendo la dirección', async () => {
    await tablero.cerrarSesion();
    await tablero.abrir();

    await driver.wait(until.urlContains('login.html'), ESPERA);
    expect(await driver.getCurrentUrl()).to.not.contain('index.html');
    expect(await login.sesionGuardada()).to.equal(null);
  });

  it('CP-06 [Límites] salir y volver a entrar no borra las tareas', async () => {
    await tablero.crear({ titulo: 'Repasar apuntes de la semana' });
    await tablero.cerrarSesion();
    await login.entrarComoAdmin();

    expect(await tablero.titulos()).to.deep.equal(['Repasar apuntes de la semana']);
    expect((await tablero.cifras()).total).to.equal(1);
  });
});
