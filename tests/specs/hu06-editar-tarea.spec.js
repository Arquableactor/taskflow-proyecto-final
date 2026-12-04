import { expect } from 'chai';
import { driver } from '../soporte/ganchos.js';
import { PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

const ORIGINAL = 'Revisar correo';

describe('HU-06 Editar tarea (PF-?)', () => {
  let tablero;

  beforeEach(async () => {
    await new PaginaLogin(driver).entrarComoAdmin();
    tablero = new PaginaTablero(driver);
    await tablero.crear({ titulo: ORIGINAL, fecha: '01/12/2026', prioridad: 'media' });
    await tablero.editar(ORIGINAL);
  });

  it('CP-16 [Feliz] cambia el título y la prioridad', async () => {
    expect(await tablero.tituloFormulario()).to.equal('Editar tarea');

    await tablero.llenar({ titulo: 'Revisar correo institucional', prioridad: 'alta' });
    await tablero.guardar();

    expect(await tablero.titulos()).to.deep.equal(['Revisar correo institucional']);
    expect(await tablero.prioridadDe('Revisar correo institucional')).to.equal('Prioridad alta');
    expect(await tablero.tituloFormulario()).to.equal('Nueva tarea');
    expect((await tablero.cifras()).total).to.equal(1);
  });

  it('CP-17 [Negativa] con el título vacío no guarda y la tarea queda igual', async () => {
    await tablero.llenar({ titulo: '' });
    await tablero.guardar();

    expect(await tablero.errorTitulo()).to.equal('El título es obligatorio.');
    expect(await tablero.tituloFormulario()).to.equal('Editar tarea');
    expect(await tablero.titulos()).to.deep.equal([ORIGINAL]);
  });

  it('CP-18 [Límites] acepta el 29 de febrero de un año bisiesto', async () => {
    await tablero.llenar({ fecha: '29/02/2028' });
    await tablero.guardar();

    expect(await tablero.fechaDe(ORIGINAL)).to.equal('29 feb 2028');
    expect(await tablero.tituloFormulario()).to.equal('Nueva tarea');
  });
});
