import { CONFIG } from './config.js';

export const MESES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
export const DIAS = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
export const FECHA = new Date(CONFIG.fecha);
const ok = !isNaN(FECHA.getTime());
const dos = (n) => String(n).padStart(2, '0');

export const fechaTexto = ok ? `${FECHA.getDate()} · ${MESES[FECHA.getMonth()]} · ${FECHA.getFullYear()}` : '[Fecha]';
export const fechaCorta = ok ? `${dos(FECHA.getDate())}.${dos(FECHA.getMonth() + 1)}.${FECHA.getFullYear()}` : '[Fecha]';
export const fechaLarga = ok
  ? `${DIAS[FECHA.getDay()][0].toUpperCase()}${DIAS[FECHA.getDay()].slice(1)}, ${FECHA.getDate()} de ${MESES[FECHA.getMonth()]} de ${FECHA.getFullYear()}`
  : '[Fecha]';
export const horaTexto = (() => {
  if (!ok) return '[Hora]';
  const h = FECHA.getHours(), m = FECHA.getMinutes();
  return `A las ${((h + 11) % 12) + 1}:${dos(m)} ${h < 12 ? 'a. m.' : 'p. m.'}`;
})();

/* medida en "unidades de mesa": el diseño se trazó a 600 px de ancho */
export const u = (n) => `calc(var(--u) * ${n})`;

/* Calendario y mapas */
const utc = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const fin = ok ? new Date(FECHA.getTime() + 10 * 3600000) : FECHA;
const titulo = `Boda de ${CONFIG.novia} & ${CONFIG.novio}`;
const lugarCal = CONFIG.ceremonia.direccion || CONFIG.lugarCorto || '';
export const calGoogle = ok
  ? `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(titulo)}&dates=${utc(FECHA)}/${utc(fin)}&location=${encodeURIComponent(lugarCal)}`
  : '#';
export const calOutlook = ok
  ? `https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=${encodeURIComponent(titulo)}&startdt=${encodeURIComponent(FECHA.toISOString())}&enddt=${encodeURIComponent(fin.toISOString())}&location=${encodeURIComponent(lugarCal)}`
  : '#';
export const mapa = (dir, app) => {
  const q = (dir || '').trim();
  if (!q) return '#';
  return app === 'waze'
    ? `https://waze.com/ul?q=${encodeURIComponent(q)}&navigate=yes`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
};

export const reduceMovimiento = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* curvas de animación de la casa */
export const SUAVE = [0.2, 0.7, 0.2, 1];
export const PAPEL = { type: 'spring', stiffness: 120, damping: 18, mass: 0.9 };
