"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: "radial-gradient(ellipse at center, rgba(14,79,46,0.2) 0%, #0D0D0D 70%)",
      }}
    >
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          className="font-sans text-[10px] tracking-[0.5em] text-brand-gold/60 uppercase mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          Tabacalera Alfambra · EST. MCMXCII
        </motion.p>

        <motion.h1
          className="font-serif text-5xl md:text-8xl text-brand-ivory leading-tight mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          El Arte de<br />
          <span className="text-brand-gold italic">Detener el Tiempo</span>
        </motion.h1>

        <motion.div
          className="h-px w-32 mx-auto bg-brand-gold mb-8"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
        />

        <motion.p
          className="font-sans text-sm md:text-base text-brand-gold/70 max-w-xl mx-auto leading-relaxed mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          Bienvenidos a Tabacalera Alfambra. No fabricamos puros; custodiamos
          una tradición artesanal donde la tierra, el fuego y el tiempo se alían
          para dar vida a piezas únicas. Descubra el placer de fumar sin prisa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          <Link
            href="/#portfolio"
            className="font-sans text-xs tracking-[0.3em] uppercase text-brand-gold border-b border-brand-gold pb-1 hover:text-brand-ivory hover:border-brand-ivory transition-colors"
          >
            Descubrir
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
