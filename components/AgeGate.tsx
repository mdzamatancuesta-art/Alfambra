"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AgeGate() {
  const [visible, setVisible] = useState(false);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    if (!sessionStorage.getItem("alfambra_age")) {
      setVisible(true);
    }
  }, []);

  function confirm() {
    sessionStorage.setItem("alfambra_age", "1");
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[9997] flex items-center justify-center bg-brand-dark"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute rounded-full pointer-events-none"
              style={{
                width: `${180 + i * 90}px`,
                height: `${180 + i * 90}px`,
                left: `${15 + i * 28}%`,
                bottom: "8%",
                background:
                  "radial-gradient(circle, rgba(255,255,255,.1) 0%, transparent 70%)",
                filter: "blur(45px)",
                animation: `smokeRise ${3.2 + i * 0.6}s ease-in-out infinite`,
                animationDelay: `${i * 0.9}s`,
              }}
            />
          ))}

          <div className="relative z-10 text-center px-8 max-w-lg">
            <motion.p
              className="font-sans text-[8px] tracking-[0.7em] text-brand-gold/50 uppercase mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Tabacalera Alfambra
            </motion.p>

            {denied ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="font-serif text-brand-ivory text-3xl mb-6">Lo sentimos</h2>
                <div className="h-px w-12 bg-brand-gold/40 mx-auto mb-6" />
                <p className="font-sans text-sm text-brand-ivory/40 leading-relaxed">
                  Para acceder al contenido de este sitio<br />debe ser mayor de 21 años.
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <h2
                  className="font-serif text-brand-ivory leading-tight mb-4"
                  style={{ fontSize: "clamp(1.8rem, 5vw, 3.2rem)" }}
                >
                  ¿Es usted mayor<br />
                  <em className="text-brand-gold">de 21 años?</em>
                </h2>
                <div className="h-px w-12 bg-brand-gold/40 mx-auto mb-6" />
                <p className="font-sans text-xs text-brand-ivory/30 leading-relaxed mb-12">
                  El acceso a este sitio está restringido a personas adultas.<br />
                  Por favor confirme su edad para continuar.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                  <button
                    onClick={confirm}
                    className="font-sans text-[9px] tracking-[0.4em] uppercase text-brand-dark bg-brand-gold px-10 py-3.5 hover:bg-brand-ivory transition-colors duration-300 cursor-pointer"
                  >
                    Sí, tengo 21 años o más
                  </button>
                  <button
                    onClick={() => setDenied(true)}
                    className="font-sans text-[9px] tracking-[0.35em] uppercase text-brand-ivory/35 border-b border-brand-ivory/15 pb-0.5 hover:text-brand-ivory/60 transition-colors cursor-pointer"
                  >
                    No
                  </button>
                </div>
                <p className="font-sans text-[8px] text-brand-ivory/12 mt-12 leading-relaxed">
                  Al acceder confirma que es mayor de edad según la legislación de su país.<br />
                  El tabaco perjudica gravemente la salud.
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
