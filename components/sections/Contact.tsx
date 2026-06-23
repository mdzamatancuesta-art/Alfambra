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
      "w-full bg-transparent border-0 outline-none font-sans text-sm text-brand-ivory pt-6 pb-2 resize-none",
    style: { minHeight: multiline ? "100px" : undefined },
  };

  return (
    <div className="relative group pt-2">
      <motion.label
        animate={
          floated
            ? { y: -18, scale: 0.72, color: "#C8A96A" }
            : { y: 0, scale: 1, color: "rgba(248,246,242,0.35)" }
        }
        transition={{ duration: 0.22, ease: [0.43, 0.13, 0.23, 0.96] }}
        className="absolute left-0 top-6 origin-left font-sans text-sm pointer-events-none"
        style={{ color: "rgba(248,246,242,0.35)" }}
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
            ? "linear-gradient(90deg, #C8A96A 0%, rgba(200,169,106,0.5) 100%)"
            : "rgba(200,169,106,0.2)",
          boxShadow: focused ? "0 1px 8px rgba(200,169,106,0.35)" : "none",
        }}
      />
    </div>
  );
}

const ease = [0.43, 0.13, 0.23, 0.96];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
  }

  return (
    <section id="contacto" className="py-24 md:py-40 bg-brand-dark" ref={ref}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease }}
          >
            <p className="font-sans text-[9px] tracking-[0.5em] text-brand-gold/40 uppercase mb-6">
              Contacto
            </p>
            <h2 className="font-serif text-brand-gold text-4xl md:text-5xl mb-12 leading-tight">
              Hablemos
            </h2>

            <div className="relative pl-8 space-y-10">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-brand-gold/40 to-transparent" />

              {[
                { label: "Dirección", value: "Calle Alfambra, 12\nValencia, España" },
                { label: "Teléfono",  value: "+34 963 000 000" },
                { label: "Correo",    value: "info@tabacalera-alfambra.com" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="font-sans text-[8px] tracking-[0.4em] text-brand-gold/40 uppercase mb-2">
                    {label}
                  </p>
                  <p className="font-serif text-brand-ivory/70 text-sm whitespace-pre-line leading-relaxed">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease }}
          >
            <form onSubmit={handleSubmit} className="space-y-10">
              <GoldField label="Nombre" name="name" />
              <GoldField label="Correo electrónico" type="email" name="email" />
              <GoldField label="Empresa (opcional)" name="company" />
              <GoldField label="Mensaje" name="message" multiline />

              <button
                type="submit"
                className="font-sans text-[10px] tracking-[0.4em] uppercase text-brand-dark bg-brand-gold px-10 py-3.5 hover:bg-brand-ivory transition-colors duration-300"
              >
                Enviar Mensaje
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
