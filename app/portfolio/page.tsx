"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { products } from "@/lib/products";

const e = [0.22, 1, 0.36, 1];

export default function Portfolio() {
  return (
    <main>
      {/* ── HEADER ───────────────────────────────────── */}
      <section
        className="pt-44 pb-20 md:pt-52 md:pb-28 px-8 md:px-16"
        style={{ background: "#080808" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.p
            className="font-sans text-brand-gold/40 uppercase mb-6"
            style={{ fontSize: ".55rem", letterSpacing: ".6em" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Colección Exclusiva
          </motion.p>
          <motion.h1
            className="font-serif text-brand-ivory leading-[0.9]"
            style={{ fontSize: "clamp(3rem, 9vw, 10rem)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: e }}
          >
            Nuestras<br /><em className="text-brand-gold">Líneas</em>
          </motion.h1>
          <motion.div
            className="h-px bg-brand-gold/15 mt-10"
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: e }}
          />
        </div>
      </section>

      {/* ── PRODUCTS LIST ────────────────────────────── */}
      {products.map((product, i) => (
        <Link key={product.id} href={`/portfolio/${product.id}`}>
          <motion.section
            className="relative flex items-end overflow-hidden cursor-pointer group"
            style={{
              minHeight: "85vh",
              background: `radial-gradient(ellipse 70% 60% at 30% 60%, ${product.color}22 0%, #080808 65%)`,
            }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: e }}
          >
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.035]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                backgroundSize: "180px",
              }}
            />

            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(8,8,8,.92) 0%, transparent 50%)",
              }}
            />

            <div className="absolute top-8 right-8 md:top-12 md:right-16">
              <span
                className="font-sans text-brand-ivory/20"
                style={{ fontSize: ".55rem", letterSpacing: ".4em", textTransform: "uppercase" }}
              >
                0{i + 1} / 0{products.length}
              </span>
            </div>

            <div className="relative z-10 px-8 md:px-16 pb-16 md:pb-24 w-full">
              <p
                className="font-sans text-brand-gold/50 uppercase mb-4 transition-colors group-hover:text-brand-gold/80"
                style={{ fontSize: ".55rem", letterSpacing: ".5em" }}
              >
                {product.origen}
              </p>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <h2
                  className="font-serif text-brand-ivory leading-[0.9] transition-colors group-hover:text-brand-gold"
                  style={{ fontSize: "clamp(2.5rem, 7vw, 8rem)" }}
                >
                  {product.name}
                </h2>
                <div className="flex items-center gap-4 flex-shrink-0 pb-2">
                  <p
                    className="font-sans text-brand-ivory/30 transition-colors group-hover:text-brand-ivory/60"
                    style={{ fontSize: ".6rem", letterSpacing: ".4em", textTransform: "uppercase" }}
                  >
                    Ver Ficha
                  </p>
                  <span className="text-brand-gold/40 group-hover:text-brand-gold transition-colors text-lg">→</span>
                </div>
              </div>
              <div
                className="h-px bg-brand-gold/10 mt-8 transition-colors group-hover:bg-brand-gold/25"
              />
            </div>
          </motion.section>
        </Link>
      ))}
    </main>
  );
}
