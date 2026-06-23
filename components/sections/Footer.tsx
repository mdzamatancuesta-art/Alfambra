import Link from "next/link";

const links = [
  { label: "Inicio",    href: "/#inicio" },
  { label: "Nosotros",  href: "/#nosotros" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Noticias",  href: "/#noticias" },
  { label: "Catálogo",  href: "/#catalogo" },
  { label: "Contacto",  href: "/#contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-brand-gold/15">
      <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16 mb-12">
          <div>
            <p className="font-serif text-brand-gold text-xl tracking-widest uppercase mb-3">
              Tabacalera<br />Alfambra
            </p>
            <div className="h-px w-10 bg-brand-gold/30 mb-4" />
            <p className="font-sans text-[11px] text-brand-ivory/30 leading-relaxed">
              Cigarros premium de tradición artesanal.<br />
              Valencia, España — desde 1992.
            </p>
          </div>

          <div>
            <p className="font-sans text-[9px] tracking-[0.4em] text-brand-gold/40 uppercase mb-5">Navegación</p>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-sans text-[11px] tracking-[0.2em] text-brand-ivory/40 hover:text-brand-gold transition-colors uppercase"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-[9px] tracking-[0.4em] text-brand-gold/40 uppercase mb-5">Contacto</p>
            <div className="space-y-3">
              <p className="font-sans text-[11px] text-brand-ivory/40 leading-relaxed">
                Calle Alfambra, 12<br />Valencia, España
              </p>
              <p className="font-sans text-[11px] text-brand-ivory/40">+34 963 000 000</p>
              <p className="font-sans text-[11px] text-brand-ivory/40">info@tabacalera-alfambra.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-gold/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[9px] tracking-[0.3em] text-brand-ivory/20 uppercase">
            © 2025 Tabacalera Alfambra. Todos los derechos reservados.
          </p>
          <p className="font-sans text-[9px] tracking-[0.2em] text-brand-ivory/20 uppercase">
            El abuso del alcohol y el tabaco perjudica gravemente la salud.
          </p>
        </div>
      </div>
    </footer>
  );
}
