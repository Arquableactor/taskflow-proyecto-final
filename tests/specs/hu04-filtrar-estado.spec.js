import { expect } from 'chai';
import { driver } from '../soporte/ganchos.js';
import { PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

const LEER = 'Leer el capítulo 3';
const PRACTICA = 'Resolver la práctica 2';
const CORREO = 'Enviar correo al profesor';

describe('HU-04 Listar y filtrar por estado (PF-4)', () => {
  let tablero;

  beforeEach(async () => {
    await new PaginaLogin(driver).entrarComoAdmin();
    tablero = new PaginaTablero(driver);
    for (const titulo of [LEER, PRACTICA, CORREO]) await tablero.crear({ titulo });
  });

  it('CP-10 [Feliz] cada filtro muestra solo las tareas de su estado', async () => {
    await tablero.completar(PRACTICA);
    expect(await tablero.estaCompletada(PRACTICA)).to.equal(true);

    await tablero.filtrar('pendientes');
    expect(await tablero.filtroActivo()).to.equal('pendientes');
    expect(await tablero.titulos()).to.have.members([LEER, CORREO]);

    await tablero.filtrar('completadas');
    expect(await tablero.titulos()).to.deep.equal([PRACTICA]);

    await tablero.filtrar('todas');
    expect(await tablero.titulos()).to.have.members([LEER, PRACTICA, CORREO]);
  });

  it('CP-11 [Negativa] sin completadas el filtro avisa y no borra nada', async () => {
    await tablero.filtrar('completadas');

    expect(await tablero.titulos()).to.deep.equal([]);
    expect(await tablero.mensajeVacio()).to.equal('No hay tareas completadas.');
    expect((await tablero.cifras()).total).to.equal(3);
  });

  it('CP-12 [Límites] completar la última pendiente con el filtro puesto vacía la lista', async () => {
    await tablero.completar(LEER);
    await tablero.completar(PRACTICA);
    await tablero.filtrar('pendientes');
    expect(await tablero.titulos()).to.deep.equal([CORREO]);

    await tablero.completar(CORREO);
    expect(await tablero.titulos()).to.deep.equal([]);
    expect(await tablero.mensajeVacio()).to.equal('No hay tareas pendientes.');

    await tablero.filtrar('completadas');
    expect(await tablero.titulos()).to.have.length(3);
  });
});
