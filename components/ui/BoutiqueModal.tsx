"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/lib/products";

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function BoutiqueModal({ product, onClose }: Props) {
  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            layoutId={`card-${product.id}`}
            className="fixed inset-4 md:inset-16 z-[101] bg-[#111] border border-brand-gold/20 overflow-auto p-8 md:p-16"
          >
            <button
              className="absolute top-6 right-6 font-sans text-brand-gold text-2xl hover:text-brand-ivory transition-colors"
              onClick={onClose}
            >
              ×
            </button>

            <p className="font-sans text-[10px] tracking-[0.4em] text-brand-ivory/40 uppercase mb-4">
              Ficha Boutique
            </p>
            <h2 className="font-serif text-brand-gold text-4xl md:text-6xl mb-6 leading-tight">
              {product.name}
            </h2>
            <div className="h-px w-24 bg-brand-gold mb-8" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                {[
                  { label: "Fortaleza", value: product.strength },
                  { label: "Capa", value: product.capa },
                  { label: "Origen", value: product.origen },
                  { label: "Formatos", value: product.formatos },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <p className="font-sans text-[10px] tracking-[0.3em] text-brand-gold/60 uppercase mb-1">
                      {label}
                    </p>
                    <p className="font-sans text-sm text-brand-ivory/80">{value}</p>
                    <div className="h-px w-full bg-brand-gold/10 mt-3" />
                  </div>
                ))}
              </div>
              <div className="space-y-6">
                <div>
                  <p className="font-sans text-[10px] tracking-[0.3em] text-brand-gold/60 uppercase mb-2">
                    Historia
                  </p>
                  <p className="font-sans text-sm text-brand-ivory/70 leading-relaxed">
                    {product.historia}
                  </p>
                </div>
                <div className="h-px w-full bg-brand-gold/10" />
                <div>
                  <p className="font-sans text-[10px] tracking-[0.3em] text-brand-gold/60 uppercase mb-2">
                    Maridajes Recomendados
                  </p>
                  <p className="font-sans text-sm text-brand-ivory/70 leading-relaxed">
                    {product.maridajes}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
