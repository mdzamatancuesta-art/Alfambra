"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [hiding, setHiding] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHiding(true);
      setTimeout(() => setVisible(false), 400);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <AnimatePresence>
      {!hiding && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-dark"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: `${200 + i * 80}px`,
                height: `${200 + i * 80}px`,
                left: `${20 + i * 25}%`,
                bottom: "10%",
                background: "radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)",
                filter: "blur(40px)",
                animation: `smokeRise ${3 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.8}s`,
                opacity: 0.15,
              }}
            />
          ))}

          <div className="relative z-10 flex flex-col items-center gap-4">
            <motion.h1
              className="font-serif text-brand-gold text-3xl md:text-5xl tracking-[0.3em] uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
            >
              Tabacalera Alfambra
            </motion.h1>

            <motion.div
              className="h-px bg-brand-gold origin-left"
              style={{ width: "6rem" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.6, delay: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
            />

            <motion.p
              className="font-sans text-brand-ivory/60 text-xs tracking-[0.5em] uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
            >
              EST. MCMXCII
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
