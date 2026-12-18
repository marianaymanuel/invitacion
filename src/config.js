/* Valores por defecto. En el sitio publicado se editan en config.js (window.MM_CONFIG). */
const BASE = {
  novia: 'Mariana',
  novio: 'Manuel',
  fecha: '2027-04-24T13:30:00-06:00',
  whatsapp: '50671307873',
  fechaLimite: '20 de febrero de 2027',
  lugarCorto: 'Cartago',
  ceremonia: {
    nombre: 'Iglesia de Tejar',
    hora: '1:30 p. m.',
    direccion: 'Basílica Inmaculada Concepción, Tejar, El Guarco',
    googleMaps: 'https://maps.app.goo.gl/hBGD9WZoHUmGSun3A',
    waze: 'https://waze.com/ul/hd1u21bnh6',
  },
  recepcion: {
    nombre: 'Hacienda Pinares',
    hora: '5:00 p. m.',
    direccion: 'La Carpintera, Tres Ríos',
    googleMaps: 'https://maps.app.goo.gl/sFxmfkwAGV9A2vgbA',
    waze: 'https://waze.com/ul/hd1u231cjt',
  },
  cancionArchivo: 'cancion.mp3',
  cancion: '066HZlam91Y',
};
export const CONFIG = { ...BASE, ...((typeof window !== 'undefined' && window.MM_CONFIG) || {}) };
