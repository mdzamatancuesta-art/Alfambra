"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const languages = [
  {
    code: "ES",
    label: "Español",
    file: "#",
    flag: (
      <svg viewBox="0 0 60 40" className="w-8 h-5" aria-hidden="true">
        <rect width="60" height="40" fill="#c60b1e" />
        <rect y="10" width="60" height="20" fill="#ffc400" />
      </svg>
    ),
  },
  {
    code: "EN",
    label: "English",
    file: "#",
    flag: (
      <svg viewBox="0 0 60 40" className="w-8 h-5" aria-hidden="true">
        <rect width="60" height="40" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="white" strokeWidth="8" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#c8102e" strokeWidth="4" />
        <path d="M30,0 V40 M0,20 H60" stroke="white" strokeWidth="13" />
        <path d="M30,0 V40 M0,20 H60" stroke="#c8102e" strokeWidth="8" />
      </svg>
    ),
  },
  {
    code: "DE",
    label: "Deutsch",
    file: "#",
    flag: (
      <svg viewBox="0 0 60 40" className="w-8 h-5" aria-hidden="true">
        <rect width="60" height="14" fill="#000" />
        <rect y="13" width="60" height="14" fill="#d00" />
        <rect y="26" width="60" height="14" fill="#ffcc00" />
      </svg>
    ),
  },
  {
    code: "PT",
    label: "Português",
    file: "#",
    flag: (
      <svg viewBox="0 0 60 40" className="w-8 h-5" aria-hidden="true">
        <rect width="60" height="40" fill="#009c3b" />
        <rect x="18" width="42" height="40" fill="#fedf00" />
        <ellipse cx="30" cy="20" rx="8" ry="8" fill="#002776" />
      </svg>
    ),
  },
];

const ease = [0.43, 0.13, 0.23, 0.96];

export default function Catalogue() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="catalogo" className="py-24 md:py-40 bg-brand-dark" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
          className="mb-20"
        >
          <p className="font-sans text-[9px] tracking-[0.5em] text-brand-gold/40 uppercase mb-4">
            Documentación
          </p>
          <h2 className="font-serif text-brand-gold text-4xl md:text-5xl mb-6">
            Catálogo Oficial
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px flex-1 max-w-[60px] bg-brand-gold/20" />
            <span className="w-1 h-1 rounded-full bg-brand-gold/40" />
            <div className="h-px flex-1 max-w-[60px] bg-brand-gold/20" />
          </div>
          <p className="font-sans text-sm text-brand-ivory/40 max-w-md mx-auto leading-relaxed">
            Descargue nuestro catálogo completo con especificaciones técnicas, fotografías
            y disponibilidad de formatos en su idioma.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-brand-gold/8">
          {languages.map((lang, i) => (
            <motion.a
              key={lang.code}
              href={lang.file}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease }}
              whileHover={{ backgroundColor: "rgba(200,169,106,0.06)" }}
              className="group flex flex-col items-center gap-5 py-10 px-6 cursor-pointer bg-[#111111] transition-colors duration-300"
            >
              <div className="overflow-hidden rounded-sm border border-brand-gold/10 group-hover:border-brand-gold/30 transition-colors">
                {lang.flag}
              </div>
              <div>
                <p className="font-serif text-brand-gold text-sm tracking-wide mb-1">{lang.label}</p>
                <p className="font-sans text-[8px] tracking-[0.35em] text-brand-gold/35 uppercase group-hover:text-brand-gold/60 transition-colors">
                  PDF · Descargar
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
