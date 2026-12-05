import { expect } from 'chai';
import { driver } from '../soporte/ganchos.js';
import { PaginaLogin } from '../paginas/PaginaLogin.js';
import { PaginaTablero } from '../paginas/PaginaTablero.js';

describe('HU-03 Crear tarea (PF-3)', () => {
  let tablero;

  beforeEach(async () => {
    await new PaginaLogin(driver).entrarComoAdmin();
    tablero = new PaginaTablero(driver);
  });

  it('CP-07 [Feliz] crea una tarea con todos los campos', async () => {
    await tablero.crear({
      titulo: 'Entregar práctica de Selenium',
      descripcion: 'Subir el enlace del repositorio a la plataforma',
      fecha: '15/12/2026',
      prioridad: 'alta'
    });

    expect(await tablero.titulos()).to.deep.equal(['Entregar práctica de Selenium']);
    expect(await tablero.fechaDe('Entregar práctica de Selenium')).to.equal('15 dic 2026');
    expect(await tablero.prioridadDe('Entregar práctica de Selenium')).to.equal('Prioridad alta');
    expect(await tablero.cifras()).to.include({ total: 1, pendientes: 1 });
  });

  it('CP-08 [Negativa] un título de solo espacios no se acepta', async () => {
    await tablero.llenar({ titulo: '   ', descripcion: 'Sin título' });
    await tablero.guardar();

    expect(await tablero.errorTitulo()).to.equal('El título es obligatorio.');
    expect(await tablero.titulos()).to.deep.equal([]);
    expect((await tablero.cifras()).total).to.equal(0);
  });

  it('CP-09 [Límites] título de 100 caracteres sí; el de 101 se corta en 100', async () => {
    await tablero.crear({ titulo: 'A'.repeat(100) });
    expect(await tablero.existe('A'.repeat(100))).to.equal(true);

    await tablero.llenar({ titulo: 'B'.repeat(101) });
    expect(await tablero.valor('tarea-titulo')).to.have.length(100);
    await tablero.guardar();

    expect(await tablero.existe('B'.repeat(100))).to.equal(true);
    expect((await tablero.cifras()).total).to.equal(2);
  });
});
