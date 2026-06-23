"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const e = [0.22, 1, 0.36, 1];

export default function Home() {
  return (
    <main>
      {/* ── HERO ─────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ background: "#080808" }}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "180px",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 45% at 50% 50%, rgba(11,66,40,.14) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 text-center px-6">
          <motion.p
            className="font-sans text-brand-gold/35 uppercase mb-14"
            style={{ fontSize: ".55rem", letterSpacing: ".7em" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4, ease: e }}
          >
            Est. MCMXCII &middot; Valencia, España
          </motion.p>

          <motion.h1
            className="font-serif text-brand-ivory leading-[0.88] tracking-tight"
            style={{ fontSize: "clamp(3.5rem, 13vw, 15rem)" }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.15, ease: e }}
          >
            Tabacalera<br />
            <em className="text-brand-gold">Alfambra</em>
          </motion.h1>

          <motion.div
            className="h-px mx-auto bg-brand-gold/25 mt-14 mb-14"
            style={{ width: "clamp(48px, 8vw, 120px)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.9, ease: e }}
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
          >
            <Link
              href="/portfolio"
              className="font-sans uppercase text-brand-gold border border-brand-gold/35 px-10 py-4 hover:bg-brand-gold hover:text-brand-dark transition-all duration-300"
              style={{ fontSize: ".6rem", letterSpacing: ".5em" }}
            >
              Descubrir la Colección
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <div
            className="w-px h-12 bg-gradient-to-b from-brand-gold/40 to-transparent"
            style={{ animation: "scrollDrop 2.2s ease-in-out infinite" }}
          />
        </motion.div>
      </section>

      {/* ── STATEMENT ────────────────────────────────── */}
      <section className="py-32 md:py-48 bg-brand-ivory overflow-hidden">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <p
            className="font-sans text-brand-green uppercase mb-16"
            style={{ fontSize: ".6rem", letterSpacing: ".5em" }}
          >
            La Filosofía
          </p>
          <h2
            className="font-serif text-brand-dark leading-[1.1]"
            style={{ fontSize: "clamp(1.9rem, 4.5vw, 5rem)" }}
          >
            No fabricamos puros; custodiamos una tradición artesanal donde la tierra, el fuego y el tiempo se alían para dar vida a piezas únicas.
          </h2>
          <div className="mt-20 flex items-center gap-8">
            <div className="h-px flex-1 bg-brand-dark/8" />
            <Link
              href="/nosotros"
              className="font-sans uppercase text-brand-green border-b border-brand-green/30 pb-0.5 flex-shrink-0 hover:border-brand-green transition-colors"
              style={{ fontSize: ".6rem", letterSpacing: ".4em" }}
            >
              Nuestra Historia
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
