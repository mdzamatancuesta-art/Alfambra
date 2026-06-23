"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Inicio",    href: "/" },
  { label: "Nosotros",  href: "/nosotros" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Noticias",  href: "/noticias" },
  { label: "Catálogo",  href: "/catalogo" },
  { label: "Contacto",  href: "/contacto" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3 border-b border-brand-gold/10" : "py-5"
        } px-6 md:px-12 flex items-center justify-between`}
        style={{ background: scrolled ? "rgba(8,8,8,.85)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none" }}
      >
        <Link href="/" className="font-serif text-brand-gold tracking-[0.2em] text-base uppercase">
          Tabacalera Alfambra
        </Link>

        <ul className="hidden md:flex gap-10">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`font-sans text-[9px] tracking-[0.25em] uppercase transition-colors ${
                  pathname === l.href ? "text-brand-gold" : "text-brand-ivory/45 hover:text-brand-ivory/80"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          <span className={`block w-5 h-px bg-brand-gold transition-all ${open ? "rotate-45 translate-y-1.5" : ""}`} />
          <span className={`block w-5 h-px bg-brand-gold transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-px bg-brand-gold transition-all ${open ? "-rotate-45 -translate-y-1.5" : ""}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-10 md:hidden"
            style={{ background: "rgba(8,8,8,.97)", backdropFilter: "blur(20px)" }}
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {links.map((l, i) => (
              <motion.div
                key={l.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={l.href}
                  className={`font-serif text-2xl tracking-[0.2em] uppercase ${
                    pathname === l.href ? "text-brand-gold" : "text-brand-ivory/70"
                  }`}
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
