"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, FormEvent } from "react";

interface FieldProps {
  label: string;
  type?: string;
  name: string;
  multiline?: boolean;
}

function GoldField({ label, type = "text", name, multiline }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const [filled, setFilled] = useState(false);

  const floated = focused || filled;

  const commonProps = {
    name,
    onFocus: () => setFocused(true),
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFocused(false);
      setFilled(e.target.value.length > 0);
    },
    className:
      "w-full bg-transparent border-0 outline-none font-sans text-sm text-brand-ivory pt-5 pb-2 resize-none",
    style: { minHeight: multiline ? "100px" : undefined },
  };

  return (
    <div className="relative group">
      <motion.label
        animate={floated ? { y: -16, scale: 0.75, color: "#C8A96A" } : { y: 0, scale: 1, color: "rgba(248,246,242,0.4)" }}
        transition={{ duration: 0.25 }}
        className="absolute left-0 top-6 origin-left font-sans text-sm pointer-events-none"
        style={{ color: "rgba(248,246,242,0.4)" }}
      >
        {label}
      </motion.label>

      {multiline ? (
        <textarea {...commonProps} rows={4} />
      ) : (
        <input type={type} {...commonProps} />
      )}

      <div
        className="absolute bottom-0 left-0 right-0 h-px transition-all duration-300"
        style={{
          background: focused
            ? "linear-gradient(90deg, #C8A96A, rgba(200,169,106,0.6))"
            : "rgba(200,169,106,0.3)",
          boxShadow: focused ? "0 1px 6px rgba(200,169,106,0.4)" : "none",
        }}
      />
    </div>
  );
}

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
  }

  return (
    <section id="contacto" className="py-24 md:py-36 bg-brand-dark" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
          >
            <p className="font-sans text-[10px] tracking-[0.4em] text-brand-gold/50 uppercase mb-6">
              Contacto
            </p>
            <h2 className="font-serif text-brand-gold text-4xl md:text-5xl mb-10">
              Hablemos
            </h2>

            <div className="space-y-8">
              {[
                { label: "Dirección", value: "Calle Alfambra, 12\nValencia, España" },
                { label: "Teléfono", value: "+34 963 000 000" },
                { label: "Correo", value: "info@tabacalera-alfambra.com" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="font-sans text-[9px] tracking-[0.35em] text-brand-gold/50 uppercase mb-1">
                    {label}
                  </p>
                  <p className="font-serif text-brand-ivory/80 text-sm whitespace-pre-line leading-relaxed">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <form onSubmit={handleSubmit} className="space-y-10">
              <GoldField label="Nombre" name="name" />
              <GoldField label="Correo electrónico" type="email" name="email" />
              <GoldField label="Mensaje" name="message" multiline />

              <button
                type="submit"
                className="font-sans text-xs tracking-[0.3em] uppercase text-brand-gold border border-brand-gold/50 px-8 py-3 hover:bg-brand-gold hover:text-brand-dark transition-all duration-300"
              >
                Enviar
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
