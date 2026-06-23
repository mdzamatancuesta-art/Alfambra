"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { products, Product } from "@/lib/products";
import ProductCard from "@/components/ui/ProductCard";
import BoutiqueModal from "@/components/ui/BoutiqueModal";

const ease = [0.43, 0.13, 0.23, 0.96];

export default function Portfolio() {
  const [selected, setSelected] = useState<Product | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="portfolio"
      className="py-24 md:py-40 bg-brand-dark relative overflow-hidden"
      ref={ref}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(14,79,46,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease }}
        >
          <p className="font-sans text-[9px] tracking-[0.5em] text-brand-gold/40 uppercase mb-4">
            Colección Exclusiva
          </p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <h2 className="font-serif text-brand-gold text-4xl md:text-6xl leading-tight">
              Nuestras<br />
              <em>Líneas</em>
            </h2>
            <p className="font-sans text-xs text-brand-ivory/30 max-w-xs leading-relaxed">
              Seis expresiones del oficio maestro. Haga clic en cualquier línea para acceder
              a su ficha boutique completa.
            </p>
          </div>
          <div className="h-px w-full bg-brand-gold/10 mt-10" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-gold/8">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease }}
            >
              <ProductCard product={product} onSelect={setSelected} />
            </motion.div>
          ))}
        </div>
      </div>

      <BoutiqueModal product={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
