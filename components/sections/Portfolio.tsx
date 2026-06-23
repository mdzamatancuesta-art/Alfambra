"use client";

import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { products, Product } from "@/lib/products";
import ProductCard from "@/components/ui/ProductCard";
import BoutiqueModal from "@/components/ui/BoutiqueModal";

export default function Portfolio() {
  const [selected, setSelected] = useState<Product | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="py-24 md:py-36 bg-brand-dark" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
        >
          <p className="font-sans text-[10px] tracking-[0.4em] text-brand-gold/50 uppercase mb-4">
            Colección
          </p>
          <h2 className="font-serif text-brand-gold text-4xl md:text-5xl">Nuestras Líneas</h2>
          <div className="h-px w-24 mx-auto bg-brand-gold/40 mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-gold/10">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.43, 0.13, 0.23, 0.96] }}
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
