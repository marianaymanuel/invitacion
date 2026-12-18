import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SUAVE } from '../util.js';

/* fotos en alta definición: cada teléfono baja solo el tamaño que necesita (800 / 1400 / 2200 px) */
const archivos = import.meta.glob('../assets/galeria/*.webp', { eager: true, import: 'default' });
export const src = (n, w) => archivos[`../assets/galeria/${n}-${w}.webp`];
export const srcSet = (n) => [800, 1400, 2200].map((w) => `${src(n, w)} ${w}w`).join(', ');

export const FOTOS = {
  nariz: { n: 'pastel-nariz', r: '3 / 2', alt: 'Mariana le pone pastel en la nariz a Manuel' },
  fecha: { n: 'pastel-fecha', r: '2 / 3', alt: 'Pastel con la fecha 04.24.27 junto a los zapatos de novia' },
  risa: { n: 'pastel-risa', r: '3 / 2', alt: 'Mariana y Manuel riendo con el pastel' },
  carro: { n: 'carro', r: '2 / 3', alt: 'Manuel le besa la mano a Mariana junto a un carro antiguo' },
  beso: { n: 'beso', r: '2 / 3', alt: 'Manuel besa a Mariana asomada por la ventana del carro' },
  anillo: { n: 'anillo', r: '2 / 3', alt: 'Mariana muestra su anillo de compromiso' },
  cara: { n: 'cara', r: '2 / 3', alt: 'Manuel toma la cara de Mariana junto al carro' },
  baile: { n: 'baile', r: '2 / 3', alt: 'Mariana y Manuel bailando en el camino del bosque' },
  abrazo: { n: 'abrazo', r: '2 / 3', alt: 'Mariana abraza a Manuel por la espalda en el bosque' },
  mano: { n: 'pastel-mano', r: '3 / 2', alt: 'Mariana y Manuel probando el pastel' },
};

function Foto({ f, sizes, className = '', delay = 0, onAbrir }) {
  return (
    <motion.button type="button" onClick={() => onAbrir(f)} aria-label={`Ver foto: ${f.alt}`}
      className={`group relative block w-full cursor-zoom-in overflow-hidden bg-[#D9D5C8] ${className}`}
      style={{ aspectRatio: f.r, boxShadow: '0 1px 2px rgba(40,30,15,.2), 0 18px 36px rgba(40,30,15,.18)' }}
      initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }}
      transition={{ delay, duration: 1, ease: SUAVE }}>
      <motion.img src={src(f.n, 1400)} srcSet={srcSet(f.n)} sizes={sizes} alt={f.alt} loading="lazy" decoding="async"
        className="block size-full object-contain transition-transform duration-[1.4s] ease-out group-hover:scale-[1.025]"
        initial={{ scale: 1.08 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay, duration: 1.8, ease: SUAVE }} />
    </motion.button>
  );
}

/* visor a pantalla completa para ver la foto con toda su calidad */
export function Visor({ f, onCerrar }) {
  useEffect(() => {
    if (!f) return;
    const k = (e) => e.key === 'Escape' && onCerrar();
    window.addEventListener('keydown', k);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', k); document.body.style.overflow = prev; };
  }, [f, onCerrar]);
  return (
    <AnimatePresence>
      {f && (
        <motion.div key="visor" role="dialog" aria-label={f.alt} className="fixed inset-0 z-[60] flex items-center justify-center bg-[#16150D]/92 p-3"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onCerrar}>
          <motion.img src={src(f.n, 2200)} alt={f.alt} className="max-h-full max-w-full object-contain shadow-2xl"
            initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} transition={{ duration: 0.45, ease: SUAVE }} />
          <button type="button" onClick={onCerrar} aria-label="Cerrar" className="absolute right-3 top-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-black/40 text-[24px] text-crema">×</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Galeria() {
  const [abierta, setAbierta] = useState(null);
  const abrir = setAbierta;
  return (
    <section aria-label="Fotos de Mariana y Manuel" className="mx-auto mt-[clamp(40px,10vw,96px)] w-full max-w-[1180px] px-[clamp(0px,3vw,40px)]">
      <motion.div className="mb-[clamp(22px,5vw,44px)] text-center" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: SUAVE }}>
        <p className="sc m-0 text-[14px] tracking-[.3em] text-vino">04 · 24 · 27</p>
        <p className="script m-0 mt-1 text-[clamp(46px,7vw,80px)] leading-[1.05]">Nosotros</p>
      </motion.div>

      {/* 1 · foto grande a todo el ancho */}
      <Foto f={FOTOS.nariz} sizes="(min-width: 1180px) 1100px, 100vw" onAbrir={abrir} />

      {/* 2 · la vertical con la fecha + dos horizontales (en celular van una debajo de otra) */}
      <div className="mt-[clamp(14px,3vw,28px)] grid grid-cols-1 gap-[clamp(14px,3vw,28px)] px-[clamp(14px,4vw,0px)] md:grid-cols-[0.82fr_1fr] md:px-0">
        <Foto f={FOTOS.fecha} sizes="(min-width: 768px) 46vw, 92vw" delay={0.05} onAbrir={abrir} />
        <div className="flex flex-col justify-center gap-[clamp(14px,3vw,28px)]">
          <Foto f={FOTOS.risa} sizes="(min-width: 768px) 54vw, 92vw" delay={0.1} onAbrir={abrir} />
          <Foto f={FOTOS.mano} sizes="(min-width: 768px) 54vw, 92vw" delay={0.15} onAbrir={abrir} />
        </div>
      </div>
      <p className="sc mt-4 text-center text-[12px] tracking-[.2em] text-olivo/80">Toca una foto para verla completa</p>

      <Visor f={abierta} onCerrar={() => setAbierta(null)} />
    </section>
  );
}
