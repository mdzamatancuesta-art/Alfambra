"use client";

import { useState, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const e = [0.22, 1, 0.36, 1];

function Field({ label, name, type = "text", multiline = false }: { label: string; name: string; type?: string; multiline?: boolean }) {
  const [focused, setFocused] = useState(false);
  const [filled, setFilled] = useState(false);
  const floated = focused || filled;
  const base = {
    name,
    onFocus: () => setFocused(true),
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFocused(false);
      setFilled(e.target.value.length > 0);
    },
    className: "w-full bg-transparent border-0 outline-none font-sans text-sm text-brand-ivory py-2 pt-6 resize-none",
    style: multiline ? { minHeight: "90px" } : undefined,
  };
  return (
    <div className="relative">
      <motion.label
        animate={floated ? { y: -18, scale: 0.72, color: "#C8A96A" } : { y: 0, scale: 1, color: "rgba(240,237,232,.28)" }}
        transition={{ duration: 0.2, ease: e }}
        className="absolute left-0 top-6 origin-left font-sans text-sm pointer-events-none"
      >{label}</motion.label>
      {multiline
        ? <textarea rows={4} {...base} />
        : <input type={type} {...base} />}
      <div
        className="absolute bottom-0 left-0 right-0 h-px transition-all duration-300"
        style={{
          background: focused ? "linear-gradient(90deg, #C8A96A 0%, rgba(200,169,106,.4) 100%)" : "rgba(200,169,106,.15)",
          boxShadow: focused ? "0 1px 6px rgba(200,169,106,.25)" : "none",
        }}
      />
    </div>
  );
}

export default function Contacto() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <main style={{ background: "#080808" }}>
      <section className="min-h-screen pt-36 pb-24 px-8 md:px-16" ref={ref}>
        <div className="max-w-6xl mx-auto">
          <motion.p
            className="font-sans text-brand-gold/40 uppercase mb-6"
            style={{ fontSize: ".55rem", letterSpacing: ".6em" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          >Contacto</motion.p>
          <motion.h1
            className="font-serif text-brand-ivory leading-[0.9] mb-20"
            style={{ fontSize: "clamp(3rem, 9vw, 10rem)" }}
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.1, ease: e }}
          >
            Habla<br /><em className="text-brand-gold">con Nosotros</em>
          </motion.h1>

          <div className="grid md:grid-cols-2 gap-16 md:gap-32 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: e }}
              className="relative pl-8"
              style={{ borderLeft: "1px solid rgba(200,169,106,.15)" }}
            >
              {[
                { label: "Dirección", value: "Calle Alfambra, 12\nValencia, España" },
                { label: "Teléfono",  value: "+34 963 000 000" },
                { label: "Correo",    value: "info@tabacalera-alfambra.com" },
              ].map(({ label, value }) => (
                <div key={label} className="mb-10">
                  <p className="font-sans text-brand-gold/35 uppercase mb-2" style={{ fontSize: ".5rem", letterSpacing: ".4em" }}>{label}</p>
                  <p className="font-serif text-brand-ivory/55 text-sm whitespace-pre-line leading-relaxed">{value}</p>
                </div>
              ))}
            </motion.div>

            <motion.form
              onSubmit={(ev: FormEvent) => ev.preventDefault()}
              className="space-y-10"
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.15, ease: e }}
            >
              <Field label="Nombre" name="name" />
              <Field label="Correo electrónico" name="email" type="email" />
              <Field label="Empresa (opcional)" name="company" />
              <Field label="Mensaje" name="message" multiline />
              <button
                type="submit"
                className="font-sans text-brand-dark bg-brand-gold uppercase px-10 py-3.5 hover:bg-brand-ivory transition-colors duration-300 cursor-pointer"
                style={{ fontSize: ".6rem", letterSpacing: ".4em" }}
              >
                Enviar Mensaje
              </button>
            </motion.form>
          </div>
        </div>
      </section>
    </main>
  );
}
