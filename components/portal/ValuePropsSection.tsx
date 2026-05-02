const ITEMS = [
  {
    num: "01",
    title: "Selección curada",
    body: "Cada propiedad pasa por una visita personal y un proceso de validación documental antes de ser publicada.",
  },
  {
    num: "02",
    title: "Asesoría editorial",
    body: "Acompañamiento de un asesor dedicado que conoce a fondo cada zona y cada inmueble del catálogo.",
  },
  {
    num: "03",
    title: "Cierre transparente",
    body: "Documentación legal, escrituración y financiamiento gestionados por nuestro equipo notarial de confianza.",
  },
];

export default function ValuePropsSection() {
  return (
    <section
      id="nosotros"
      className="max-w-[1320px] mx-auto px-8"
      style={{ marginTop: "120px" }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "80px",
          alignItems: "start",
        }}
        className="max-md:grid-cols-1 max-md:gap-12"
      >
        {/* LEFT */}
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-accent mb-3">
            ● Cómo trabajamos
          </p>
          <h2
            className="font-display font-medium tracking-tight text-brand-text"
            style={{ fontSize: "44px", lineHeight: 1.05 }}
          >
            Una manera
            <br />
            <em
              className="text-brand-primary"
              style={{ fontStyle: "italic", fontWeight: 400 }}
            >
              distinta
            </em>{" "}
            de comprar
            <br />
            inmuebles.
          </h2>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col gap-0">
          {ITEMS.map((item, i) => (
            <div
              key={item.num}
              className="grid gap-8 py-8"
              style={{
                gridTemplateColumns: "80px 1fr",
                borderTop: "0.5px solid #E8E4DC",
                ...(i === ITEMS.length - 1
                  ? { borderBottom: "0.5px solid #E8E4DC" }
                  : {}),
              }}
            >
              <p className="font-mono text-[12px] text-brand-accent tracking-[0.1em] pt-1">
                {item.num}
              </p>
              <div>
                <h3
                  className="font-display font-medium tracking-tight text-brand-text mb-2"
                  style={{ fontSize: "24px" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[14px] text-brand-muted"
                  style={{ lineHeight: 1.7, maxWidth: 520 }}
                >
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
