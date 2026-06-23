"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const e = [0.22, 1, 0.36, 1];

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: e }}
    >
      {children}
    </motion.div>
  );
}

export default function Nosotros() {
  return (
    <main>
      {/* ── OPENING ─────────────────────────────────── */}
      <section
        className="min-h-screen flex flex-col justify-end pb-20 md:pb-32 px-8 md:px-16 pt-40 relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 80%, rgba(11,66,40,.2) 0%, #080808 60%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "180px",
          }}
        />
        <div className="max-w-5xl relative z-10">
          <motion.p
            className="font-sans text-brand-gold/40 uppercase mb-8"
            style={{ fontSize: ".55rem", letterSpacing: ".6em" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Nosotros
          </motion.p>
          <motion.h1
            className="font-serif text-brand-ivory leading-[0.9]"
            style={{ fontSize: "clamp(3rem, 9vw, 10rem)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.1, ease: e }}
          >
            Una Herencia<br />
            <em className="text-brand-gold">Grabada</em><br />
            en la Tierra
          </motion.h1>
          <motion.div
            className="h-px bg-brand-gold/25 mt-10"
            style={{ width: "clamp(48px, 6vw, 100px)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.9, ease: e }}
          />
        </div>
      </section>

      {/* ── PRIMERA COLUMNA ─────────────────────────── */}
      <section className="bg-brand-ivory py-28 md:py-40">
        <div className="max-w-6xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
            <Reveal>
              <blockquote
                className="font-serif text-brand-dark leading-[1.2]"
                style={{ fontSize: "clamp(1.6rem, 3vw, 3rem)" }}
              >
                &ldquo;El tiempo no se detiene — nosotros lo capturamos en cada hoja.&rdquo;
              </blockquote>
            </Reveal>
            <div>
              <Reveal delay={0.15}>
                <p className="font-sans text-brand-dark/60 text-sm leading-[2] mb-6">
                  En Tabacalera Alfambra, cada cigarro es el capítulo de una historia que comenzó hace generaciones. Nuestra filosofía se cimienta en el respeto absoluto a los tiempos de la naturaleza: desde la cuidadosa selección de la semilla hasta el minucioso añejamiento en galera.
                </p>
              </Reveal>
              <Reveal delay={0.25}>
                <p className="font-sans text-brand-dark/60 text-sm leading-[2] mb-6">
                  Compartimos una pasión inquebrantable por el cigarro premium, garantizando una identidad propia y una regularidad excepcional en cada ligada. Los maestros torcedores de tercera generación son los guardianes de una técnica que no se escribe: se hereda.
                </p>
              </Reveal>
              <Reveal delay={0.35}>
                <p className="font-sans text-brand-dark/60 text-sm leading-[2]">
                  Desde el suelo volcánico de Jalapa hasta las bodegas climatizadas de Valencia, cada hoja recorre miles de kilómetros antes de transformarse en el placer que usted sostiene entre los dedos.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────── */}
      <section
        className="py-28 md:py-36"
        style={{ background: "#0d0d0d" }}
      >
        <div className="max-w-4xl mx-auto px-8 md:px-16">
          <div className="grid grid-cols-3 gap-0 divide-x divide-brand-gold/10">
            {[
              { n: "30+", label: "Años de tradición" },
              { n: "6",   label: "Líneas exclusivas" },
              { n: "40+", label: "Países distribuidores" },
            ].map(({ n, label }) => (
              <div key={label} className="text-center px-6 md:px-12 py-8">
                <p className="font-serif text-brand-gold" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>{n}</p>
                <p className="font-sans text-brand-ivory/30 mt-2" style={{ fontSize: ".55rem", letterSpacing: ".3em", textTransform: "uppercase" }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FILOSOFÍA ────────────────────────────────── */}
      <section className="bg-brand-ivory py-28 md:py-40">
        <div className="max-w-3xl mx-auto px-8 md:px-16 text-center">
          <Reveal>
            <p className="font-sans text-brand-green uppercase mb-10" style={{ fontSize: ".55rem", letterSpacing: ".5em" }}>Nuestra Filosofía</p>
            <h2 className="font-serif text-brand-dark leading-[1.1] mb-12" style={{ fontSize: "clamp(1.8rem, 3.5vw, 3.5rem)" }}>
              No hacemos cigarros en masa.<br /><em>Hacemos momentos.</em>
            </h2>
            <div className="h-px w-12 bg-brand-green/30 mx-auto mb-12" />
            <p className="font-sans text-brand-dark/55 text-sm leading-[2]">
              Cada ligada es el resultado de años de experimentación, fracasos silenciosos y descubrimientos que solo el tiempo puede revelar. El rigor de nuestro proceso no admite atajos: la calidad es consecuencia natural de la paciencia.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-16 flex items-center gap-8">
              <div className="h-px flex-1 bg-brand-dark/8" />
              <Link href="/portfolio" className="font-sans text-brand-green uppercase border-b border-brand-green/30 pb-0.5 flex-shrink-0 hover:border-brand-green transition-colors" style={{ fontSize: ".6rem", letterSpacing: ".4em" }}>
                Ver la Colección
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
