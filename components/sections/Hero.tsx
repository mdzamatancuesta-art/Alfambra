"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const ease = [0.43, 0.13, 0.23, 0.96];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(14,79,46,0.18) 0%, #0D0D0D 65%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
        }}
      />

      <motion.div
        className="absolute top-1/4 left-[8%] w-px opacity-10"
        style={{ height: "35vh", background: "linear-gradient(to bottom, transparent, #C8A96A, transparent)" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 1.4, ease }}
      />
      <motion.div
        className="absolute top-1/4 right-[8%] w-px opacity-10"
        style={{ height: "35vh", background: "linear-gradient(to bottom, transparent, #C8A96A, transparent)" }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, delay: 1.4, ease }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: "70vmin",
          height: "70vmin",
          background: "radial-gradient(circle, rgba(14,79,46,0.07) 0%, transparent 65%)",
        }}
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.p
          className="font-sans text-[9px] tracking-[0.6em] text-brand-gold/50 uppercase mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
        >
          Tabacalera Alfambra · EST. MCMXCII · Valencia, España
        </motion.p>

        <motion.h1
          className="font-serif text-5xl sm:text-7xl md:text-[6rem] text-brand-ivory leading-[1.05] tracking-tight mb-8"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease }}
        >
          El Arte de<br />
          <em className="text-brand-gold">Detener el Tiempo</em>
        </motion.h1>

        <motion.div
          className="flex items-center justify-center gap-4 mb-10"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.9, ease }}
        >
          <div className="h-px flex-1 max-w-[80px] bg-brand-gold/40" />
          <span className="w-1 h-1 rounded-full bg-brand-gold/60" />
          <div className="h-px flex-1 max-w-[80px] bg-brand-gold/40" />
        </motion.div>

        <motion.p
          className="font-sans text-sm md:text-base text-brand-ivory/50 max-w-lg mx-auto leading-relaxed mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease }}
        >
          No fabricamos puros; custodiamos una tradición artesanal donde la tierra,
          el fuego y el tiempo se alían para dar vida a piezas únicas.
          Descubra el placer de fumar sin prisa.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <Link
            href="/#portfolio"
            className="font-sans text-[10px] tracking-[0.4em] uppercase text-brand-dark bg-brand-gold px-8 py-3.5 hover:bg-brand-ivory transition-colors duration-300"
          >
            Descubrir
          </Link>
          <Link
            href="/#nosotros"
            className="font-sans text-[10px] tracking-[0.4em] uppercase text-brand-gold/70 border-b border-brand-gold/30 pb-0.5 hover:text-brand-gold hover:border-brand-gold transition-colors"
          >
            Nuestra Historia
          </Link>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.8 }}
      >
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-brand-gold/60 to-transparent"
          animate={{ scaleY: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        <span className="font-sans text-[8px] tracking-[0.4em] text-brand-gold/30 uppercase">Scroll</span>
      </motion.div>
    </section>
  );
}
