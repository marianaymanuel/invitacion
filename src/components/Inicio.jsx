import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useAnimate, AnimatePresence } from 'framer-motion';
import { useMM } from '../estado.jsx';
import { A } from '../assets.js';
import { CONFIG } from '../config.js';
import { FECHA, fechaTexto, u, SUAVE, reduceMovimiento } from '../util.js';
import { Pagina, useGiro } from './comunes.jsx';
import { FOTOS, src, srcSet, Visor } from './Galeria.jsx';
import bn600 from '../assets/galeria/bn-600.webp';
import bn1100 from '../assets/galeria/bn-1100.webp';
import vol900 from '../assets/galeria/volante-900.webp';
import vol1600 from '../assets/galeria/volante-1600.webp';
import ramoCalas from '../assets/ramo-calas.webp';

/* foto real en alta definición; al tocarla se ve a pantalla completa */
function FotoHD({ f, sizes = '45vw', className = '', style }) {
  const [v, setV] = useState(null);
  return (
    <>
      <button type="button" onClick={() => setV(f)} aria-label={`Ver foto: ${f.alt}`} className={`relative block w-full cursor-zoom-in overflow-hidden bg-[#D9D5C8] ${className}`} style={{ aspectRatio: f.r, ...style }}>
        <img src={src(f.n, 800)} srcSet={srcSet(f.n)} sizes={sizes} alt={f.alt} loading="lazy" decoding="async" className="block size-full object-cover" />
      </button>
      <Visor f={v} onCerrar={() => setV(null)} />
    </>
  );
}

/* ======================================================================
   1 · Sobre abierto (entra en ~3 s: sube, se abre, sale la invitación…)
   ====================================================================== */
function Hero({ yaVisto }) {
  const d = (t) => (yaVisto ? 0 : t);
  const ini = (v) => (yaVisto ? false : v);
  return (
    <section className="relative mx-auto w-full max-w-[640px] [container-type:inline-size]" style={{ aspectRatio: '600 / 700', '--u': 'calc(100cqw / 600)' }}>
      {/* solapa: llega cerrada y se abre hacia arriba */}
      <motion.div className="absolute papel-vino fibras origin-bottom brightness-90"
        style={{ left: 0, top: u(40), width: u(600), height: u(230), clipPath: 'polygon(0 100%,50% 0,100% 100%)' }}
        initial={ini({ opacity: 0, y: 46, scaleY: -1, zIndex: 6 })}
        animate={{ opacity: 1, y: 0, scaleY: [-1, -1, 1], zIndex: [6, 6, 0] }}
        transition={{ opacity: { duration: 0.5, delay: d(0) }, y: { duration: 0.55, ease: SUAVE }, scaleY: { duration: d(1.3), times: [0, 0.45, 1], ease: [0.45, 0, 0.25, 1] }, zIndex: { duration: d(1.3), times: [0, 0.75, 0.76] } }} />
      <motion.div className="absolute forro origin-bottom"
        style={{ left: u(30), top: u(70), width: u(540), height: u(200), clipPath: 'polygon(0 100%,50% 0,100% 100%)' }}
        initial={ini({ opacity: 0, scaleY: 0 })} animate={{ opacity: 1, scaleY: 1 }}
        transition={{ delay: d(0.95), duration: 0.45, ease: SUAVE }} />
      {/* fondo del sobre */}
      <motion.div className="absolute papel-vino fibras"
        style={{ left: 0, top: u(268), width: u(600), height: u(380), boxShadow: '1px 2px 2px rgba(40,20,15,.35),10px 22px 34px rgba(40,20,15,.3)' }}
        initial={ini({ opacity: 0, y: 46 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: SUAVE }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(0,0,0,.5),rgba(0,0,0,.12) 34%,transparent 60%)' }} />
        <div className="absolute inset-0" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,225,210,.08), inset 0 -18px 30px rgba(20,4,4,.25)' }} />
      </motion.div>
      {/* la invitación sale del sobre */}
      <motion.div className="absolute [container-type:inline-size]" style={{ left: u(78), top: u(150), width: u(370), height: u(460), rotate: -4 }}
        initial={ini({ opacity: 0, y: '55%', clipPath: 'inset(0 0 50% 0)' })}
        animate={{ opacity: 1, y: '0%', clipPath: 'inset(-10% -10% -10% -10%)' }}
        transition={{ delay: d(1.25), duration: 1, ease: SUAVE }}>
        <div className="papel borde-mano absolute inset-0" style={{ clipPath: 'polygon(5.8cqw 0,calc(100% - 5.8cqw) 0,100% 5.8cqw,100% calc(100% - 5.8cqw),calc(100% - 5.8cqw) 100%,5.8cqw 100%,0 calc(100% - 5.8cqw),0 5.8cqw)' }} />
        <div className="marco-foil absolute inset-[3.7cqw]" />
        <div className="marco-foil absolute inset-[5.3cqw] opacity-50" />
        <div className="relative flex h-full flex-col items-center pt-[14.7cqw] text-center">
          <p className="sc m-0 text-[3.7cqw] leading-[1.6] text-vino">Estás invitado a<br />la boda de</p>
          <p className="script m-0 mt-[4.2cqw] text-[15.8cqw] text-tinta">{CONFIG.novia} &amp;</p>
          <p className="script m-0 text-[15.8cqw] text-tinta">{CONFIG.novio}</p>
          <p className="sc m-0 mt-[5.8cqw] text-[3.95cqw] text-olivo">{fechaTexto}</p>
          <p className="sc m-0 mt-[1.6cqw] text-[3.4cqw] text-olivo">{CONFIG.lugarCorto}</p>
        </div>
      </motion.div>
      {/* marco marfil con ventana ovalada y la foto en blanco y negro */}
      <motion.div className="absolute" style={{ left: u(428), top: u(118), width: u(166), height: u(240), rotate: 6 }}
        initial={ini({ opacity: 0, y: '40%' })} animate={{ opacity: 1, y: '0%' }}
        transition={{ delay: d(1.55), duration: 1, ease: SUAVE }}>
        <div className="absolute inset-0 papel" style={{ clipPath: 'polygon(14% 0,86% 0,100% 9%,100% 91%,86% 100%,14% 100%,0 91%,0 9%)', filter: 'drop-shadow(0 6px 10px rgba(40,20,15,.35))' }} />
        <div className="absolute" style={{ inset: u(7), clipPath: 'polygon(13% 0,87% 0,100% 8.5%,100% 91.5%,87% 100%,13% 100%,0 91.5%,0 8.5%)', boxShadow: 'inset 0 0 0 1px rgba(150,120,70,.35)' }} />
        <div className="absolute overflow-hidden rounded-[50%]" style={{ left: u(20), right: u(20), top: u(24), bottom: u(24), boxShadow: 'inset 0 4px 10px rgba(0,0,0,.35)' }}>
          <img src={bn600} srcSet={`${bn600} 600w, ${bn1100} 1100w`} sizes="40vw" alt="Mariana y Manuel junto al carro antiguo" className="size-full object-cover" style={{ objectPosition: '48% 42%' }} />
        </div>
        <div className="pointer-events-none absolute rounded-[50%]" style={{ left: u(13), right: u(13), top: u(16), bottom: u(16), border: '2px dotted rgba(170,140,90,.55)' }} />
      </motion.div>
      {/* bolsillo */}
      <motion.div className="absolute" style={{ left: 0, top: u(430), width: u(600), height: u(218), filter: 'drop-shadow(0 -5px 7px rgba(25,6,6,.38))' }}
        initial={ini({ opacity: 0, y: 46 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: SUAVE }}>
        <div className="absolute inset-0 papel-vino fibras brightness-110" style={{ clipPath: 'polygon(0 0,50% 45%,100% 0,100% 100%,0 100%)' }} />
        <div className="absolute inset-0" style={{ clipPath: 'polygon(0 0,50% 45%,100% 0,100% 100%,0 100%)', background: 'radial-gradient(90% 120% at 50% 0%, rgba(255,235,220,.10), transparent 55%), linear-gradient(180deg, transparent 55%, rgba(20,4,4,.22))' }} />
        <svg viewBox="0 0 600 218" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <path d="M0 0 L300 98 L600 0" stroke="#F0D2C8" strokeOpacity=".28" strokeWidth="1.5" fill="none" />
          <path d="M0 2 L300 100 L600 2" stroke="#1E0808" strokeOpacity=".45" strokeWidth="1.5" fill="none" />
          <path d="M0 218 L268 112 M600 218 L332 112" stroke="#1E0808" strokeOpacity=".3" strokeWidth="1.5" fill="none" />
        </svg>
      </motion.div>
      {/* etiqueta vino con la fecha */}
      <motion.div className="absolute flex items-center justify-center papel-vino fibras" style={{ left: u(330), top: u(560), width: u(170), height: u(60), rotate: -3, borderRadius: u(6), boxShadow: '0 6px 12px rgba(25,6,6,.4), inset 0 0 0 1px rgba(220,192,126,.45)' }}
        initial={ini({ opacity: 0, x: 30 })} animate={{ opacity: 1, x: 0 }} transition={{ delay: d(2.3), duration: 0.8, ease: SUAVE }}>
        <span className="sc text-[calc(var(--u)*26)] tracking-[.12em] text-[#F1E2B8]">24.04.27</span>
      </motion.div>
      {/* ramo de calas y amaranto bajo el marco */}
      <motion.img src={ramoCalas} alt="" className="pointer-events-none absolute"
        style={{ left: u(433), top: u(289), width: u(172), transformOrigin: '50% 4%', backfaceVisibility: 'hidden', willChange: 'transform' }}
        initial={ini({ opacity: 0, y: -20, rotate: -14 })} animate={{ opacity: 1, y: 0, rotate: [-6, -4, -6] }}
        transition={{ opacity: { delay: d(2.4), duration: 0.8 }, y: { delay: d(2.4), duration: 1, ease: SUAVE }, rotate: { delay: 3.6, duration: 6, repeat: Infinity, ease: 'easeInOut' } }} />
      {/* sello que cae con un pequeño rebote */}
      <motion.img src={A.sello} alt="" className="absolute" style={{ left: u(255), top: u(500), width: u(90), height: u(90), filter: 'drop-shadow(0 6px 8px rgba(20,20,8,.4))' }}
        initial={ini({ opacity: 0, y: -46, scale: 1.7 })} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: d(1.95), type: 'spring', stiffness: 320, damping: 14 }} />
      {/* amaranto que se desenrolla y luego se mece (el recorte va en el contenedor y se quita al terminar, para que no parpadee) */}
      <motion.div className="pointer-events-none absolute" style={{ left: u(-19), top: u(237), width: u(142), height: u(496) }}
        initial={ini({ clipPath: 'inset(0 0 100% 0)', y: -18 })}
        animate={{ clipPath: 'inset(0 0 0% 0)', y: 0, transitionEnd: { clipPath: 'none' } }}
        transition={{ delay: d(2.1), duration: 1.3, ease: [0.25, 0.6, 0.2, 1] }}>
        <motion.img src={A.amaranto} alt="" className="block size-full"
          style={{ transformOrigin: '50% 3%', backfaceVisibility: 'hidden', willChange: 'transform' }}
          animate={{ rotate: [0, 1.4, 0] }} transition={{ delay: 3.4, duration: 6, repeat: Infinity, ease: 'easeInOut' }} />
      </motion.div>
    </section>
  );
}

/* ======================================================================
   2 · La mesa del collage
   ====================================================================== */
/* cada pieza cae sobre la mesa al entrar en pantalla y flota según su altura (z) */
function Pieza({ x, y, w, h, rot = 0, z = 0, capa = 1, retraso = 0, progreso, className = '', children, ...rest }) {
  const py = useTransform(progreso, [0, 1], [z * 2.2, -z * 2.2]);
  return (
    <motion.div className={`absolute ${className}`} style={{ left: u(x), top: u(y), width: u(w), height: h ? u(h) : undefined, zIndex: capa, y: py }} {...rest}>
      <motion.div
        className="relative size-full"
        initial={{ opacity: 0, y: -46, scale: 1.07, rotate: rot - 4 }}
        whileInView={{ opacity: 1, y: 0, scale: 1, rotate: rot }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ delay: retraso, type: 'spring', stiffness: 110, damping: 15, mass: 0.9, opacity: { duration: 0.5, delay: retraso } }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* pieza que se puede tocar: se levanta, se endereza y responde al dedo */
function Tarjeta({ onTap, label, children, className = '', rot = 0 }) {
  return (
    <motion.button type="button" onClick={onTap} aria-label={label}
      className={`group relative block size-full cursor-pointer text-left luz ${className}`}
      whileHover={{ y: -8, rotate: -rot * 0.6, filter: 'drop-shadow(2px 4px 2px rgba(40,30,15,.3)) drop-shadow(12px 26px 26px rgba(40,30,15,.26))' }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
      {children}
      {/* brillo que pasa una vez para invitar a tocar */}
      <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{ background: 'linear-gradient(110deg,transparent 38%,rgba(255,250,235,.6) 50%,transparent 62%) no-repeat', backgroundSize: '260% 100%' }}
        initial={{ backgroundPosition: '130% 0', opacity: 0 }}
        whileInView={{ backgroundPosition: '-30% 0', opacity: [0, 1, 1, 0] }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay: 1.1, duration: 1.6, ease: 'easeInOut' }} />
    </motion.button>
  );
}

function Polaroid({ texto = 'Foto polaroid', foto, cinta, alto }) {
  return (
    <div className={`relative size-full bg-[#FBFAF6] papel luz ${cinta ? 'cinta' : ''}`} style={{ padding: `${u(10)} ${u(10)} ${u(34)}` }}>
      {foto ? <FotoHD f={foto} /> : <div className="foto-muestra w-full" style={{ height: u(alto) }}><span>{texto}</span></div>}
    </div>
  );
}

function Disco({ progreso }) {
  const { musica } = useMM();
  const giro = useGiro(musica.sonando);
  return (
    <>
      <Pieza x={6} y={26} w={330} z={2} capa={8} progreso={progreso}>
        <motion.p layout className="script m-0 inline-block whitespace-nowrap rounded-full papel-vino fibras px-[calc(var(--u)*22)] pb-[calc(var(--u)*10)] pt-[calc(var(--u)*6)] text-[calc(var(--u)*31)] text-crema"
          style={{ rotate: -4, boxShadow: 'inset 0 0 0 1px rgba(201,163,94,.75),inset 0 0 0 4px #63292C,inset 0 0 0 5px rgba(201,163,94,.35),0 10px 18px rgba(40,16,16,.28)' }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={musica.sonando ? 'on' : 'off'} className="inline-block" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              {musica.sonando ? '♪ Sonando · toca para pausar' : '♪ Reproduce nuestra canción'}
            </motion.span>
          </AnimatePresence>
        </motion.p>
      </Pieza>
      <Pieza x={8} y={110} w={208} h={208} z={5} capa={musica.sonando ? 7 : 1} retraso={0.05} progreso={progreso} className="hover:!z-[7]">
        <motion.button type="button" onClick={musica.alternar} aria-pressed={musica.sonando} aria-label="Escuchar nuestra canción"
          className="relative block size-full cursor-pointer rounded-full luz" whileTap={{ scale: 0.95 }}>
          {!musica.sonando && [0, 1.1].map((dl) => (
            <motion.span key={dl} aria-hidden="true" className="absolute -inset-3 rounded-full border-2"
              style={{ borderColor: dl ? 'rgba(201,163,94,.6)' : 'rgba(90,42,43,.55)' }}
              animate={{ scale: [0.9, 1.18], opacity: [0.95, 0] }} transition={{ repeat: Infinity, duration: 2.2, delay: dl, ease: 'easeOut' }} />
          ))}
          <motion.div className="relative size-full" style={{ rotate: giro }}>
            <img src={A.disco} alt="" className="block size-full" />
            <span className="script absolute inset-0 flex items-center justify-center pb-[calc(var(--u)*24)] text-[calc(var(--u)*24)] text-vino">M &amp; M</span>
          </motion.div>
          {/* brazo del tocadiscos: baja la aguja cuando suena */}
          <motion.span aria-hidden="true" className="pointer-events-none absolute"
            style={{ right: u(-40), top: u(-22), width: u(92), height: u(172), originX: '72.5%', originY: '14.7%', filter: 'drop-shadow(2px 4px 3px rgba(20,15,10,.4))' }}
            animate={{ rotate: musica.sonando ? 11 : -18 }} transition={{ type: 'spring', stiffness: 60, damping: 12 }}>
            <svg viewBox="0 0 80 150" className="block size-full">
              <defs>
                <linearGradient id="mm-lat" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#F3E3B4" /><stop offset=".5" stopColor="#B88A3E" /><stop offset="1" stopColor="#7C5A22" /></linearGradient>
                <linearGradient id="mm-pla" x1="0" x2="1"><stop offset="0" stopColor="#F4F1EA" /><stop offset=".5" stopColor="#BDB7A8" /><stop offset="1" stopColor="#8C8676" /></linearGradient>
              </defs>
              <path d="M58 22 L33 118" stroke="url(#mm-pla)" strokeWidth="5" strokeLinecap="round" />
              <circle cx="58" cy="22" r="14" fill="url(#mm-lat)" /><circle cx="58" cy="22" r="6" fill="#5A4420" /><circle cx="56" cy="20" r="2.2" fill="#F3E3B4" />
              <g transform="rotate(14 31 126)"><rect x="22" y="114" width="18" height="26" rx="3" fill="url(#mm-lat)" /><rect x="25" y="134" width="12" height="5" fill="#3A2C12" /></g>
            </svg>
          </motion.span>
        </motion.button>
      </Pieza>
    </>
  );
}

/* el sobre de RSVP se abre antes de pasar a la sección */
function SobreRSVP({ onAbrir }) {
  const [scope, animate] = useAnimate();
  const [abriendo, setAbriendo] = useState(false);
  async function tocar() {
    if (abriendo) return;
    setAbriendo(true);
    if (reduceMovimiento()) { onAbrir(); return; }
    const e = (s) => scope.current.querySelector(s);
    animate(e('.r-sello'), { y: -22, scale: 1.25, rotate: -12, opacity: 0 }, { duration: 0.45 });
    animate(e('.r-txt'), { opacity: 0 }, { duration: 0.3 });
    animate(e('.r-solapa'), { zIndex: -1 }, { delay: 0.45, duration: 0 });
    await animate(e('.r-solapa'), { rotateX: 180 }, { delay: 0.15, type: 'spring', stiffness: 90, damping: 14 });
    await animate(e('.r-carta'), { y: '-62%', opacity: 1 }, { duration: 0.6, ease: SUAVE });
    await animate(scope.current, { scale: 1.1, opacity: 0 }, { delay: 0.25, duration: 0.4 });
    onAbrir();
  }
  return (
    <div ref={scope} className="relative size-full" style={{ perspective: 900 }}>
      <Tarjeta onTap={tocar} label="Confirmar asistencia" rot={-5}>
        <div className="r-carta absolute left-[9%] right-[9%] top-[8%] flex h-[78%] items-start justify-center rounded-[2px] papel pt-[8%] opacity-0"
          style={{ boxShadow: 'inset 0 0 0 6px #F6F4EE,inset 0 0 0 7px rgba(201,163,94,.8)' }}>
          <span className="script text-[calc(var(--u)*34)] text-vino">R.S.V.P.</span>
        </div>
        <div className="absolute inset-0 rounded-[4px] papel-vino fibras" />
        <div className="r-solapa absolute inset-0 origin-top papel-vino fibras brightness-[1.18]" style={{ clipPath: 'polygon(0 0,100% 0,50% 52%)' }} />
        <svg viewBox="0 0 350 236" className="absolute inset-0 size-full" aria-hidden="true">
          <path d="M0 236 L144 113 M350 236 L206 113" stroke="#2A1012" strokeOpacity=".5" strokeWidth="1.5" fill="none" />
          <rect x="7" y="7" width="336" height="222" fill="none" stroke="#C9A35E" strokeOpacity=".5" />
        </svg>
        <div className="r-txt absolute inset-x-0 text-center text-[#F1E8DA]" style={{ top: u(134) }}>
          <p className="script m-0 text-[calc(var(--u)*38)]">Confirma tu asistencia</p>
          <p className="tocar m-0 mt-[calc(var(--u)*6)] text-[calc(var(--u)*16)] text-oro-claro">Toca aquí</p>
        </div>
        <img className="r-sello absolute" src={A.sello} alt="" style={{ left: u(152), top: u(88), width: u(46), height: u(46), filter: 'drop-shadow(0 4px 5px rgba(20,20,8,.4))' }} />
      </Tarjeta>
    </div>
  );
}

/* ======================================================================
   Fotos grandes en collage (mismo estilo que Confirma tu asistencia)
   ====================================================================== */
function FotoCollage({ f, x, y, w, rot, delay = 0, hilo, z = 1, pos }) {
  const [v, setV] = useState(null);
  return (
    <>
      <motion.button type="button" onClick={() => setV(f)} aria-label={`Ver foto: ${f.alt}`}
        className="absolute block cursor-zoom-in bg-[#FBFAF6] papel"
        style={{ left: u(x), top: u(y), width: u(w), zIndex: z, padding: `${u(9)} ${u(9)} ${u(30)}`, boxShadow: '1px 2px 3px rgba(40,30,15,.18), 10px 22px 30px rgba(40,30,15,.2)' }}
        initial={{ opacity: 0, y: 50, rotate: rot * 2.5 }} whileInView={{ opacity: 1, y: 0, rotate: rot }} viewport={{ once: true, amount: 0.3 }}
        whileTap={{ scale: 0.98 }} transition={{ delay, type: 'spring', stiffness: 70, damping: 13 }}>
        {hilo && <span className="absolute left-[24%] top-0 w-px origin-bottom -translate-y-full rotate-[-8deg] bg-[#2E2A20]/70" style={{ height: u(70) }} />}
        <img src={src(f.n, 800)} srcSet={srcSet(f.n)} sizes="(min-width: 680px) 460px, 70vw" alt={f.alt} loading="lazy" decoding="async"
          className="block w-full object-cover" style={{ aspectRatio: f.r, objectPosition: pos }} />
      </motion.button>
      <Visor f={v} onCerrar={() => setV(null)} />
    </>
  );
}
function Fotos() {
  const dia = isNaN(FECHA) ? '' : ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][FECHA.getDay()];
  return (
    <section aria-label="Fotos de Mariana y Manuel" className="relative mx-auto mt-[clamp(30px,8vw,70px)] w-full max-w-[680px] [container-type:inline-size]" style={{ aspectRatio: '600 / 660', '--u': 'calc(100cqw / 600)' }}>
      <FotoCollage f={FOTOS.beso} x={20} y={60} w={300} rot={-3} hilo delay={0.05} z={2} />
      <motion.div className="etiqueta-olivo flex flex-col items-center justify-center text-center"
        style={{ left: u(380), top: u(0), width: u(205), height: u(150), zIndex: 3, }}
        initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.25, duration: 0.9, ease: SUAVE }}>
        <p className="sc m-0 text-[calc(var(--u)*22)] tracking-[.14em] text-[#F3EAD2]">{dia}</p>
        <p className="sc m-0 mt-[calc(var(--u)*6)] text-[calc(var(--u)*21)] tracking-[.06em] text-[#F3EAD2]">{fechaTexto}</p>
      </motion.div>
      <FotoCollage f={FOTOS.anillo} x={300} y={190} w={280} rot={3} delay={0.15} z={3} />
    </section>
  );
}

function Mesa() {
  const { volar } = useMM();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = scrollYProgress;
  const vuela = (clave, destino) => (e) => {
    const el = e.currentTarget.closest('[data-pieza]') || e.currentTarget;
    // la pieza se levanta antes de convertirse en la sección
    e.currentTarget.animate?.([{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-14px) scale(1.06)' }], { duration: 280, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' });
    setTimeout(() => volar(clave, el, destino), reduceMovimiento() ? 0 : 260);
  };
  return (
    <section ref={ref} aria-label="Secciones de la invitación" className="relative mx-auto mt-[clamp(26px,7vw,64px)] w-full max-w-[680px] [container-type:inline-size]" style={{ aspectRatio: '600 / 1780', '--u': 'calc(100cqw / 600)' }}>
      {/* ---- canción + detalles + fotos (collage) ---- */}
      <Disco progreso={p} />
      <Pieza x={262} y={60} w={332} h={376} rot={4} z={16} capa={4} retraso={0.15} progreso={p} className="hover:!z-[9] active:!z-[9]" data-pieza>
        <Tarjeta onTap={vuela('det', 'detalles')} label="Ver los detalles" rot={4}>
          <div className="absolute papel-vino" style={{ left: '5.5%', right: '23%', top: '5%', bottom: '5%' }} />
          <img src={A.encaje} alt="" className="absolute inset-0 size-full" />
          <div className="absolute flex flex-col items-center justify-center text-center" style={{ left: '14%', right: '33%', top: '15%', bottom: '15%' }}>
            <p className="script m-0 text-[calc(var(--u)*58)] leading-[.9] text-[#4A2E22]">Los<br />detalles</p>
            <div className="foil my-[calc(var(--u)*12)] h-px w-[46%]" />
            <p className="tocar m-0 text-[calc(var(--u)*19)] text-vino">Toca aquí</p>
          </div>
        </Tarjeta>
      </Pieza>

      {/* ---- confirmación ---- */}
      <Pieza x={16} y={450} w={350} h={236} rot={-5} z={11} capa={2} progreso={p} data-pieza>
        <SobreRSVPConector />
      </Pieza>

      {/* ---- fotos entre secciones ---- */}
      <FotoCollage f={FOTOS.cara} x={20} y={720} w={290} rot={-3} delay={0.05} z={8} />
      <FotoCollage f={FOTOS.baile} x={300} y={800} w={280} rot={3} delay={0.15} z={9} hilo />

      {/* ---- nuestra historia ---- */}
      <Pieza x={0} y={1450} w={340} h={254} rot={-3} z={13} capa={2} retraso={0.1} progreso={p}>
        <div className="relative size-full luz">
          <img src={src(FOTOS.carro.n, 800)} srcSet={srcSet(FOTOS.carro.n)} sizes="50vw" alt="" loading="lazy" className="absolute rounded-[50%] object-cover" style={{ left: '12.6%', right: '12.4%', top: '14%', bottom: '14.6%', width: '75%', height: '71.4%', objectPosition: '48% 66%' }} />
          <img src={A.marco} alt="" className="absolute inset-0 size-full" />
        </div>
      </Pieza>
      <Pieza x={300} y={1320} w={284} h={390} rot={3} z={11} capa={3} progreso={p} data-pieza>
        <Tarjeta onTap={vuela('hist', 'historia')} label="Leer nuestra historia" rot={3}>
          <div className="papel borde-mano absolute inset-0 rounded-t-[50%_36%] rounded-b-[10px]" style={{ borderRadius: `${u(142)} ${u(142)} ${u(10)} ${u(10)}` }} />
          <div className="marco-foil absolute" style={{ inset: u(10), borderRadius: `${u(132)} ${u(132)} ${u(6)} ${u(6)}` }} />
          <div className="relative flex h-full flex-col items-center justify-center pt-[calc(var(--u)*30)] text-center">
            <p className="script m-0 text-[calc(var(--u)*50)] leading-[.95] text-vino">Nuestra<br />historia</p>
            <p className="tocar m-0 mt-[calc(var(--u)*14)] text-[calc(var(--u)*16)] text-olivo">Toca aquí</p>
            <img src={A.sello} alt="" className="mt-[calc(var(--u)*16)]" style={{ width: u(62), height: u(62), filter: 'drop-shadow(0 5px 6px rgba(20,20,8,.35))' }} />
          </div>
        </Tarjeta>
      </Pieza>
      <Pieza x={258} y={1284} w={142} h={256} rot={12} z={19} capa={4} retraso={0.35} progreso={p} className="pointer-events-none">
        <img src={A.ramoMorado} alt="" className="block size-full" style={{ filter: 'drop-shadow(0 10px 12px rgba(40,20,20,.28))' }} />
      </Pieza>

    </section>
  );
}
function SobreRSVPConector() {
  const { ir } = useMM();
  return <SobreRSVP onAbrir={() => ir('rsvp')} />;
}

/* ======================================================================
   3 · Con amor + cuenta regresiva
   ====================================================================== */
function useCuenta() {
  const [t, setT] = useState(() => Date.now());
  useEffect(() => { const i = setInterval(() => setT(Date.now()), 1000); return () => clearInterval(i); }, []);
  let d = Math.max(0, FECHA.getTime() - t);
  const D = Math.floor(d / 864e5); d -= D * 864e5;
  const H = Math.floor(d / 36e5); d -= H * 36e5;
  const M = Math.floor(d / 6e4); d -= M * 6e4;
  return { D: String(D), H: String(H).padStart(2, '0'), M: String(M).padStart(2, '0'), S: String(Math.floor(d / 1000)).padStart(2, '0') };
}
function Digitos({ v }) {
  return (
    <span className="inline-flex overflow-hidden">
      {v.split('').map((c, i) => (
        <span key={i} className="relative inline-block">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={c} className="inline-block" initial={{ y: '-100%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '100%', opacity: 0 }} transition={{ duration: 0.35, ease: SUAVE }}>{c}</motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}
function Cierre() {
  const { ir } = useMM();
  const c = useCuenta();
  const caja = [['D', 'Días'], ['H', 'Horas'], ['M', 'Minutos'], ['S', 'Segundos']];
  return (
    <section className="relative isolate flex flex-col items-center overflow-hidden px-5 pb-28 pt-16 text-center">
      {/* foto de fondo en blanco y negro */}
      <motion.img src={vol900} srcSet={`${vol900} 900w, ${vol1600} 1600w`} sizes="100vw" alt="" aria-hidden="true" loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover" style={{ objectPosition: '60% 45%' }}
        initial={{ scale: 1.12 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2.4, ease: SUAVE }} />
      <div className="absolute inset-0 -z-10" style={{ background: 'linear-gradient(180deg,rgba(236,235,230,1) 0%,rgba(20,18,12,.55) 14%,rgba(20,18,12,.62) 60%,rgba(20,18,12,.78) 100%)' }} />
      <motion.div className="flex w-full items-center justify-center gap-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
        <motion.span className="foil h-px max-w-[110px] flex-1 origin-right" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: SUAVE }} />
        <motion.img src={A.sello} alt="" className="size-[60px]" style={{ filter: 'drop-shadow(0 4px 6px rgba(20,20,8,.3))' }}
          initial={{ scale: 1.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, type: 'spring', stiffness: 260, damping: 14 }} />
        <motion.span className="foil h-px max-w-[110px] flex-1 origin-left" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: SUAVE }} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.9, ease: SUAVE }}>
        <p className="sc mt-6 text-[15px] text-oro-claro">Con amor</p>
        <p className="script mt-2 text-[clamp(46px,6vw,76px)] text-crema" style={{ textShadow: '0 2px 10px rgba(0,0,0,.4)' }}>{CONFIG.novia} &amp; {CONFIG.novio}</p>
        <p className="sc mt-2.5 text-[16px] text-[#EDE4CC]">{fechaTexto}</p>
      </motion.div>
      <motion.div className="mt-12 flex items-start gap-[clamp(8px,2vw,24px)] font-mono text-crema" aria-label="Cuenta regresiva"
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.9, duration: 0.9, ease: SUAVE }}>
        {caja.map(([k, l], i) => (
          <div key={k} className="flex items-start gap-[clamp(8px,2vw,24px)]">
            {i > 0 && <span className="text-[clamp(28px,5vw,60px)] leading-none">:</span>}
            <div><span className="block text-[clamp(34px,6vw,72px)] leading-none"><Digitos v={c[k]} /></span><span className="sc mt-2 block text-[13px] text-oro-claro">{l}</span></div>
          </div>
        ))}
      </motion.div>
      <p className="sc mt-11 text-[15px] text-[#EDE4CC]">¡Nos vemos en el gran día!</p>
      <button type="button" onClick={() => ir('sobre')} className="sc mt-6 min-h-11 cursor-pointer text-[14px] text-oro-claro underline underline-offset-4">← Volver al sobre</button>
    </section>
  );
}

/* aviso para que deslicen hacia abajo; desaparece al empezar a bajar */
function Desliza({ demora }) {
  const [ver, setVer] = useState(() => window.scrollY < 60);
  useEffect(() => {
    const f = () => setVer(window.scrollY < 60);
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <AnimatePresence>
      {ver && (
        <motion.button type="button" key="desliza" aria-label="Desliza hacia abajo para ver más"
          onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })}
          className="fixed inset-x-0 bottom-0 z-30 mx-auto flex w-fit cursor-pointer flex-col items-center px-6 pb-[max(18px,env(safe-area-inset-bottom))] pt-3"
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 14, transition: { duration: 0.35 } }}
          transition={{ delay: demora, duration: 0.8, ease: SUAVE }}>
          <span className="sc rounded-full bg-[#F4F1E8]/85 px-4 py-1.5 text-[13px] tracking-[.22em] text-vino shadow-[0_4px_14px_rgba(40,30,15,.15)] backdrop-blur-[2px]">Desliza para ver más</span>
          <motion.svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="mt-1.5 text-oro" aria-hidden="true"
            animate={{ y: [0, 7, 0], opacity: [0.6, 1, 0.6] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
            <path d="M5 8l7 7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 3.5l7 7 7-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity=".45" />
          </motion.svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export default function Inicio() {
  const { ir, scrollInicio, vistoInicio } = useMM();
  const yaVisto = useRef(vistoInicio.current).current;
  useLayoutEffect(() => {
    window.scrollTo(0, yaVisto ? scrollInicio.current : 0);
    vistoInicio.current = true;
  }, [yaVisto, scrollInicio, vistoInicio]);
  return (
    <Pagina>
      <motion.nav className="relative z-20 flex items-center justify-between px-[clamp(16px,4vw,48px)] py-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
        <button type="button" onClick={() => ir('sobre')} className="sc min-h-11 cursor-pointer text-[14px] text-vino">← Volver al sobre</button>
        <button type="button" onClick={() => ir('rsvp')} className="sc min-h-11 cursor-pointer text-[14px] text-vino">R.S.V.P.</button>
      </motion.nav>
      <Hero yaVisto={yaVisto} />
      <Desliza demora={yaVisto ? 0.3 : 3} />
      <Fotos />
      <Mesa />
      <Cierre />
    </Pagina>
  );
}
