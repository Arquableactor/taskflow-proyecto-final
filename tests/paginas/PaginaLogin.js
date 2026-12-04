import { By, until } from 'selenium-webdriver';
import { ESPERA, URL_APP, pausa } from '../soporte/ajustes.js';

export const ADMIN = { usuario: 'admin', clave: 'TaskFlow2026' };

export class PaginaLogin {
  constructor(driver) {
    this.driver = driver;
  }

  async abrir() {
    await this.driver.get(`${URL_APP}/login.html`);
    await this.driver.wait(until.elementLocated(By.id('form-login')), ESPERA);
    await pausa(this.driver);
  }

  async escribir(id, texto) {
    const campo = await this.driver.findElement(By.id(id));
    await campo.clear();
    await campo.sendKeys(texto);
    await pausa(this.driver);
  }

  async entrar(usuario, clave) {
    await this.escribir('login-usuario', usuario);
    await this.escribir('login-clave', clave);
    await this.driver.findElement(By.id('btn-entrar')).click();
    await pausa(this.driver);
  }

  async entrarComoAdmin() {
    await this.abrir();
    await this.entrar(ADMIN.usuario, ADMIN.clave);
    await this.driver.wait(until.urlContains('index.html'), ESPERA);
  }

  leer(id) {
    return this.driver.findElement(By.id(id)).getText();
  }

  errorUsuario() {
    return this.leer('error-usuario');
  }

  errorClave() {
    return this.leer('error-clave');
  }

  errorGeneral() {
    return this.leer('login-error');
  }

  sesionGuardada() {
    return this.driver.executeScript("return sessionStorage.getItem('taskflow:sesion');");
  }
}
