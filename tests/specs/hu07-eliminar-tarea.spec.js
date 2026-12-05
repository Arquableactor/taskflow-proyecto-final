import { expect } from 'chai';
import { driver } from '../soporte/ganchos.js';
import { PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

const INSCRIPCION = 'Pagar la inscripción';
const ASESOR = 'Llamar al asesor';

describe('HU-07 Eliminar tarea (PF-7)', () => {
  let tablero;

  beforeEach(async () => {
    await new PaginaLogin(driver).entrarComoAdmin();
    tablero = new PaginaTablero(driver);
    await tablero.crear({ titulo: INSCRIPCION });
    await tablero.crear({ titulo: ASESOR });
  });

  it('CP-19 [Feliz] al confirmar la tarea desaparece', async () => {
    const dialogo = await tablero.eliminar(INSCRIPCION);

    expect(dialogo).to.equal(`¿Eliminar la tarea "${INSCRIPCION}"?`);
    expect(await tablero.titulos()).to.deep.equal([ASESOR]);
    expect((await tablero.cifras()).total).to.equal(1);
  });

  it('CP-20 [Negativa] al cancelar la tarea se queda', async () => {
    await tablero.eliminar(INSCRIPCION, { aceptar: false });

    expect(await tablero.titulos()).to.have.members([INSCRIPCION, ASESOR]);
    expect((await tablero.cifras()).total).to.equal(2);
  });

  it('CP-21 [Límites] al borrar la última queda el mensaje de lista vacía y todo en cero', async () => {
    await tablero.eliminar(INSCRIPCION);
    await tablero.eliminar(ASESOR);

    expect(await tablero.mensajeVacio()).to.equal('Todavía no tienes tareas. Agrega la primera con el formulario.');
    expect(await tablero.cifras()).to.deep.equal({ total: 0, pendientes: 0, completadas: 0, avance: '0%' });
  });
});
