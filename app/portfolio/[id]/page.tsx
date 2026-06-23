"use client";

import { useParams, notFound } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { products } from "@/lib/products";

const e = [0.22, 1, 0.36, 1];

export default function ProductPage() {
  const { id } = useParams() as { id: string };
  const product = products.find((p) => p.id === id);

  if (!product) return notFound();

  const specs = [
    { label: "Capa",       value: product.capa },
    { label: "Origen",     value: product.origen },
    { label: "Longitud",   value: product.longitud },
    { label: "Cepo",       value: product.cepo },
    { label: "Formato",    value: product.formatos },
    { label: "Maridajes",  value: product.maridajes },
  ];

  return (
    <main>
      {/* ── HERO ─────────────────────────────────────── */}
      <section
        className="min-h-screen flex flex-col justify-end pb-20 md:pb-28 pt-36 px-8 md:px-16 relative overflow-hidden"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 25% 60%, ${product.color}25 0%, #080808 60%)`,
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: "180px",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "linear-gradient(to top, rgba(8,8,8,.9) 0%, transparent 50%)" }}
        />

        <div className="relative z-10 max-w-5xl">
          <motion.p
            className="font-sans text-brand-gold/45 uppercase mb-5"
            style={{ fontSize: ".55rem", letterSpacing: ".6em" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {product.origen}
          </motion.p>

          <motion.h1
            className="font-serif text-brand-ivory leading-[0.88]"
            style={{ fontSize: "clamp(3rem, 10vw, 11rem)" }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.1, ease: e }}
          >
            {product.name}
          </motion.h1>

          <motion.p
            className="font-sans text-brand-ivory/35 mt-5 italic"
            style={{ fontSize: ".75rem" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            {product.subtitle}
          </motion.p>

          <motion.div
            className="h-px mt-8"
            style={{ background: product.color, width: "clamp(48px, 6vw, 100px)", opacity: 0.6 }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1, ease: e }}
          />
        </div>
      </section>

      {/* ── STRENGTH ─────────────────────────────────── */}
      <section className="py-16 px-8 md:px-16" style={{ background: "#0d0d0d" }}>
        <div className="max-w-5xl mx-auto">
          <p className="font-sans text-brand-ivory/25 uppercase mb-4" style={{ fontSize: ".55rem", letterSpacing: ".4em" }}>Fortaleza — {product.strength}</p>
          <div className="flex gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-0.5 flex-1 rounded-full"
                style={{ background: i < product.strengthLevel ? product.color : "rgba(248,240,232,.06)" }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── HISTORIA + SPECS ─────────────────────────── */}
      <section className="py-24 md:py-36 px-8 md:px-16 bg-brand-ivory">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: e }}
          >
            <p className="font-sans text-brand-green uppercase mb-6" style={{ fontSize: ".55rem", letterSpacing: ".5em" }}>Historia</p>
            <p className="font-sans text-brand-dark/60 text-sm leading-[2]">{product.historia}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: e }}
          >
            <p className="font-sans text-brand-green uppercase mb-6" style={{ fontSize: ".55rem", letterSpacing: ".5em" }}>Especificaciones</p>
            <div className="space-y-5">
              {specs.map(({ label, value }) => (
                <div key={label}>
                  <p className="font-sans text-brand-dark/35 uppercase mb-1" style={{ fontSize: ".5rem", letterSpacing: ".35em" }}>{label}</p>
                  <p className="font-sans text-brand-dark/75 text-sm">{value}</p>
                  <div className="h-px bg-brand-dark/8 mt-4" />
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── BACK LINK ────────────────────────────────── */}
      <section className="py-20 px-8 md:px-16" style={{ background: "#080808" }}>
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            href="/portfolio"
            className="font-sans text-brand-ivory/30 uppercase border-b border-brand-ivory/10 pb-0.5 hover:text-brand-gold hover:border-brand-gold transition-colors"
            style={{ fontSize: ".6rem", letterSpacing: ".4em" }}
          >
            ← Volver a la Colección
          </Link>
          <Link
            href="/contacto"
            className="font-sans text-brand-gold/40 uppercase border-b border-brand-gold/15 pb-0.5 hover:text-brand-gold hover:border-brand-gold transition-colors"
            style={{ fontSize: ".6rem", letterSpacing: ".4em" }}
          >
            Solicitar Información →
          </Link>
        </div>
      </section>
    </main>
  );
}
