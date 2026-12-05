import { expect } from 'chai';
import { driver } from '../soporte/ganchos.js';
import { PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

describe('HU-09 Ver avance y contadores (PF-9)', () => {
  let tablero;

  beforeEach(async () => {
    await new PaginaLogin(driver).entrarComoAdmin();
    tablero = new PaginaTablero(driver);
  });

  it('CP-25 [Feliz] completar una tarea mueve los contadores y el avance', async () => {
    for (const titulo of ['Lavar la ropa', 'Hacer la tarea de física', 'Ir al banco', 'Regar las plantas']) {
      await tablero.crear({ titulo });
    }
    expect(await tablero.cifras()).to.deep.equal({ total: 4, pendientes: 4, completadas: 0, avance: '0%' });

    await tablero.completar('Ir al banco');

    expect(await tablero.cifras()).to.deep.equal({ total: 4, pendientes: 3, completadas: 1, avance: '25%' });
  });

  it('CP-26 [Negativa] filtrar o buscar no cambia los contadores', async () => {
    await tablero.crear({ titulo: 'Lavar la ropa' });
    await tablero.crear({ titulo: 'Ir al banco' });
    await tablero.completar('Ir al banco');
    const esperado = { total: 2, pendientes: 1, completadas: 1, avance: '50%' };

    await tablero.filtrar('completadas');
    expect(await tablero.cifras()).to.deep.equal(esperado);

    await tablero.filtrar('todas');
    await tablero.buscar('ropa');
    expect(await tablero.titulos()).to.deep.equal(['Lavar la ropa']);
    expect(await tablero.cifras()).to.deep.equal(esperado);
  });

  it('CP-27 [Límites] el avance redondea hacia abajo y llega a 100% solo con todo completado', async () => {
    for (const titulo of ['Uno', 'Dos', 'Tres']) await tablero.crear({ titulo });

    await tablero.completar('Uno');
    expect((await tablero.cifras()).avance).to.equal('33%');

    await tablero.completar('Dos');
    expect((await tablero.cifras()).avance).to.equal('66%');

    await tablero.completar('Tres');
    expect(await tablero.cifras()).to.deep.equal({ total: 3, pendientes: 0, completadas: 3, avance: '100%' });
  });
});
