"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="nosotros" className="py-24 md:py-36 bg-brand-ivory" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            className="relative pl-8"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-brand-green" />
            <p className="font-sans text-[10px] tracking-[0.4em] text-brand-green uppercase mb-6">
              Nuestra Historia
            </p>
            <h2 className="font-serif text-brand-dark text-3xl md:text-4xl leading-snug mb-6">
              Una Herencia<br />
              <em>Grabada en la Tierra</em>
            </h2>
            <blockquote className="font-serif text-brand-dark/60 text-lg leading-relaxed italic">
              &ldquo;El tiempo no se detiene — nosotros lo capturamos en cada hoja.&rdquo;
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            <p className="font-sans text-sm text-brand-dark/70 leading-relaxed mb-6">
              Desde 1992, Tabacalera Alfambra ha cultivado una tradición de excelencia que une
              el suelo volcánico de Nicaragua con la sensibilidad mediterránea de Valencia. Cada
              cigarro que sale de nuestros humidores ha sido seleccionado a mano, fermentado con
              paciencia y ensamblado por maestros torcedores de tercera generación.
            </p>
            <p className="font-sans text-sm text-brand-dark/70 leading-relaxed mb-6">
              Nuestra filosofía es simple: no hacemos cigarros en masa. Hacemos momentos.
              Cada ligada es el resultado de años de experimentación, fracasos silenciosos y
              descubrimientos que solo el tiempo puede revelar.
            </p>
            <div className="h-px w-16 bg-brand-green mt-8" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
