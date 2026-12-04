import { By, Key, until } from 'selenium-webdriver';
import { ESPERA, URL_APP, pausa } from '../soporte/ajustes.js';

const filaCon = (titulo) =>
  By.xpath(`//li[@data-id][.//p[@class='tarea-titulo' and normalize-space()=${JSON.stringify(titulo)}]]`);

export class PaginaTablero {
  constructor(driver) {
    this.driver = driver;
  }

  elemento(id) {
    return this.driver.findElement(By.id(id));
  }

  async pulsar(id) {
    await this.elemento(id).click();
    await pausa(this.driver);
  }

  async abrir() {
    await this.driver.get(`${URL_APP}/index.html`);
    await pausa(this.driver);
  }

  async cerrarSesion() {
    await this.pulsar('btn-salir');
    await this.driver.wait(until.urlContains('login.html'), ESPERA);
  }

  usuario() {
    return this.elemento('usuario').getText();
  }

  async escribir(id, texto) {
    const campo = await this.elemento(id);
    await campo.clear();
    await campo.sendKeys(texto);
    await pausa(this.driver);
  }

  // dd/mm/aaaa, sin hacer clic para que el cursor empiece en el día
  async escribirFecha(fecha) {
    await this.elemento('tarea-fecha').sendKeys(fecha.replaceAll('/', ''));
    await pausa(this.driver);
  }

  async llenar({ titulo, descripcion, fecha, prioridad }) {
    if (titulo !== undefined) await this.escribir('tarea-titulo', titulo);
    if (descripcion !== undefined) await this.escribir('tarea-descripcion', descripcion);
    if (fecha !== undefined) await this.escribirFecha(fecha);
    if (prioridad !== undefined) {
      await this.elemento('tarea-prioridad').findElement(By.css(`option[value="${prioridad}"]`)).click();
      await pausa(this.driver);
    }
  }

  guardar() {
    return this.pulsar('btn-guardar');
  }

  async crear(datos) {
    await this.llenar(datos);
    await this.guardar();
    await this.driver.wait(until.elementLocated(filaCon(datos.titulo)), ESPERA);
  }

  fila(titulo) {
    return this.driver.findElement(filaCon(titulo));
  }

  async existe(titulo) {
    return (await this.driver.findElements(filaCon(titulo))).length > 0;
  }

  async titulos() {
    const elementos = await this.driver.findElements(By.css('#lista .tarea-titulo'));
    return Promise.all(elementos.map((elemento) => elemento.getText()));
  }

  async prioridadDe(titulo) {
    return (await this.fila(titulo)).findElement(By.css('.etiqueta')).getText();
  }

  async fechaDe(titulo) {
    return (await this.fila(titulo)).findElement(By.css('.tarea-fecha')).getText();
  }

  async accion(titulo, accion) {
    await (await this.fila(titulo)).findElement(By.css(`[data-accion="${accion}"]`)).click();
    await pausa(this.driver);
  }

  editar(titulo) {
    return this.accion(titulo, 'editar');
  }

  completar(titulo) {
    return this.accion(titulo, 'completar');
  }

  async estaCompletada(titulo) {
    return (await (await this.fila(titulo)).getAttribute('class')).split(' ').includes('hecha');
  }

  async responderDialogo(aceptar) {
    const dialogo = await this.driver.wait(until.alertIsPresent(), ESPERA);
    const texto = await dialogo.getText();
    await pausa(this.driver);
    if (aceptar) await dialogo.accept();
    else await dialogo.dismiss();
    await pausa(this.driver);
    return texto;
  }

  async eliminar(titulo, { aceptar = true } = {}) {
    await this.accion(titulo, 'eliminar');
    return this.responderDialogo(aceptar);
  }

  async filtrar(nombre) {
    await this.driver.findElement(By.css(`[data-filtro="${nombre}"]`)).click();
    await pausa(this.driver);
  }

  filtroActivo() {
    return this.driver.findElement(By.css('[data-filtro][aria-pressed="true"]')).getAttribute('data-filtro');
  }

  async buscar(texto) {
    const caja = await this.elemento('buscar');
    await caja.sendKeys(Key.chord(Key.CONTROL, 'a'), Key.BACK_SPACE);
    if (texto) await caja.sendKeys(texto);
    await pausa(this.driver);
  }

  mensajeVacio() {
    return this.driver.findElement(By.css('#lista .vacia')).getText();
  }

  errorTitulo() {
    return this.elemento('error-titulo').getText();
  }

  tituloFormulario() {
    return this.elemento('form-titulo').getText();
  }

  valor(id) {
    return this.elemento(id).getAttribute('value');
  }

  async cifras() {
    const numero = async (id) => Number(await this.elemento(id).getText());
    return {
      total: await numero('total'),
      pendientes: await numero('pendientes'),
      completadas: await numero('completadas'),
      avance: await this.elemento('avance-texto').getText()
    };
  }

  async cargarEnAlmacen(tareas) {
    await this.driver.executeScript("localStorage.setItem('taskflow:tareas', arguments[0]);", JSON.stringify(tareas));
    await this.driver.navigate().refresh();
    await pausa(this.driver);
  }

  exportar() {
    return this.pulsar('btn-exportar');
  }

  // Sin "aceptar" no se espera el diálogo de reemplazo; devuelve su texto o null
  async importar(ruta, { aceptar } = {}) {
    const mensaje = await this.elemento('msg-respaldo');
    const anterior = await mensaje.getText();
    await this.elemento('archivo').sendKeys(ruta);
    const dialogo = aceptar === undefined ? null : await this.responderDialogo(aceptar);
    await this.driver.wait(async () => (await mensaje.getText()) !== anterior, ESPERA);
    await pausa(this.driver);
    return dialogo;
  }

  mensajeRespaldo() {
    return this.elemento('msg-respaldo').getText();
  }
}
