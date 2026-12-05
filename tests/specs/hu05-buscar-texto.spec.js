import { expect } from 'chai';
import { driver } from '../soporte/ganchos.js';
import { PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

const INFORME = 'Preparar informe de laboratorio';
const MATERIALES = 'Comprar materiales';
const PARCIAL = 'Estudiar para el parcial';

describe('HU-05 Buscar por texto (PF-5)', () => {
  let tablero;

  beforeEach(async () => {
    await new PaginaLogin(driver).entrarComoAdmin();
    tablero = new PaginaTablero(driver);
    for (const titulo of [INFORME, MATERIALES, PARCIAL]) await tablero.crear({ titulo });
  });

  it('CP-13 [Feliz] encuentra la tarea buscada y al recargar siguen todas', async () => {
    await tablero.buscar('informe');
    expect(await tablero.titulos()).to.deep.equal([INFORME]);

    await driver.navigate().refresh();
    expect(await tablero.titulos()).to.have.members([INFORME, MATERIALES, PARCIAL]);
  });

  it('CP-14 [Negativa] si nada coincide lo dice y no borra tareas', async () => {
    await tablero.buscar('xyz123');

    expect(await tablero.titulos()).to.deep.equal([]);
    expect(await tablero.mensajeVacio()).to.equal('Ninguna tarea coincide con "xyz123".');
    expect((await tablero.cifras()).total).to.equal(3);
  });

  it('CP-15 [Límites] una sola letra en mayúscula ya filtra y al borrarla vuelven todas', async () => {
    await tablero.buscar('C');
    expect(await tablero.titulos()).to.have.members([MATERIALES, PARCIAL]);

    await tablero.buscar('');
    expect(await tablero.titulos()).to.have.length(3);
  });
});
