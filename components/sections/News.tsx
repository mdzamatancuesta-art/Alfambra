"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const news = [
  {
    id: 1,
    title: "Alfambra Selección gana el Premio Internacional del Habano",
    date: "12 Marzo 2024",
    excerpt: "Por tercer año consecutivo, nuestra línea Selección ha sido reconocida entre los mejores cigarros premium del mundo en la feria de La Habana.",
    tall: true,
  },
  {
    id: 2,
    title: "Nueva vitola: El Brujito Gordito",
    date: "28 Enero 2024",
    excerpt: "Presentamos el formato más ancho de nuestra línea insignia, con una ligada reforzada pensada para sesiones largas.",
    tall: false,
  },
  {
    id: 3,
    title: "Visita a las vegas de Jalapa",
    date: "5 Noviembre 2023",
    excerpt: "Nuestro maestro ligador viajó al norte de Nicaragua para supervisar la cosecha de hoja de capa del próximo año.",
    tall: false,
  },
  {
    id: 4,
    title: "Alejandro Mata: historia de un lanzamiento único",
    date: "30 Septiembre 2023",
    excerpt: "La creación de nuestra vitola de autor requirió cuatro años de experimentación y más de treinta ligadas descartadas antes de encontrar la fórmula perfecta.",
    tall: true,
  },
];

export default function News() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="noticias" className="py-24 md:py-36 bg-brand-ivory" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans text-[10px] tracking-[0.4em] text-brand-green uppercase mb-4">
            Actualidad
          </p>
          <h2 className="font-serif text-brand-dark text-4xl md:text-5xl">Noticias</h2>
        </motion.div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          {news.map((item, i) => (
            <motion.article
              key={item.id}
              className={`break-inside-avoid mb-6 bg-white border-t-2 border-brand-gold p-6 ${
                item.tall ? "pb-12" : ""
              }`}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <p className="font-sans text-[9px] tracking-[0.3em] text-brand-green/60 uppercase mb-3">
                {item.date}
              </p>
              <h3 className="font-serif text-brand-dark text-lg leading-snug mb-3">{item.title}</h3>
              <div className="h-px w-8 bg-brand-gold mb-3" />
              <p className="font-sans text-xs text-brand-dark/60 leading-relaxed">{item.excerpt}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
