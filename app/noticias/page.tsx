"use client";

import { motion } from "framer-motion";

const e = [0.22, 1, 0.36, 1];

const news = [
  {
    id: 1, category: "Premios", featured: true,
    title: "Alfambra Selección gana el Premio Internacional del Habano",
    date: "12 Marzo 2024",
    body: "Por tercer año consecutivo, nuestra línea Selección ha sido reconocida entre los mejores cigarros premium del mundo en la feria de La Habana. Un reconocimiento que refleja el trabajo callado de años de fermentación y añejamiento.",
  },
  {
    id: 2, category: "Lanzamiento", featured: false,
    title: "Nueva vitola: El Brujito Gordito",
    date: "28 Enero 2024",
    body: "Presentamos el formato más ancho de nuestra línea insignia, con una ligada reforzada pensada para sesiones largas de hasta noventa minutos.",
  },
  {
    id: 3, category: "Origen", featured: false,
    title: "Visita a las vegas de Jalapa",
    date: "5 Noviembre 2023",
    body: "Nuestro maestro ligador viajó al norte de Nicaragua para supervisar la cosecha de hoja de capa del próximo año bajo las lluvias de octubre.",
  },
  {
    id: 4, category: "Historia", featured: false,
    title: "Alejandro Mata: historia de un lanzamiento único",
    date: "30 Septiembre 2023",
    body: "Cuatro años de experimentación y más de treinta ligadas descartadas antes de encontrar la fórmula. El resultado habla por sí solo.",
  },
];

export default function Noticias() {
  const featured = news.find((n) => n.featured)!;
  const rest = news.filter((n) => !n.featured);

  return (
    <main>
      {/* ── HEADER ───────────────────────────────────── */}
      <section
        className="pt-44 pb-20 px-8 md:px-16"
        style={{ background: "#080808" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.p
            className="font-sans text-brand-gold/40 uppercase mb-6"
            style={{ fontSize: ".55rem", letterSpacing: ".6em" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.3 }}
          >
            Actualidad
          </motion.p>
          <motion.h1
            className="font-serif text-brand-ivory leading-[0.9]"
            style={{ fontSize: "clamp(3rem, 9vw, 10rem)" }}
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: e }}
          >
            Noticias<br /><em className="text-brand-gold">&amp; Media</em>
          </motion.h1>
          <motion.div className="h-px bg-brand-gold/15 mt-10" initial={{ scaleX: 0, originX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: 0.8, ease: e }} />
        </div>
      </section>

      {/* ── FEATURED ─────────────────────────────────── */}
      <section className="bg-brand-ivory py-24 md:py-36 px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: e }}
          >
            <p className="font-sans text-brand-green uppercase mb-6" style={{ fontSize: ".55rem", letterSpacing: ".5em" }}>{featured.category} · Destacado</p>
            <h2 className="font-serif text-brand-dark leading-[1.1] mb-8" style={{ fontSize: "clamp(2rem, 5vw, 5rem)" }}>{featured.title}</h2>
            <div className="h-px w-16 bg-brand-dark/15 mb-8" />
            <p className="font-sans text-brand-dark/55 text-sm leading-[2] max-w-2xl">{featured.body}</p>
            <p className="font-sans text-brand-dark/30 uppercase mt-8" style={{ fontSize: ".55rem", letterSpacing: ".35em" }}>{featured.date}</p>
          </motion.div>
        </div>
      </section>

      {/* ── REST ─────────────────────────────────────── */}
      <section className="py-24 px-8 md:px-16" style={{ background: "#0d0d0d" }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-px bg-brand-gold/8">
            {rest.map((item, i) => (
              <motion.article
                key={item.id}
                className="bg-[#0d0d0d] p-8 md:p-10 group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: e }}
              >
                <p className="font-sans text-brand-gold/40 uppercase mb-5" style={{ fontSize: ".5rem", letterSpacing: ".4em" }}>{item.category}</p>
                <h3 className="font-serif text-brand-ivory text-lg leading-snug mb-5 group-hover:text-brand-gold transition-colors">{item.title}</h3>
                <div className="h-px w-8 bg-brand-gold/20 mb-5" />
                <p className="font-sans text-brand-ivory/35 text-xs leading-relaxed mb-6">{item.body}</p>
                <p className="font-sans text-brand-ivory/20 uppercase" style={{ fontSize: ".5rem", letterSpacing: ".3em" }}>{item.date}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
