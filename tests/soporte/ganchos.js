import { spawn } from 'node:child_process';
import { rmSync } from 'node:fs';
import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import addContext from 'mochawesome/addContext.js';
import { CARPETA_TEMPORAL, PAUSA_FINAL, PUERTO, SIN_VENTANA, URL_APP } from './ajustes.js';

let servidor;
export let driver;

async function esperarApp() {
  for (let intento = 0; intento < 50; intento++) {
    try {
      if ((await fetch(URL_APP)).ok) return;
    } catch {}
    await new Promise((listo) => setTimeout(listo, 100));
  }
  throw new Error(`La app no respondió en ${URL_APP}`);
}

export async function mochaGlobalSetup() {
  servidor = spawn(process.execPath, ['app/server.js'], { env: { ...process.env, PORT: String(PUERTO) } });
  await esperarApp();
}

export function mochaGlobalTeardown() {
  servidor?.kill();
  rmSync(CARPETA_TEMPORAL, { recursive: true, force: true });
}

export const mochaHooks = {
  async beforeEach() {
    const opciones = new chrome.Options()
      .addArguments('--window-size=1280,900', '--lang=es')
      .setUserPreferences({ 'download.default_directory': CARPETA_TEMPORAL, 'download.prompt_for_download': false });
    if (SIN_VENTANA) opciones.addArguments('--headless=new');
    // Con LANG en español el campo de fecha espera dd/mm/aaaa aunque el sistema esté en inglés
    const servicio = new chrome.ServiceBuilder().setEnvironment({ ...process.env, LANG: 'es_ES.UTF-8', LANGUAGE: 'es' });
    driver = await new Builder().forBrowser('chrome').setChromeOptions(opciones).setChromeService(servicio).build();
  },

  async afterEach() {
    if (!driver) return;
    try {
      if (PAUSA_FINAL) await driver.sleep(PAUSA_FINAL);
      const captura = await driver.takeScreenshot();
      addContext(this, { title: 'Captura al terminar', value: `data:image/png;base64,${captura}` });
    } finally {
      await driver.quit();
      driver = undefined;
    }
  }
};
