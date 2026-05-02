import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/portal/Navbar";
import PropertyGallery from "@/components/portal/PropertyGallery";
import PropertyAccordion from "@/components/portal/PropertyAccordion";
import DetailSidebar from "@/components/portal/DetailSidebar";
import PropertyCard from "@/components/portal/PropertyCard";
import Footer from "@/components/portal/Footer";
import type { Property } from "@/types/database";

interface PageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const supabase = createClient();
  const { data } = await supabase
    .from("properties")
    .select("title, description")
    .eq("slug", params.slug)
    .single();
  if (!data) return {};
  return { title: data.title, description: data.description ?? undefined };
}

const TYPE_LABELS: Record<string, string> = {
  casa: "Casa",
  departamento: "Departamento",
  terreno: "Terreno",
  local: "Local",
  villa: "Villa",
};

// ── Inline icons ─────────────────────────────────────────────────────────────

function BedIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 17v-5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5" />
      <path d="M2 17h20" />
      <path d="M5 17v3" />
      <path d="M19 17v3" />
      <path d="M7 9V7a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10h18v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4z" />
      <path d="M5 10V6a2 2 0 0 1 2-2h2" />
      <path d="M9 4v3" />
    </svg>
  );
}

function AreaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="1" />
      <path d="M9 4v4M4 9h4M15 20v-4M20 15h-4" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17h14M5 17v-5l2-5h10l2 5v5" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
    </svg>
  );
}

function PinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
      <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0 1 15 0z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}

// ── Attr card ─────────────────────────────────────────────────────────────────

function Attr({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <div>
      <span
        className="w-9 h-9 rounded-full bg-brand-badge text-brand-primary inline-flex items-center justify-center mb-3"
      >
        {icon}
      </span>
      <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-muted">
        {label}
      </p>
      <p
        className="font-display font-medium tracking-tight text-brand-text mt-1"
        style={{ fontSize: "24px" }}
      >
        {value}
      </p>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function PropiedadPage({ params }: PageProps) {
  const supabase = createClient();

  const { data: p } = await supabase
    .from("properties")
    .select("*")
    .eq("slug", params.slug)
    .eq("published", true)
    .single();

  if (!p) notFound();

  // Similar properties
  const { data: similarProperties } = await supabase
    .from("properties")
    .select("*")
    .eq("published", true)
    .eq("type", p.type)
    .neq("id", p.id)
    .limit(3);

  const address = [p.location, p.city, p.state].filter(Boolean).join(", ");
  const mapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const mapSrc =
    mapsKey && address
      ? `https://www.google.com/maps/embed/v1/place?key=${mapsKey}&q=${encodeURIComponent(address)}&zoom=15`
      : null;

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <nav
        className="max-w-[1320px] mx-auto px-8 pt-24 pb-0 flex items-center gap-2.5 flex-wrap"
        style={{ fontSize: "11px", color: "#777777", textTransform: "uppercase", letterSpacing: "0.08em" }}
      >
        <Link href="/" className="hover:text-brand-primary transition-colors">
          Inicio
        </Link>
        <span>/</span>
        <Link
          href={`/?tipo=${p.type}`}
          className="hover:text-brand-primary transition-colors capitalize"
        >
          {TYPE_LABELS[p.type] ?? p.type}s en {p.operation}
        </Link>
        <span>/</span>
        <span
          className="text-brand-text truncate"
          style={{ maxWidth: "200px" }}
        >
          {p.title}
        </span>
      </nav>

      {/* Property header */}
      <header
        className="max-w-[1320px] mx-auto px-8 pt-5 pb-6 flex justify-between items-end gap-8 flex-wrap"
      >
        <div className="flex-1" style={{ minWidth: "280px" }}>
          {/* Badges */}
          <div className="flex gap-2 mb-3.5 flex-wrap">
            <span
              className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded font-medium"
              style={
                p.operation === "venta"
                  ? { background: "#C8A96E", color: "#1A1A1A" }
                  : { background: "#2C4A3E", color: "#fff" }
              }
            >
              {p.operation === "venta" ? "Venta" : "Renta"}
            </span>
            <span
              className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded font-medium"
              style={{ background: "#F0EDE5", color: "#777777" }}
            >
              {TYPE_LABELS[p.type] ?? p.type}
            </span>
            {p.featured && (
              <span
                className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded font-medium"
                style={{ background: "#E8F0E8", color: "#2C4A3E" }}
              >
                ✦ Selecta
              </span>
            )}
          </div>

          <h1
            className="font-display font-medium tracking-tight text-brand-text mb-3"
            style={{
              fontSize: "clamp(36px,4.5vw,56px)",
              lineHeight: 1.05,
            }}
          >
            {p.title}
          </h1>

          {address && (
            <p className="text-[14px] text-brand-muted flex items-center gap-2">
              <PinIcon size={15} />
              {address}
            </p>
          )}
        </div>

        {/* Action buttons */}
        <div className="flex gap-2.5 items-center flex-wrap">
          {[
            { icon: <HeartIcon />, label: "Guardar" },
            { icon: <ShareIcon />, label: "Compartir" },
            { icon: <MapIcon />, label: "Ver en mapa" },
          ].map(({ icon, label }) => (
            <button
              key={label}
              type="button"
              className="flex items-center gap-2 px-3.5 py-2.5 bg-white text-[12px] text-brand-text rounded hover:bg-brand-bg transition-colors"
              style={{ border: "0.5px solid #E8E4DC" }}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Gallery */}
      <section className="max-w-[1320px] mx-auto px-8">
        <PropertyGallery images={p.images ?? []} title={p.title} />
      </section>

      {/* Main 2-column content */}
      <section className="max-w-[1320px] mx-auto px-8 pt-16 pb-20">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 420px",
            gap: "80px",
            alignItems: "start",
          }}
          className="max-md:grid-cols-1 max-md:gap-12"
        >
          {/* LEFT: info */}
          <div>
            {/* Attributes */}
            <div
              className="mb-8 pb-8"
              style={{ borderBottom: "0.5px solid #E8E4DC" }}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-accent mb-4">
                ● El inmueble
              </p>
              <div
                className="grid gap-6"
                style={{ gridTemplateColumns: "repeat(4,1fr)" }}
              >
                <Attr
                  icon={<BedIcon />}
                  label="Recámaras"
                  value={p.bedrooms ?? "—"}
                />
                <Attr
                  icon={<BathIcon />}
                  label="Baños"
                  value={p.bathrooms ?? "—"}
                />
                <Attr
                  icon={<AreaIcon />}
                  label="Superficie"
                  value={p.area_m2 ? `${p.area_m2} m²` : "—"}
                />
                <Attr
                  icon={<CarIcon />}
                  label="Estacionamientos"
                  value={p.parking ?? "—"}
                />
              </div>
            </div>

            {/* Description */}
            <div className="mb-14">
              <h2
                className="font-display font-medium tracking-tight text-brand-text mb-5"
                style={{ fontSize: "28px" }}
              >
                Sobre la propiedad
              </h2>
              {p.description && (
                <p
                  className="text-[15px] text-brand-text mb-4"
                  style={{ lineHeight: 1.85, textWrap: "pretty" } as React.CSSProperties}
                >
                  {p.description}
                </p>
              )}
              <p
                className="text-[15px] text-brand-text"
                style={{ lineHeight: 1.85 }}
              >
                Distribución pensada para vivir con calma: zonas sociales y privadas
                claramente separadas, ventanales orientados al jardín y materiales
                nobles en cada acabado. Una propiedad lista para habitarse.
              </p>
            </div>

            {/* Map */}
            {address && (
              <div className="mb-14">
                <h2
                  className="font-display font-medium tracking-tight text-brand-text mb-5"
                  style={{ fontSize: "28px" }}
                >
                  Ubicación
                </h2>
                <p className="text-[14px] text-brand-muted mb-3 flex items-center gap-2">
                  <PinIcon size={15} />
                  {address}
                </p>
                {mapSrc ? (
                  <div
                    className="rounded overflow-hidden"
                    style={{
                      aspectRatio: "16/9",
                      border: "0.5px solid #E8E4DC",
                    }}
                  >
                    <iframe
                      src={mapSrc}
                      width="100%"
                      height="100%"
                      style={{ border: 0, display: "block" }}
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div
                    className="rounded overflow-hidden flex items-center justify-center"
                    style={{
                      aspectRatio: "16/9",
                      background: "#E8EFE9",
                      border: "0.5px solid #E8E4DC",
                    }}
                  >
                    <div className="text-center">
                      <svg
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#2C4A3E"
                        strokeWidth="1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="mx-auto mb-2 opacity-40"
                      >
                        <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
                        <line x1="9" y1="3" x2="9" y2="18" />
                        <line x1="15" y1="6" x2="15" y2="21" />
                      </svg>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted">
                        {address}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Accordion */}
            <PropertyAccordion />
          </div>

          {/* RIGHT: sidebar */}
          <aside style={{ position: "sticky", top: "100px" }}>
            <DetailSidebar property={p} />
          </aside>
        </div>
      </section>

      {/* Similar properties */}
      {similarProperties && similarProperties.length > 0 && (
        <section
          className="py-20 px-8"
          style={{ background: "#fff", borderTop: "0.5px solid #E8E4DC" }}
        >
          <div className="max-w-[1320px] mx-auto">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-accent mb-3">
              ● También podría interesarte
            </p>
            <h2
              className="font-display font-medium tracking-tight text-brand-text mb-8"
              style={{ fontSize: "36px" }}
            >
              Propiedades similares
            </h2>
            <div
              className="grid gap-8 max-md:grid-cols-1"
              style={{ gridTemplateColumns: "repeat(3,1fr)" }}
            >
              {similarProperties.slice(0, 3).map((sp: Property) => (
                <PropertyCard key={sp.id} property={sp} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </>
  );
}
