"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const news = [
  {
    id: 1,
    category: "Premios",
    title: "Alfambra Selección gana el Premio Internacional del Habano",
    date: "12 Marzo 2024",
    excerpt:
      "Por tercer año consecutivo, nuestra línea Selección ha sido reconocida entre los mejores cigarros premium del mundo en la feria de La Habana. Un reconocimiento que refleja el trabajo callado de años de fermentación.",
    featured: true,
  },
  {
    id: 2,
    category: "Lanzamiento",
    title: "Nueva vitola: El Brujito Gordito",
    date: "28 Enero 2024",
    excerpt:
      "Presentamos el formato más ancho de nuestra línea insignia, con una ligada reforzada pensada para sesiones largas de hasta noventa minutos.",
    featured: false,
  },
  {
    id: 3,
    category: "Origen",
    title: "Visita a las vegas de Jalapa",
    date: "5 Noviembre 2023",
    excerpt:
      "Nuestro maestro ligador viajó al norte de Nicaragua para supervisar la cosecha de hoja de capa del próximo año bajo las lluvias de octubre.",
    featured: false,
  },
  {
    id: 4,
    category: "Historia",
    title: "Alejandro Mata: historia de un lanzamiento único",
    date: "30 Septiembre 2023",
    excerpt:
      "La creación de nuestra vitola de autor requirió cuatro años de experimentación y más de treinta ligadas descartadas antes de encontrar la fórmula perfecta. El resultado habla por sí solo.",
    featured: true,
  },
];

const ease = [0.43, 0.13, 0.23, 0.96];

export default function News() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="noticias" className="py-24 md:py-40 bg-brand-ivory" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
        >
          <p className="font-sans text-[9px] tracking-[0.5em] text-brand-green uppercase mb-4">
            Actualidad
          </p>
          <h2 className="font-serif text-brand-dark text-4xl md:text-5xl">Noticias &amp; Media</h2>
          <div className="h-px w-24 bg-brand-green/30 mt-6" />
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {news.map((item, i) => (
            <motion.article
              key={item.id}
              className="break-inside-avoid mb-6 bg-white group cursor-pointer overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease }}
              whileHover={{ y: -4 }}
            >
              <div className="h-0.5 w-full bg-brand-gold" />
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-sans text-[8px] tracking-[0.35em] text-brand-green uppercase">
                    {item.category}
                  </span>
                  {item.featured && (
                    <span className="font-sans text-[7px] tracking-[0.3em] text-brand-gold uppercase border border-brand-gold/50 px-2 py-0.5">
                      Destacado
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-brand-dark text-lg leading-snug mb-3 group-hover:text-brand-green transition-colors">
                  {item.title}
                </h3>
                <div className="h-px w-8 bg-brand-gold mb-3" />
                <p className="font-sans text-xs text-brand-dark/55 leading-relaxed mb-4">
                  {item.excerpt}
                </p>
                <p className="font-sans text-[9px] tracking-[0.3em] text-brand-dark/30 uppercase">
                  {item.date}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
