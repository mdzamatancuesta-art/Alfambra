import Link from "next/link";

const links = [
  { label: "Inicio",    href: "/" },
  { label: "Nosotros",  href: "/nosotros" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Noticias",  href: "/noticias" },
  { label: "Catálogo",  href: "/catalogo" },
  { label: "Contacto",  href: "/contacto" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#080808", borderTop: "1px solid rgba(200,169,106,.08)" }}>
      <div className="max-w-6xl mx-auto px-8 md:px-16 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-14">
          <div>
            <p className="font-serif text-brand-gold tracking-[.15em] uppercase text-lg mb-3">Tabacalera<br />Alfambra</p>
            <div className="h-px w-10 bg-brand-gold/20 mb-4" />
            <p className="font-sans text-brand-ivory/20 leading-relaxed" style={{ fontSize: ".6rem" }}>Cigarros premium · Valencia, España · Desde 1992.</p>
          </div>
          <div>
            <p className="font-sans text-brand-gold/30 uppercase mb-5" style={{ fontSize: ".5rem", letterSpacing: ".4em" }}>Navegación</p>
            <ul className="flex flex-col gap-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="font-sans text-brand-ivory/25 uppercase hover:text-brand-gold/70 transition-colors" style={{ fontSize: ".55rem", letterSpacing: ".2em" }}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-sans text-brand-gold/30 uppercase mb-5" style={{ fontSize: ".5rem", letterSpacing: ".4em" }}>Contacto</p>
            <div className="flex flex-col gap-3">
              {["Calle Alfambra, 12 · Valencia", "+34 963 000 000", "info@tabacalera-alfambra.com"].map((t) => (
                <p key={t} className="font-sans text-brand-ivory/20" style={{ fontSize: ".6rem" }}>{t}</p>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(200,169,106,.07)", paddingTop: "28px" }} className="flex flex-wrap justify-between gap-3">
          <p className="font-sans text-brand-ivory/12 uppercase" style={{ fontSize: ".48rem", letterSpacing: ".3em" }}>© 2025 Tabacalera Alfambra. Todos los derechos reservados.</p>
          <p className="font-sans text-brand-ivory/12 uppercase" style={{ fontSize: ".48rem", letterSpacing: ".2em" }}>El tabaco perjudica gravemente la salud.</p>
        </div>
      </div>
    </footer>
  );
}
