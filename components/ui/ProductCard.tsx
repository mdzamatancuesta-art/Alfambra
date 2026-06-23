"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/products";

interface Props {
  product: Product;
  onSelect: (p: Product) => void;
}

export default function ProductCard({ product, onSelect }: Props) {
  return (
    <motion.div
      layoutId={`card-${product.id}`}
      className="relative bg-[#1a1a1a] p-6 cursor-pointer border-b border-brand-gold/40 overflow-hidden h-full"
      style={{ transformStyle: "preserve-3d" }}
      whileHover={{
        rotateY: 5,
        rotateX: -3,
        scale: 1.03,
        z: 20,
        boxShadow: "0 20px 60px rgba(200,169,106,0.2)",
      }}
      transition={{ duration: 0.3 }}
      onClick={() => onSelect(product)}
    >
      <div className="relative z-10">
        <p className="font-sans text-[10px] tracking-[0.3em] text-brand-ivory/40 uppercase mb-3">
          {product.origen} · Fortaleza {product.strength}
        </p>
        <h3 className="font-serif text-brand-gold text-xl mb-4 leading-tight">{product.name}</h3>
        <div className="h-px w-8 bg-brand-gold/50 mb-4" />
        <p className="font-sans text-xs text-brand-ivory/50 leading-relaxed line-clamp-2">
          {product.historia}
        </p>
        <p className="font-sans text-[10px] text-brand-gold/60 mt-4 tracking-wider uppercase">
          {product.formatos}
        </p>
      </div>
    </motion.div>
  );
}
