"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/lib/products";

interface Props {
  product: Product | null;
  onClose: () => void;
}

function StrengthBar({ level, color }: { level: number; color: string }) {
  return (
    <div className="flex gap-2 items-center mt-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="h-0.5 flex-1 rounded-full transition-all"
          style={{
            background: i < level ? color : "rgba(200,169,106,0.12)",
          }}
        />
      ))}
    </div>
  );
}

const specs = [
  { key: "strength" as const, label: "Fortaleza" },
  { key: "capa" as const, label: "Capa" },
  { key: "origen" as const, label: "Origen" },
  { key: "longitud" as const, label: "Longitud" },
  { key: "cepo" as const, label: "Cepo" },
  { key: "formatos" as const, label: "Formato" },
];

export default function BoutiqueModal({ product, onClose }: Props) {
  return (
    <AnimatePresence>
      {product && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          <motion.div
            layoutId={`card-${product.id}`}
            className="fixed inset-3 md:inset-12 z-[101] bg-[#0c0c0c] border border-brand-gold/15 overflow-auto"
          >
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse at top left, ${product.color}20 0%, transparent 50%)`,
              }}
            />

            <div
              className="absolute top-0 left-0 bottom-0 w-px"
              style={{ background: `linear-gradient(to bottom, ${product.color}, transparent)` }}
            />

            <button
              className="absolute top-6 right-6 z-10 font-sans text-brand-gold/60 text-3xl leading-none hover:text-brand-gold transition-colors"
              onClick={onClose}
              aria-label="Cerrar"
            >
              ×
            </button>

            <div className="relative z-10 p-8 md:p-14">
              <p className="font-sans text-[9px] tracking-[0.5em] text-brand-ivory/30 uppercase mb-3">
                Ficha Boutique · Tabacalera Alfambra
              </p>

              <h2 className="font-serif text-brand-gold text-4xl md:text-6xl mb-2 leading-tight">
                {product.name}
              </h2>
              <p className="font-sans text-xs text-brand-ivory/40 italic mb-6">{product.subtitle}</p>

              <div className="h-px w-24 mb-3" style={{ background: product.color }} />

              <p className="font-sans text-[10px] tracking-[0.3em] text-brand-gold/40 uppercase mb-1">Fortaleza</p>
              <StrengthBar level={product.strengthLevel} color={product.color} />

              <div className="h-px w-full bg-brand-gold/8 mt-8 mb-8" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-0">
                  <p className="font-sans text-[9px] tracking-[0.4em] text-brand-gold/40 uppercase mb-4">Especificaciones</p>
                  <div className="space-y-5">
                    {specs.map(({ key, label }) => (
                      <div key={key}>
                        <p className="font-sans text-[9px] tracking-[0.3em] text-brand-gold/50 uppercase mb-0.5">{label}</p>
                        <p className="font-sans text-sm text-brand-ivory/80">{product[key]}</p>
                        <div className="h-px w-full bg-brand-gold/8 mt-3" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <p className="font-sans text-[9px] tracking-[0.4em] text-brand-gold/40 uppercase mb-4">Historia</p>
                    <p className="font-sans text-sm text-brand-ivory/65 leading-relaxed">
                      {product.historia}
                    </p>
                  </div>

                  <div className="h-px w-full bg-brand-gold/8" />

                  <div>
                    <p className="font-sans text-[9px] tracking-[0.4em] text-brand-gold/40 uppercase mb-4">Maridajes Recomendados</p>
                    <p className="font-sans text-sm text-brand-ivory/65 leading-relaxed italic">
                      {product.maridajes}
                    </p>
                  </div>

                  <div className="pt-4">
                    <div
                      className="inline-flex items-center gap-3 px-6 py-3 border"
                      style={{ borderColor: `${product.color}60` }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: product.color }}
                      />
                      <span className="font-sans text-[9px] tracking-[0.35em] text-brand-gold/60 uppercase">
                        {product.origen}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
