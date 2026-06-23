"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const ease = [0.43, 0.13, 0.23, 0.96];

const stats = [
  { value: "30+", label: "Años de tradición" },
  { value: "6",   label: "Líneas exclusivas" },
  { value: "40+", label: "Países distribuidores" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nosotros" className="py-24 md:py-40 bg-brand-ivory overflow-hidden" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease }}
        >
          <p className="font-sans text-[9px] tracking-[0.5em] text-brand-green uppercase">
            Nuestra Historia
          </p>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-12 md:gap-0 items-start mb-20">
          <motion.div
            className="md:col-span-5 md:col-start-1 relative pl-8"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-brand-green" />
            <h2 className="font-serif text-brand-dark text-3xl md:text-5xl leading-snug mb-8">
              Una Herencia<br />
              <em className="text-brand-green">Grabada en la Tierra</em>
            </h2>
            <blockquote className="font-serif text-brand-dark/50 text-lg md:text-xl leading-relaxed italic border-l-0">
              &ldquo;El tiempo no se detiene — nosotros lo capturamos en cada hoja.&rdquo;
            </blockquote>
          </motion.div>

          <motion.div
            className="md:col-span-6 md:col-start-7"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease }}
          >
            <p className="font-sans text-sm text-brand-dark/65 leading-loose mb-6">
              En Tabacalera Alfambra, cada cigarro es el capítulo de una historia que comenzó
              hace generaciones. Nuestra filosofía se cimienta en el respeto absoluto a los tiempos
              de la naturaleza: desde la cuidadosa selección de la semilla hasta el minucioso
              añejamiento en galera. Compartimos una pasión inquebrantable por el cigarro premium,
              garantizando una identidad propia y una regularidad excepcional en cada ligada.
            </p>
            <p className="font-sans text-sm text-brand-dark/65 leading-loose mb-6">
              Nuestra filosofía es simple: no hacemos cigarros en masa. Hacemos momentos. Cada
              ligada es el resultado de años de experimentación, fracasos silenciosos y
              descubrimientos que solo el tiempo puede revelar. Los maestros torcedores de
              tercera generación son los guardianes de una técnica que no se escribe: se hereda.
            </p>
            <p className="font-sans text-sm text-brand-dark/65 leading-loose">
              Desde el suelo volcánico de Jalapa hasta las bodegas climatizadas de Valencia,
              cada hoja recorre miles de kilómetros antes de transformarse en el placer que
              usted sostiene entre los dedos. Ese viaje es nuestra razón de ser.
            </p>
            <div className="h-px w-16 bg-brand-green mt-10" />
          </motion.div>
        </div>

        <motion.div
          className="border-t border-brand-dark/10 pt-14 grid grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease }}
        >
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-serif text-brand-green text-4xl md:text-5xl mb-2">{s.value}</p>
              <p className="font-sans text-[10px] tracking-[0.3em] text-brand-dark/40 uppercase">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
