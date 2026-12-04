const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

// Se trabaja con el texto AAAA-MM-DD; new Date('AAAA-MM-DD') lo toma en UTC y en RD daría el día anterior
export function fechaValida(texto) {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto ?? '');
  if (!partes) return false;
  const [anio, mes, dia] = partes.slice(1).map(Number);
  const fecha = new Date(Date.UTC(anio, mes - 1, dia));
  return fecha.getUTCFullYear() === anio && fecha.getUTCMonth() === mes - 1 && fecha.getUTCDate() === dia;
}

export function fechaLegible(texto) {
  if (!fechaValida(texto)) return '';
  const [anio, mes, dia] = texto.split('-').map(Number);
  return `${dia} ${MESES[mes - 1]} ${anio}`;
}
