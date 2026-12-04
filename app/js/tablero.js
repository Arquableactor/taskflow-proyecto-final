import { guardarTareas, leerTareas } from './almacen.js';
import {
  LIMITE_DESCRIPCION, LIMITE_TITULO, PRIORIDAD_INICIAL,
  buscar, filtrarPorEstado, ordenarPorPrioridad, prioridadDe, resumen, revisarTarea
} from './reglas.js';
import { listaHTML, mensajeVacio } from './vista.js';
import { NOMBRE_ARCHIVO, TAMANO_MAXIMO, exportar, importar } from './respaldo.js';
import { salir, usuarioActivo } from './sesion.js';

const $ = (selector) => document.querySelector(selector);

const formulario = $('#form-tarea');
const campos = { titulo: $('#tarea-titulo'), descripcion: $('#tarea-descripcion'), fecha: $('#tarea-fecha') };
const selectorPrioridad = $('#tarea-prioridad');
const lista = $('#lista');
const cajaBusqueda = $('#buscar');
const botonesFiltro = document.querySelectorAll('[data-filtro]');
const selectorArchivo = $('#archivo');
const mensajeRespaldo = $('#msg-respaldo');

let tareas = leerTareas();
let filtro = 'todas';
let idEnEdicion = null;

campos.titulo.maxLength = LIMITE_TITULO;
campos.descripcion.maxLength = LIMITE_DESCRIPCION;
$('#usuario').textContent = usuarioActivo();

function pintar() {
  const enFiltro = filtrarPorEstado(tareas, filtro);
  const visibles = ordenarPorPrioridad(buscar(enFiltro, cajaBusqueda.value));
  const vacio = mensajeVacio({ total: tareas.length, enFiltro: enFiltro.length, filtro, busqueda: cajaBusqueda.value });
  lista.innerHTML = listaHTML(visibles, vacio);

  const cifras = resumen(tareas);
  $('#total').textContent = cifras.total;
  $('#pendientes').textContent = cifras.pendientes;
  $('#completadas').textContent = cifras.completadas;
  $('#avance-texto').textContent = `${cifras.avance}%`;
  $('#avance-barra').value = cifras.avance;

  botonesFiltro.forEach((boton) => boton.setAttribute('aria-pressed', String(boton.dataset.filtro === filtro)));
}

function guardarYPintar() {
  const alerta = $('#alerta');
  try {
    guardarTareas(tareas);
    alerta.hidden = true;
  } catch {
    alerta.textContent = 'No se pudieron guardar los cambios en este navegador.';
    alerta.hidden = false;
  }
  pintar();
}

function mostrarErrores(errores) {
  for (const [nombre, campo] of Object.entries(campos)) {
    $(`#error-${nombre}`).textContent = errores[nombre] ?? '';
    campo.setAttribute('aria-invalid', errores[nombre] ? 'true' : 'false');
  }
  Object.entries(campos).find(([nombre]) => errores[nombre])?.[1].focus();
}

function modoNueva() {
  idEnEdicion = null;
  formulario.reset();
  selectorPrioridad.value = PRIORIDAD_INICIAL;
  mostrarErrores({});
  $('#form-titulo').textContent = 'Nueva tarea';
  $('#btn-guardar').textContent = 'Agregar tarea';
  $('#btn-cancelar').hidden = true;
}

function modoEdicion(tarea) {
  idEnEdicion = tarea.id;
  campos.titulo.value = tarea.titulo;
  campos.descripcion.value = tarea.descripcion ?? '';
  campos.fecha.value = tarea.fecha ?? '';
  selectorPrioridad.value = prioridadDe(tarea.prioridad);
  mostrarErrores({});
  $('#form-titulo').textContent = 'Editar tarea';
  $('#btn-guardar').textContent = 'Guardar cambios';
  $('#btn-cancelar').hidden = false;
  campos.titulo.focus();
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const { datos, errores, valida } = revisarTarea({
    titulo: campos.titulo.value,
    descripcion: campos.descripcion.value,
    fecha: campos.fecha.value
  });
  mostrarErrores(errores);
  if (!valida) return;

  const cambios = { ...datos, prioridad: prioridadDe(selectorPrioridad.value) };
  tareas = idEnEdicion
    ? tareas.map((tarea) => (tarea.id === idEnEdicion ? { ...tarea, ...cambios } : tarea))
    : [{ id: crypto.randomUUID(), ...cambios, completada: false }, ...tareas];

  modoNueva();
  guardarYPintar();
  campos.titulo.focus();
});

$('#btn-cancelar').addEventListener('click', modoNueva);

lista.addEventListener('click', (evento) => {
  const control = evento.target.closest('[data-accion]');
  if (!control) return;
  const id = control.closest('[data-id]').dataset.id;
  const tarea = tareas.find((t) => t.id === id);
  if (!tarea) return;

  if (control.dataset.accion === 'completar') {
    tareas = tareas.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t));
    guardarYPintar();
    lista.querySelector(`[data-id="${CSS.escape(id)}"] [data-accion="completar"]`)?.focus();
  } else if (control.dataset.accion === 'editar') {
    modoEdicion(tarea);
  } else if (confirm(`¿Eliminar la tarea "${tarea.titulo}"?`)) {
    tareas = tareas.filter((t) => t.id !== id);
    if (idEnEdicion === id) modoNueva();
    guardarYPintar();
  }
});

botonesFiltro.forEach((boton) => boton.addEventListener('click', () => {
  filtro = boton.dataset.filtro;
  pintar();
}));

cajaBusqueda.addEventListener('input', pintar);

$('#btn-salir').addEventListener('click', () => {
  salir();
  location.replace('login.html');
});

function avisar(texto, esError = false) {
  mensajeRespaldo.textContent = texto;
  mensajeRespaldo.classList.toggle('error', esError);
}

$('#btn-exportar').addEventListener('click', () => {
  if (tareas.length === 0) {
    avisar('No hay tareas para exportar.', true);
    return;
  }
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(new Blob([exportar(tareas)], { type: 'application/json' }));
  enlace.download = NOMBRE_ARCHIVO;
  enlace.click();
  setTimeout(() => URL.revokeObjectURL(enlace.href));
  avisar(`Tareas exportadas: ${tareas.length}.`);
});

$('#btn-importar').addEventListener('click', () => selectorArchivo.click());

selectorArchivo.addEventListener('change', async () => {
  const archivo = selectorArchivo.files[0];
  selectorArchivo.value = '';
  if (!archivo) return;

  try {
    if (archivo.size > TAMANO_MAXIMO) throw new Error('El archivo es demasiado grande.');
    const { tareas: nuevas, descartadas } = importar(await archivo.text());
    const reemplazar = tareas.length === 0 ||
      confirm(`Se reemplazarán tus ${tareas.length} tareas actuales por las ${nuevas.length} del archivo. ¿Continuar?`);
    if (!reemplazar) {
      avisar('Importación cancelada. Tus tareas no cambiaron.');
      return;
    }
    tareas = nuevas;
    modoNueva();
    guardarYPintar();
    avisar(`Tareas importadas: ${nuevas.length}.` +
      (descartadas ? ` Descartadas por inválidas o repetidas: ${descartadas}.` : ''));
  } catch (error) {
    avisar(error.message, true);
  }
});

pintar();
