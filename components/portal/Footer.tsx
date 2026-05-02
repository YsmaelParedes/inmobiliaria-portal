import Link from "next/link";

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: string[];
}) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/50 mb-[18px]">
        {title}
      </p>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-[13px] text-white/85 hover:text-white transition-colors duration-150"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-primary text-white mt-20">
      <div className="max-w-[1320px] mx-auto px-8 pt-[72px] pb-8">
        {/* Main grid */}
        <div
          className="mb-14 max-md:grid-cols-2 max-md:gap-8"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "48px",
          }}
        >
          {/* Col 1 — brand */}
          <div>
            <p
              className="font-display font-semibold text-white"
              style={{ fontSize: "26px" }}
            >
              Casa &amp; Tierra
            </p>
            <p
              className="text-[13px] text-white/60 mt-4"
              style={{ maxWidth: 360, lineHeight: 1.7 }}
            >
              Selección curada de propiedades residenciales y comerciales en la
              Ciudad de México y destinos seleccionados de la República.
            </p>
            {/* Social icons */}
            <div className="mt-6 flex gap-3">
              {["IG", "FB", "IN"].map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center justify-center rounded-full text-[10px] tracking-[0.05em] text-white cursor-pointer hover:bg-white/10 transition-colors"
                  style={{
                    width: "36px",
                    height: "36px",
                    border: "0.5px solid rgba(255,255,255,0.3)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Col 2 */}
          <FooterCol
            title="Catálogo"
            links={["Casas", "Departamentos", "Villas", "Terrenos", "Locales"]}
          />

          {/* Col 3 */}
          <FooterCol
            title="Compañía"
            links={["Nosotros", "Asesores", "Prensa", "Contacto"]}
          />

          {/* Col 4 */}
          <FooterCol
            title="Legal"
            links={["Aviso de privacidad", "Términos", "Cookies"]}
          />
        </div>

        {/* Bottom row */}
        <div
          className="flex justify-between items-center gap-4 flex-wrap pt-7"
          style={{ borderTop: "0.5px solid rgba(255,255,255,0.15)" }}
        >
          <p className="text-[11px] text-white/50 tracking-[0.04em]">
            © {year} Casa &amp; Tierra Inmobiliaria · Todos los derechos
            reservados
          </p>
          <Link
            href="/admin"
            className="font-mono text-[10px] text-white/40 uppercase tracking-[0.12em] hover:text-white/70 transition-colors"
          >
            Acceso administradores →
          </Link>
        </div>
      </div>
    </footer>
  );
}
