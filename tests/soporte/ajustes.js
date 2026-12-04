import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const PUERTO = Number(process.env.PUERTO_PRUEBAS) || 3100;
export const URL_APP = `http://localhost:${PUERTO}`;
export const ESPERA = 5000;
export const SIN_VENTANA = process.env.HEADLESS === '1';
export const PAUSA_FINAL = Number(process.env.PAUSA_MS) || 0;
const PASO = Number(process.env.PASO_MS) || 0;

// Aquí descarga Chrome y aquí se crean los JSON que se importan
export const CARPETA_TEMPORAL = mkdtempSync(join(tmpdir(), 'taskflow-'));

export async function pausa(driver) {
  if (PASO) await driver.sleep(PASO);
}

export function crearArchivo(nombre, contenido) {
  const ruta = join(CARPETA_TEMPORAL, nombre);
  writeFileSync(ruta, contenido);
  return ruta;
}

export async function esperarDescarga(nombre) {
  const ruta = join(CARPETA_TEMPORAL, nombre);
  for (let ms = 0; ms < ESPERA; ms += 100) {
    if (existsSync(ruta)) return ruta;
    await new Promise((listo) => setTimeout(listo, 100));
  }
  throw new Error(`No se descargó ${nombre}`);
}
