import { expect } from 'chai';
import { driver } from '../soporte/ganchos.js';
import { PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

describe('HU-08 Priorizar tareas (PF-?)', () => {
  let tablero;

  beforeEach(async () => {
    await new PaginaLogin(driver).entrarComoAdmin();
    tablero = new PaginaTablero(driver);
  });

  it('CP-22 [Feliz] la lista va de prioridad alta a baja', async () => {
    await tablero.crear({ titulo: 'Ordenar el escritorio', prioridad: 'baja' });
    await tablero.crear({ titulo: 'Pagar la luz', prioridad: 'alta' });
    await tablero.crear({ titulo: 'Comprar café', prioridad: 'media' });

    expect(await tablero.titulos()).to.deep.equal(['Pagar la luz', 'Comprar café', 'Ordenar el escritorio']);
    expect(await tablero.prioridadDe('Pagar la luz')).to.equal('Prioridad alta');
    expect(await tablero.prioridadDe('Ordenar el escritorio')).to.equal('Prioridad baja');
  });

  it('CP-23 [Negativa] una prioridad que no existe se toma como media', async () => {
    await tablero.cargarEnAlmacen([
      { id: 'cp23-1', titulo: 'Tarea con prioridad urgente', descripcion: '', fecha: '', prioridad: 'urgente', completada: false },
      { id: 'cp23-2', titulo: 'Tarea baja', descripcion: '', fecha: '', prioridad: 'baja', completada: false },
      { id: 'cp23-3', titulo: 'Tarea alta', descripcion: '', fecha: '', prioridad: 'alta', completada: false }
    ]);

    expect(await tablero.titulos()).to.deep.equal(['Tarea alta', 'Tarea con prioridad urgente', 'Tarea baja']);
    expect(await tablero.prioridadDe('Tarea con prioridad urgente')).to.equal('Prioridad media');

    await tablero.editar('Tarea con prioridad urgente');
    expect(await tablero.valor('tarea-prioridad')).to.equal('media');
  });

  it('CP-24 [Límites] con prioridades iguales manda la más reciente y subir una a alta la pone arriba', async () => {
    for (const titulo of ['Tarea 1', 'Tarea 2', 'Tarea 3']) await tablero.crear({ titulo });
    expect(await tablero.titulos()).to.deep.equal(['Tarea 3', 'Tarea 2', 'Tarea 1']);

    await tablero.editar('Tarea 1');
    await tablero.llenar({ prioridad: 'alta' });
    await tablero.guardar();

    expect(await tablero.titulos()).to.deep.equal(['Tarea 1', 'Tarea 3', 'Tarea 2']);
  });
});
