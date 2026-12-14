import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

/* Crea boda.ics (evento para Calendario de iPhone/Mac) con los datos de public/config.js */
function eventoIcs() {
  const ctx = { window: {} };
  vm.runInNewContext(readFileSync(new URL('./public/config.js', import.meta.url), 'utf8'), ctx);
  const c = ctx.window.MM_CONFIG || {};
  const ini = new Date(c.fecha);
  if (isNaN(ini)) return null;
  const fin = new Date(ini.getTime() + 10 * 3600000);
  const utc = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const esc = (t) => String(t || '').replace(/[\\,;]/g, (m) => '\\' + m);
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Invitacion//Boda//ES', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', `UID:boda-${utc(ini)}@invitacion`, 'DTSTAMP:' + utc(new Date()),
    'DTSTART:' + utc(ini), 'DTEND:' + utc(fin),
    'SUMMARY:' + esc(`Boda de ${c.novia} & ${c.novio}`),
    'LOCATION:' + esc((c.ceremonia && c.ceremonia.direccion) || c.lugarCorto),
    'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Boda mañana', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
}
const calendario = () => ({
  name: 'boda-ics',
  configureServer(server) {
    server.middlewares.use('/boda.ics', (_req, res) => { res.setHeader('Content-Type', 'text/calendar; charset=utf-8'); res.end(eventoIcs() || ''); });
  },
  generateBundle() {
    const ics = eventoIcs();
    if (ics) this.emitFile({ type: 'asset', fileName: 'boda.ics', source: ics });
  },
});

// "npm run build"          → carpeta dist/ lista para GitHub Pages
// "npm run build:lienzo"   → mm3.js + mm3.css para el lienzo de diseño (usa el React de la página)
export default defineConfig(({ mode }) => {
  const lienzo = mode === 'lienzo';
  return {
    base: './',
    plugins: [react(), tailwindcss(), ...(lienzo ? [] : [calendario()])],
    define: lienzo ? { 'process.env.NODE_ENV': '"production"' } : {},
    resolve: lienzo
      ? { alias: [{ find: /^react\/jsx(-dev)?-runtime$/, replacement: fileURLToPath(new URL('./src/lienzo-jsx.js', import.meta.url)) }] }
      : {},
    build: lienzo
      ? {
          outDir: 'dist-lienzo',
          copyPublicDir: false,
          cssCodeSplit: false,
          assetsInlineLimit: 0,
          rollupOptions: {
            input: 'src/lienzo.jsx',
            external: ['react', 'react-dom'],
            output: {
              format: 'iife',
              globals: { react: 'React', 'react-dom': 'ReactDOM' },
              entryFileNames: 'mm3.js',
              assetFileNames: (a) => ((a.names?.[0] || a.name || '').endsWith('.css') ? 'mm3.css' : 'img/[name][extname]'),
              inlineDynamicImports: true,
            },
          },
        }
      : { outDir: 'dist', assetsInlineLimit: 0 },
  };
});
