import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useMM, useVuelo } from '../estado.jsx';
import { A } from '../assets.js';
import { FOTOS, src as srcG, srcSet as srcSetG, Visor } from './Galeria.jsx';
import foto2015 from '../assets/historia-2015.webp';
import foto2019 from '../assets/historia-2019.webp';
import foto2026 from '../assets/historia-2026.webp';
import { CONFIG } from '../config.js';
import { SUAVE } from '../util.js';
import { Pagina, Nav, Revela } from './comunes.jsx';

const MOMENTOS = [
  ['Nos conocimos', '2015', 'Colegio', foto2015, '50% 15%'],
  ['Primera cita', '2019', 'Rosti', foto2019, '50% 28%'],
  ['Dijimos sí', '2026', 'Utah', foto2026, '50% 40%'],
];

function LineaDeTiempo() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const alto = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <div ref={ref} className="relative mx-auto mt-16 w-full max-w-[640px] pl-[38px] text-left" aria-label="Nuestra historia en momentos">
      {/* la línea dorada se dibuja mientras bajas */}
      <motion.div className="foil absolute bottom-2.5 left-[13px] top-2.5 w-px origin-top" style={{ scaleY: alto }} />
      {MOMENTOS.map(([m, anio, lugar, foto, pos], i) => (
        <motion.div key={m} className="relative flex items-center gap-5 py-3.5 [&+&]:mt-[18px]"
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8, ease: SUAVE }}>
          <motion.span className="absolute left-[-31px] top-1/2 size-3 -translate-y-1/2 rounded-full bg-oro"
            style={{ boxShadow: '0 0 0 4px #ECEBE6,0 0 0 5px rgba(201,163,94,.8)' }}
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, type: 'spring', stiffness: 320, damping: 12 }} />
          <motion.div className="w-[clamp(104px,30vw,150px)] flex-none bg-[#FBFAF6] p-[7px] pb-6 papel luz"
            initial={{ rotate: i % 2 ? 10 : -10 }} whileInView={{ rotate: i % 2 ? 3.5 : -4 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 90, damping: 12 }}>
            {foto
              ? <img src={foto} alt={`${m}, ${anio}`} loading="lazy" className="block aspect-square w-full object-cover" style={{ objectPosition: pos }} />
              : <div className="foto-muestra aspect-square"><span>Foto {i + 1}</span></div>}
          </motion.div>
          <div>
            <p className="sc m-0 text-[13px] text-vino">{m}</p>
            <p className="script m-0 mt-1 text-[clamp(34px,8vw,44px)] leading-[1.05]">{anio}</p>
            <p className="m-0 mt-1 text-[18px] italic text-tinta-suave">{lugar}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* tira de 4: fotos de la sesión, encuadradas en las caras */
const TIRA = [[FOTOS.fecha, '60% 55%'], [FOTOS.nariz, '60% 35%'], [FOTOS.risa, '62% 35%'], [FOTOS.mano, '58% 35%']];

export default function Historia() {
  const [ver, setVer] = useState(null);
  const { ir } = useMM();
  const cab = useVuelo('hist');
  return (
    <Pagina>
      <Nav derecha={['rsvp', 'R.S.V.P.']} />
      <section className="px-5 pb-28 pt-2 text-center">
        {/* encabezado: el mismo arco que se tocó en la mesa */}
        <div ref={cab} className="relative mx-auto h-[min(108vw,470px)] w-[min(78vw,340px)] luz-alta">
          <div className="papel borde-mano absolute inset-0" style={{ borderRadius: '170px 170px 12px 12px' }} />
          <div className="marco-foil absolute inset-3" style={{ borderRadius: '158px 158px 7px 7px' }} />
          <motion.div className="relative flex h-full flex-col items-center justify-center pt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
            <motion.img src={A.sello} alt="" className="size-[70px]" style={{ filter: 'drop-shadow(0 6px 8px rgba(20,20,8,.35))' }}
              initial={{ scale: 1.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.9, type: 'spring', stiffness: 280, damping: 13 }} />
            <h1 className="script m-0 mt-3 text-[clamp(52px,15vw,70px)] leading-[.95] text-vino">Nuestra<br />historia</h1>
            <p className="sc mt-3 text-[14px] text-olivo">{CONFIG.novia} &amp; {CONFIG.novio}</p>
          </motion.div>
        </div>

        {/* collage de fotos */}
        <div className="relative mx-auto mt-14 h-[min(150vw,760px)] w-[min(100vw,720px)]">
          <motion.div className="absolute left-[3%] top-[2%] flex h-[90%] w-[35%] flex-col gap-[3%] bg-[#FBFAF6] papel p-[3%] pb-[9%] luz"
            initial={{ opacity: 0, y: 40, rotate: -12 }} whileInView={{ opacity: 1, y: 0, rotate: -5 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: 'spring', stiffness: 80, damping: 14 }}>
            {TIRA.map(([f, pos], i) => (
              <button key={i} type="button" onClick={() => setVer(f)} aria-label={`Ver foto: ${f.alt}`} className="relative min-h-0 flex-1 cursor-zoom-in overflow-hidden bg-[#D9D5C8]">
                <img src={srcG(f.n, 800)} srcSet={srcSetG(f.n)} sizes="40vw" alt={f.alt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" style={{ objectPosition: pos }} />
              </button>
            ))}
          </motion.div>
          <motion.div className="absolute left-[40%] top-[4%] w-[55%] bg-[#FBFAF6] papel p-[2.2%] pb-[9%] luz"
            initial={{ opacity: 0, y: 50, rotate: 12 }} whileInView={{ opacity: 1, y: 0, rotate: 4 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.15, type: 'spring', stiffness: 80, damping: 14 }}>
            <button type="button" onClick={() => setVer(FOTOS.abrazo)} aria-label={`Ver foto: ${FOTOS.abrazo.alt}`} className="relative block aspect-[4/4.4] w-full cursor-zoom-in overflow-hidden bg-[#D9D5C8]">
              <img src={srcG(FOTOS.abrazo.n, 1400)} srcSet={srcSetG(FOTOS.abrazo.n)} sizes="(min-width: 720px) 400px, 56vw" alt={FOTOS.abrazo.alt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" style={{ objectPosition: '50% 38%' }} />
            </button>
          </motion.div>
          <motion.img src={A.ramoBlanco} alt="" className="pointer-events-none absolute bottom-[-4%] right-[-1%] w-[34%] origin-[50%_90%] md:right-[-22%] md:w-[27%]" style={{ filter: 'drop-shadow(0 12px 14px rgba(40,30,15,.25))' }}
            initial={{ opacity: 0, rotate: 20, y: 30 }} whileInView={{ opacity: 1, rotate: 6, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3, type: 'spring', stiffness: 60, damping: 11 }} />
        </div>

        <Visor f={ver} onCerrar={() => setVer(null)} />

        {/* relato */}
        <div className="mx-auto mt-16 max-w-[720px] text-left text-[clamp(19px,1.7vw,22px)] leading-[1.75] text-tinta-suave">
          <Revela as="p" className="mb-6 first-letter:float-left first-letter:pr-2.5 first-letter:pt-2 first-letter:font-script first-letter:text-[3.4em] first-letter:leading-[.8] first-letter:text-vino">En el 2015 nos conocimos en el colegio. Manuel era uno de los mejores amigos de Mariana y, aunque parezca difícil de creer, ¡a ninguno le gustaba el otro! Pero, como dicen, las mejores historias comienzan cuando menos te lo esperás.</Revela>
          <Revela as="p" className="mb-6">En el 2019 llegó nuestra primera cita, nada más y nada menos que en Rostipollos de Paseo Metrópoli (un lugar que ya ni existe, pero que siempre tendrá un espacio especial en nuestra historia). Y el 24 de mayo del 2020, aquella amistad se convirtió oficialmente en una historia de amor.</Revela>
          <Revela as="p" className="mb-6">Seis años después, seguimos siendo ese dúo de personalidades completamente diferentes, pero que se complementan a la perfección. En febrero del 2026 dimos un gran paso: ¡nos fuimos a vivir juntos! Y ahora compartimos nuestro hogar con Maggie, Togui y Luna, quienes hacen que nuestra pequeña familia sea aún más especial.</Revela>
          <Revela as="p" className="mb-6">Y pensar que todo comenzó con una amistad en el colegio… Hoy nos preparamos para nuestra aventura más importante: decir «Sí, acepto» ante Dios y rodeados de las personas que más queremos. No podríamos estar más felices de compartir este nuevo capítulo con ustedes.</Revela>
        </div>

        <LineaDeTiempo />

        <Revela className="mt-20 flex flex-col items-center gap-2.5">
          <p className="script text-[clamp(40px,5vw,60px)] text-vino">Y esto es solo el comienzo…</p>
          <button type="button" onClick={() => ir('inicio')} className="sc mt-6 min-h-11 cursor-pointer text-[14px] text-olivo underline underline-offset-4">← Volver a la invitación</button>
        </Revela>
      </section>
    </Pagina>
  );
}
