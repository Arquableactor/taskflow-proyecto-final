import { readFileSync } from 'node:fs';
import { expect } from 'chai';
import { driver } from '../soporte/ganchos.js';
import { crearArchivo, esperarDescarga } from '../soporte/ajustes.js';
import { PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

const EXPOSICION = 'Preparar la exposición';
const APUNTES = 'Imprimir los apuntes';

describe('HU-10 Exportar e importar tareas (PF-10)', () => {
  let tablero;

  beforeEach(async () => {
    await new PaginaLogin(driver).entrarComoAdmin();
    tablero = new PaginaTablero(driver);
  });

  it('CP-28 [Feliz] exporta las tareas y las recupera importando el archivo', async () => {
    await tablero.crear({ titulo: EXPOSICION, prioridad: 'alta' });
    await tablero.crear({ titulo: APUNTES });

    await tablero.exportar();
    expect(await tablero.mensajeRespaldo()).to.equal('Tareas exportadas: 2.');
    const archivo = await esperarDescarga('taskflow-tareas.json');
    const enArchivo = JSON.parse(readFileSync(archivo, 'utf8')).map((tarea) => tarea.titulo);
    expect(enArchivo).to.have.members([EXPOSICION, APUNTES]);

    await tablero.eliminar(APUNTES);
    const dialogo = await tablero.importar(archivo, { aceptar: true });

    expect(dialogo).to.equal('Se reemplazarán tus 1 tareas actuales por las 2 del archivo. ¿Continuar?');
    expect(await tablero.mensajeRespaldo()).to.equal('Tareas importadas: 2.');
    expect(await tablero.titulos()).to.deep.equal([EXPOSICION, APUNTES]);
    expect(await tablero.prioridadDe(EXPOSICION)).to.equal('Prioridad alta');
  });

  it('CP-29 [Negativa] un archivo que no es JSON se rechaza sin tocar las tareas', async () => {
    await tablero.crear({ titulo: EXPOSICION });

    await tablero.importar(crearArchivo('cp29-invalido.json', 'esto no es JSON'));

    expect(await tablero.mensajeRespaldo()).to.equal('El archivo no contiene JSON válido.');
    expect(await tablero.titulos()).to.deep.equal([EXPOSICION]);
    expect((await tablero.cifras()).total).to.equal(1);
  });

  it('CP-30 [Límites] importa un archivo de 1.000.000 bytes y rechaza uno de 1.000.001', async () => {
    const contenido = JSON.stringify([{ id: 'cp30-1', titulo: 'Tarea del archivo grande' }]).padEnd(1_000_000, ' ');

    await tablero.importar(crearArchivo('cp30-1000000.json', contenido));
    expect(await tablero.mensajeRespaldo()).to.equal('Tareas importadas: 1.');
    expect(await tablero.titulos()).to.deep.equal(['Tarea del archivo grande']);

    await tablero.importar(crearArchivo('cp30-1000001.json', `${contenido} `));
    expect(await tablero.mensajeRespaldo()).to.equal('El archivo es demasiado grande.');
    expect(await tablero.titulos()).to.deep.equal(['Tarea del archivo grande']);
  });
});
