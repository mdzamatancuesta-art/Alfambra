"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const languages = [
  { code: "ES", label: "Español",   flag: "🇪🇸", file: "#" },
  { code: "EN", label: "English",   flag: "🇬🇧", file: "#" },
  { code: "DE", label: "Deutsch",   flag: "🇩🇪", file: "#" },
  { code: "PT", label: "Português", flag: "🇵🇹", file: "#" },
];

export default function Catalogue() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="catalogo" className="py-24 md:py-36 bg-brand-dark" ref={ref}>
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="font-sans text-[10px] tracking-[0.4em] text-brand-gold/50 uppercase mb-4">
            Documentación
          </p>
          <h2 className="font-serif text-brand-gold text-4xl md:text-5xl mb-4">
            Catálogo Multilingüe
          </h2>
          <p className="font-sans text-sm text-brand-ivory/50 max-w-md mx-auto">
            Descargue nuestro catálogo completo con especificaciones técnicas, fotografías y
            disponibilidad de formatos en su idioma.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-8">
          {languages.map((lang, i) => (
            <motion.a
              key={lang.code}
              href={lang.file}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ scale: 1.05 }}
              className="group flex flex-col items-center gap-4 cursor-pointer"
            >
              <div className="w-20 h-20 rounded-full border border-brand-gold/40 flex items-center justify-center text-3xl group-hover:bg-brand-gold/10 group-hover:border-brand-gold transition-all duration-300">
                {lang.flag}
              </div>
              <div>
                <p className="font-serif text-brand-gold text-sm">{lang.label}</p>
                <p className="font-sans text-[9px] tracking-[0.3em] text-brand-gold/50 uppercase mt-1">
                  Descargar PDF
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
