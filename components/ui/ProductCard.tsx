"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/products";

interface Props {
  product: Product;
  onSelect: (p: Product) => void;
}

function StrengthDots({ level }: { level: number }) {
  return (
    <div className="flex gap-1 items-center">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full transition-colors"
          style={{
            background: i < level ? "#C8A96A" : "rgba(200,169,106,0.15)",
          }}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product, onSelect }: Props) {
  return (
    <motion.div
      layoutId={`card-${product.id}`}
      className="relative bg-[#111111] cursor-pointer overflow-hidden h-full group"
      style={{ transformStyle: "preserve-3d" }}
      whileHover={{
        rotateY: 4,
        rotateX: -2,
        scale: 1.02,
        z: 20,
        boxShadow: `0 24px 64px rgba(200,169,106,0.18), 0 0 0 1px rgba(200,169,106,0.12)`,
      }}
      transition={{ duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
      onClick={() => onSelect(product)}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-0.5 transition-opacity duration-300 opacity-60 group-hover:opacity-100"
        style={{ background: product.color }}
      />

      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at top left, ${product.color}18 0%, transparent 60%)`,
        }}
      />

      <div className="relative z-10 p-7">
        <div className="flex items-start justify-between mb-5">
          <div>
            <p className="font-sans text-[9px] tracking-[0.4em] text-brand-ivory/30 uppercase mb-1">
              {product.origen}
            </p>
            <h3 className="font-serif text-brand-gold text-2xl leading-tight">{product.name}</h3>
          </div>
          <span
            className="flex-shrink-0 mt-1 w-2 h-2 rounded-full"
            style={{ background: product.color }}
          />
        </div>

        <p className="font-sans text-[10px] text-brand-ivory/40 italic mb-5 leading-relaxed">
          {product.subtitle}
        </p>

        <div className="h-px w-8 mb-5" style={{ background: `${product.color}80` }} />

        <p className="font-sans text-[11px] text-brand-ivory/50 leading-relaxed line-clamp-3 mb-6">
          {product.historia}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <p className="font-sans text-[8px] tracking-[0.3em] text-brand-gold/40 uppercase">Fortaleza</p>
            <StrengthDots level={product.strengthLevel} />
          </div>
          <span className="font-sans text-[9px] tracking-[0.25em] text-brand-gold/50 uppercase group-hover:text-brand-gold transition-colors">
            Descubrir →
          </span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `${product.color}30` }} />
      </div>
    </motion.div>
  );
}
