import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMM, useVuelo } from '../estado.jsx';
import { A } from '../assets.js';
import { CONFIG } from '../config.js';
import { fechaCorta, fechaLarga, horaTexto, calGoogle, calOutlook, mapa, SUAVE } from '../util.js';
import { Pagina, Nav, Revela, Titulo, Boton, Divisor } from './comunes.jsx';

/* un solo botón: al tocarlo se despliegan las opciones de calendario */
function AgregarCalendario() {
  const [abierto, setAbierto] = useState(false);
  const opciones = [
    ['Google Calendar', calGoogle, { target: '_blank', rel: 'noopener' }],
    ['Calendario de iPhone / Mac', './boda.ics', {}],
    ['Outlook', calOutlook, { target: '_blank', rel: 'noopener' }],
  ];
  return (
    <div className="relative mt-4">
      <Boton type="button" onClick={() => setAbierto((v) => !v)} aria-expanded={abierto}>
        Agregar al calendario
        <motion.span aria-hidden="true" className="ml-2 inline-block text-[11px]" animate={{ rotate: abierto ? 180 : 0 }}>▾</motion.span>
      </Boton>
      <AnimatePresence initial={false}>
        {abierto && (
          <motion.div key="cal" className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: SUAVE }}>
            <div className="mx-auto mt-3 flex max-w-[280px] flex-col gap-2">
              {opciones.map(([t, href, extra], i) => (
                <motion.a key={t} href={href} {...extra} onClick={() => setTimeout(() => setAbierto(false), 300)}
                  initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * i }}
                  className="flex min-h-11 items-center justify-center rounded-[12px] border border-oro/70 bg-[#FBF8F0] px-4 text-[17px] text-olivo no-underline shadow-[0_3px_8px_rgba(40,40,15,.12)] active:scale-[.98]">
                  {t}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* tarjeta suelta de papelería */
function Tarjeta({ rot = 0, delay = 0, children, className = '' }) {
  return (
    <motion.div
      className={`relative papel px-6 pb-8 pt-9 text-center ${className}`}
      style={{ boxShadow: '0 2px 0 rgba(255,255,255,.6) inset, 1px 2px 2px rgba(40,30,15,.18), 8px 18px 30px rgba(40,30,15,.16)' }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay, type: 'spring', stiffness: 90, damping: 15 }}
    >
      <span className="marco-foil absolute inset-2 opacity-70" />
      {children}
    </motion.div>
  );
}

const TELAS = [['#45432B', 'Verde olivo'], ['#5A2A2B', 'Vino'], ['#1F2A44', 'Azul marino'], ['#FFFFFF', 'Blanco'], ['#E2B8B4', 'Palo rosa'], ['#D8CBB3', 'Arena']];
const DENTADO = (() => {
  const n = 7, a = 4.5, p = [];
  for (let i = 0; i <= n; i++) { p.push(`${(100 * i / n).toFixed(1)}% 0`); if (i < n) p.push(`${(100 * (i + 0.5) / n).toFixed(1)}% ${a}%`); }
  p.push('100% 100%');
  for (let i = n; i >= 0; i--) { p.push(`${(100 * i / n).toFixed(1)}% 100%`); if (i > 0) p.push(`${(100 * (i - 0.5) / n).toFixed(1)}% ${100 - a}%`); }
  return `polygon(${p.join(',')})`;
})();

const PREGUNTAS = [
  ['¿Hay estacionamiento en el lugar?', 'Sí, el lugar cuenta con un amplio espacio para poder estacionarse.'],
  ['¿Puedo llevar acompañante?', 'Con mucho cariño, hemos reservado un lugar especial para cada uno de nuestros invitados, por eso agradecemos que nos acompañen únicamente las personas incluidas en la invitación.'],
  ['¿Qué hago si tengo alguna alergia o dieta especial?', 'Indícalo en el formulario de confirmación y lo tendremos en cuenta.'],
  ['¿Hasta cuándo puedo confirmar?', 'Por favor confirmar a más tardar el día 20 de febrero de 2027.'],
];

function Preguntas() {
  const [abierta, setAbierta] = useState(0);
  return (
    <div className="mx-auto mt-10 flex w-full max-w-[760px] flex-col gap-3.5 text-left">
      {PREGUNTAS.map(([q, a], i) => {
        const open = abierta === i;
        return (
          <Revela key={q} delay={i * 0.06} y={18}>
            <button type="button" onClick={() => setAbierta(open ? -1 : i)} aria-expanded={open}
              className="flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 border border-oro/70 bg-papel px-5 py-3.5 text-left text-[21px] text-tinta">
              <span>{q}</span>
              <motion.span aria-hidden="true" className="text-[26px] text-oro" animate={{ rotate: open ? 45 : 0 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div key="r" className="overflow-hidden border border-t-0 border-oro/70 bg-[#FBFAF6]"
                  initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: SUAVE }}>
                  <p className="m-0 px-5 pb-5 pt-4 text-[19px] leading-[1.55] text-tinta-suave">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </Revela>
        );
      })}
    </div>
  );
}

export default function Detalles() {
  const { ir } = useMM();
  const cab = useVuelo('det');
  return (
    <Pagina>
      <Nav derecha={['rsvp', 'R.S.V.P.']} />

      {/* encabezado: la misma tarjeta de encaje que se tocó en la mesa */}
      <header className="flex flex-col items-center px-5 pb-8 pt-5">
        <div ref={cab} className="relative aspect-[1063/1204] w-[min(94vw,560px)] [container-type:inline-size] luz-alta">
          <div className="absolute papel-vino" style={{ left: '5.5%', right: '23%', top: '5%', bottom: '5%' }} />
          <img src={A.encaje} alt="Tarjeta con borde de encaje y alcatraces" className="absolute inset-0 size-full" />
          <motion.div className="absolute flex flex-col items-center justify-center text-center" style={{ left: '14%', right: '33%', top: '15%', bottom: '15%' }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.8 }}>
            <p className="sc m-0 text-[2.4cqw] text-vino">Todo lo que necesitas saber</p>
            <h1 className="script m-0 mt-[3cqw] text-[13cqw] leading-[.9] text-[#4A2E22]">Los<br />detalles</h1>
            <motion.div className="foil my-[3.6cqw] h-px w-[40%]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1, duration: 0.8, ease: SUAVE }} />
            <p className="sc m-0 whitespace-nowrap text-[2.7cqw] text-vino">{CONFIG.novia} &amp; {CONFIG.novio}</p>
            <p className="sc m-0 mt-[1cqw] text-[2.6cqw] text-olivo">{fechaCorta}</p>
          </motion.div>
        </div>
      </header>

      {/* fecha y lugar */}
      <section className="px-5 py-16">
        <Titulo>Fecha y lugar</Titulo>
        <div className="mx-auto mt-11 grid max-w-[1040px] grid-cols-1 gap-7 md:grid-cols-2">
          <Tarjeta className="!px-7 !pb-12 !pt-14 md:col-span-2">
            <p className="sc relative text-[15px] text-vino">Fecha</p>
            <p className="relative mt-3 text-[clamp(34px,4.4vw,46px)] leading-[1.1]">{fechaLarga}</p>
            <p className="relative mt-3 text-[23px] text-tinta-suave">{horaTexto}</p>
            <AgregarCalendario />
          </Tarjeta>
          {[['Ceremonia', CONFIG.ceremonia, 1.2], ['Recepción', CONFIG.recepcion, -0.9]].map(([t, l, r], i) => (
            <Tarjeta key={t} rot={r} delay={0.12 * (i + 1)}>
              <p className="sc relative text-[13px] text-vino">{t}</p>
              <p className="relative mt-2.5 text-[clamp(26px,2.6vw,32px)] leading-tight">{l.nombre}</p>
              <p className="relative mt-2 text-[19px] text-tinta-suave">{l.hora} · {l.direccion || '[Dirección]'}</p>
              <div className="relative mt-4 flex flex-wrap justify-center gap-2.5">
                <Boton href={l.googleMaps || mapa(l.direccion, 'google')} target="_blank" rel="noopener">Google Maps</Boton>
                <Boton href={l.waze || mapa(l.direccion, 'waze')} target="_blank" rel="noopener">Waze</Boton>
              </div>
            </Tarjeta>
          ))}
        </div>
      </section>

      {/* código de vestimenta */}
      <section className="px-5 pb-10 pt-6">
        <Titulo>Código de vestimenta</Titulo>
        <Revela className="mx-auto max-w-[680px] text-center">
          <p className="sc mt-6 text-[18px] text-vino">[Formal]</p>
          <p className="mt-3 text-[19px] leading-[1.55] text-tinta-suave">Agradecemos omitir por completo las prendas de los siguientes colores:</p>
        </Revela>
        <div className="mt-8 flex flex-wrap justify-center gap-[clamp(10px,3vw,24px)]">
          {TELAS.map(([c, n], i) => (
            <motion.div key={n} className="flex flex-col items-center gap-2"
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, type: 'spring', stiffness: 140, damping: 14 }} whileHover={{ y: -6 }}>
              <div className="h-[clamp(70px,18vw,94px)] w-[clamp(54px,14vw,72px)]"
                style={{ clipPath: DENTADO, backgroundColor: c, backgroundImage: 'var(--img-marfil),repeating-linear-gradient(45deg,rgba(255,255,255,.07) 0 2px,transparent 2px 5px),repeating-linear-gradient(-45deg,rgba(0,0,0,.08) 0 2px,transparent 2px 5px)', backgroundSize: 'cover,auto,auto', backgroundBlendMode: 'multiply,normal,normal', filter: 'drop-shadow(0 0 .6px rgba(40,30,15,.55)) drop-shadow(0 6px 8px rgba(40,30,15,.22))' }} />
              <span className="sc text-[12px] text-olivo">{n}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* lluvia de sobres */}
      <section className="px-5 py-14">
        <Titulo>Lluvia de sobres</Titulo>
        <motion.div className="relative mx-auto mt-10 aspect-[3/2] w-[min(90vw,520px)] [container-type:inline-size]" style={{ perspective: 900, filter: 'drop-shadow(0 20px 26px rgba(60,20,20,.3))' }}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ type: 'spring', stiffness: 80, damping: 14 }}>
          <div className="absolute inset-0 rounded-[4px] papel-vino fibras" />
          <motion.div className="absolute inset-0 origin-top papel-vino fibras brightness-[1.18]" style={{ clipPath: 'polygon(0 0,100% 0,50% 44%)' }}
            initial={{ rotateX: 70 }} whileInView={{ rotateX: 0 }} viewport={{ once: true }} transition={{ delay: 0.4, type: 'spring', stiffness: 70, damping: 12 }} />
          <svg viewBox="0 0 150 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
            <path d="M0 100 L58 48 M150 100 L92 48" stroke="#2A1012" strokeOpacity=".5" strokeWidth=".6" fill="none" vectorEffect="non-scaling-stroke" />
            <rect x="3" y="3" width="144" height="94" fill="none" stroke="#C9A35E" strokeOpacity=".55" strokeWidth=".6" vectorEffect="non-scaling-stroke" />
          </svg>
          <motion.img src={A.sello} alt="" className="absolute left-1/2 top-[44%] w-[17%] -translate-x-1/2 -translate-y-1/2" style={{ filter: 'drop-shadow(0 5px 6px rgba(20,8,8,.45))' }}
            initial={{ scale: 1.8, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.9, type: 'spring', stiffness: 280, damping: 14 }} />
          <div className="absolute inset-x-[11%] bottom-[7%] top-[58%] flex items-center justify-center text-center">
            <p className="m-0 text-[clamp(14px,3.6cqw,20px)] italic leading-[1.42] text-crema">Tu presencia es nuestro mejor regalo. Si deseas tener un detalle con nosotros, te agradeceremos que sea en efectivo o al siguiente SINPE Móvil: <span className="whitespace-nowrap not-italic font-semibold text-oro-claro">7130 7873</span></p>
          </div>
        </motion.div>
      </section>

      {/* preguntas frecuentes */}
      <section className="px-5 pb-28 pt-10">
        <Titulo sub="Preguntas">Frecuentes</Titulo>
        <Preguntas />
        <div className="mt-12 text-center">
          <button type="button" onClick={() => ir('inicio')} className="sc min-h-11 cursor-pointer text-[14px] text-vino underline underline-offset-4">← Volver a la invitación</button>
        </div>
      </section>
    </Pagina>
  );
}
