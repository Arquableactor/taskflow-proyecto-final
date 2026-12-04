import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const carpeta = fileURLToPath(new URL('.', import.meta.url));
const puerto = Number(process.env.PORT) || 3000;
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8'
};

function texto(res, estado, mensaje) {
  res.writeHead(estado, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(mensaje);
}

createServer(async (req, res) => {
  let ruta;
  try {
    ruta = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return texto(res, 400, 'Ruta inválida');
  }
  if (ruta.endsWith('/')) ruta += 'index.html';

  const archivo = resolve(join(carpeta, ruta));
  if (!archivo.startsWith(carpeta)) return texto(res, 403, 'Acceso denegado');

  try {
    const contenido = await readFile(archivo);
    res.writeHead(200, {
      'Content-Type': tipos[extname(archivo)] ?? 'application/octet-stream',
      'Cache-Control': 'no-store'
    });
    res.end(contenido);
  } catch {
    texto(res, 404, 'No encontrado');
  }
}).listen(puerto, 'localhost', () => console.log(`TaskFlow en http://localhost:${puerto}`));
