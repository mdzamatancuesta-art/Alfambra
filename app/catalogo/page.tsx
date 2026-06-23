"use client";

import { motion } from "framer-motion";

const e = [0.22, 1, 0.36, 1];

const langs = [
  {
    code: "ES", name: "Español",
    flag: <svg viewBox="0 0 60 40" width="72" height="48" aria-label="España"><rect width="60" height="40" fill="#c60b1e"/><rect y="10" width="60" height="20" fill="#ffc400"/></svg>,
  },
  {
    code: "EN", name: "English",
    flag: <svg viewBox="0 0 60 40" width="72" height="48" aria-label="UK"><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="white" strokeWidth="8"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#c8102e" strokeWidth="4"/><path d="M30,0 V40 M0,20 H60" stroke="white" strokeWidth="12"/><path d="M30,0 V40 M0,20 H60" stroke="#c8102e" strokeWidth="7"/></svg>,
  },
  {
    code: "DE", name: "Deutsch",
    flag: <svg viewBox="0 0 60 40" width="72" height="48" aria-label="Deutschland"><rect width="60" height="14" fill="#000"/><rect y="13" width="60" height="14" fill="#d00"/><rect y="26" width="60" height="14" fill="#ffcc00"/></svg>,
  },
  {
    code: "PT", name: "Português",
    flag: <svg viewBox="0 0 60 40" width="72" height="48" aria-label="Portugal"><rect width="60" height="40" fill="#009c3b"/><rect x="18" width="42" height="40" fill="#fedf00"/><ellipse cx="30" cy="20" rx="8" ry="8" fill="#002776"/></svg>,
  },
];

export default function Catalogo() {
  return (
    <main className="min-h-screen flex flex-col" style={{ background: "#080808" }}>
      <section className="flex-1 flex flex-col items-center justify-center px-8 text-center py-40">
        <motion.p
          className="font-sans text-brand-gold/40 uppercase mb-8"
          style={{ fontSize: ".55rem", letterSpacing: ".6em" }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        >
          Documentación
        </motion.p>
        <motion.h1
          className="font-serif text-brand-ivory leading-[0.9] mb-6"
          style={{ fontSize: "clamp(2.5rem, 8vw, 8rem)" }}
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.1, ease: e }}
        >
          Catálogo<br /><em className="text-brand-gold">Oficial</em>
        </motion.h1>
        <motion.div
          className="h-px bg-brand-gold/20 mb-8"
          style={{ width: "clamp(48px, 6vw, 100px)" }}
          initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.9, ease: e }}
        />
        <motion.p
          className="font-sans text-brand-ivory/25 text-sm max-w-sm leading-relaxed mb-20"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}
        >
          Especificaciones técnicas completas y disponibilidad de formatos en cuatro idiomas.
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-20">
          {langs.map((lang, i) => (
            <motion.a
              key={lang.code}
              href="#"
              className="group flex flex-col items-center gap-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.3 + i * 0.08, ease: e }}
            >
              <div className="overflow-hidden border border-brand-gold/10 group-hover:border-brand-gold/35 transition-colors duration-300">
                {lang.flag}
              </div>
              <div className="text-center">
                <p className="font-serif text-brand-gold text-sm mb-1">{lang.name}</p>
                <p className="font-sans text-brand-gold/30 group-hover:text-brand-gold/60 transition-colors" style={{ fontSize: ".5rem", letterSpacing: ".35em", textTransform: "uppercase" }}>PDF · Descargar</p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>
    </main>
  );
}
