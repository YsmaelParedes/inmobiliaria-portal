"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface FeaturedHero {
  title: string;
  location: string | null;
  price: number;
  currency: string;
  images: string[];
}

interface Props {
  featuredHero?: FeaturedHero | null;
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M9 21v-3h6v3" />
    </svg>
  );
}

function TrendUpIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m22 7-8.5 8.5-5-5L2 17" />
      <path d="M16 7h6v6" />
    </svg>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <p className="font-display text-[32px] font-medium text-brand-text" style={{ lineHeight: 1 }}>
        {n}
      </p>
      <p className="text-[11px] text-brand-muted mt-1">{label}</p>
    </div>
  );
}

export default function Hero({ featuredHero }: Props) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState("todas");
  const [op, setOp] = useState("");

  const heroImage = featuredHero?.images?.[0] ?? "https://picsum.photos/seed/heroimage/1200/1500";

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (tipo && tipo !== "todas") params.set("tipo", tipo);
    if (op) params.set("op", op);
    const qs = params.toString();
    router.push(qs ? `/?${qs}` : "/");
    // Scroll to listing
    setTimeout(() => {
      const el = document.getElementById("listing");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  function formatPrice(price: number, currency: string) {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(price);
  }

  return (
    <section className="relative max-w-[1320px] mx-auto px-8 pt-10">
      {/* Two-column editorial grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: "56px",
          minHeight: "min(78vh,640px)",
          alignItems: "end",
          paddingBottom: "48px",
        }}
        className="max-md:grid-cols-1 max-md:gap-10"
      >
        {/* LEFT COLUMN */}
        <div style={{ paddingTop: "80px" }}>
          {/* Eyebrow */}
          <p
            className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-muted mb-7 flex items-center gap-3"
          >
            <span style={{ fontSize: "18px", letterSpacing: 0 }}>──</span>
            Portfolio 2026
          </p>

          {/* H1 */}
          <h1
            className="font-display font-medium tracking-tight mb-8"
            style={{
              fontSize: "clamp(48px,6vw,84px)",
              lineHeight: 0.98,
            }}
          >
            Propiedades
            <br />
            <em
              className="text-brand-primary"
              style={{ fontWeight: 400, fontStyle: "italic" }}
            >
              extraordinarias
            </em>
            <br />
            en lugares
            <br />
            irrepetibles.
          </h1>

          {/* Paragraph */}
          <p
            className="text-[15px] text-brand-muted mb-10"
            style={{ maxWidth: 460, lineHeight: 1.7 }}
          >
            Una selección curada de residencias, departamentos y villas en la
            Ciudad de México y los destinos más apreciados del país.
          </p>

          {/* Stats */}
          <div
            className="flex gap-12 pt-7"
            style={{ borderTop: "0.5px solid #E8E4DC" }}
          >
            <Stat n="142" label="Propiedades activas" />
            <Stat n="38" label="Vendidas en 2025" />
            <Stat n="8" label="Años de experiencia" />
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="relative flex flex-col">
          <div className="flex-1 relative" style={{ minHeight: 480 }}>
            {/* Hero image */}
            <div className="absolute inset-0 rounded overflow-hidden">
              <Image
                src={heroImage}
                alt={featuredHero?.title ?? "Propiedad destacada"}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            {/* Top-left badges */}
            <div
              className="absolute flex gap-1.5"
              style={{ top: 18, left: 18, zIndex: 2 }}
            >
              {featuredHero ? (
                <>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded font-medium"
                    style={{ background: "#C8A96E", color: "#1A1A1A" }}
                  >
                    Destacada
                  </span>
                </>
              ) : (
                <>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded font-medium"
                    style={{ background: "#C8A96E", color: "#1A1A1A" }}
                  >
                    Destacada
                  </span>
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded font-medium"
                    style={{ background: "#2C4A3E", color: "#fff" }}
                  >
                    Casa
                  </span>
                </>
              )}
            </div>

            {/* Bottom overlay */}
            {featuredHero && (
              <div
                className="absolute flex justify-between items-center gap-3"
                style={{
                  left: 24,
                  bottom: 24,
                  right: 24,
                  background: "rgba(255,255,255,0.96)",
                  backdropFilter: "blur(4px)",
                  WebkitBackdropFilter: "blur(4px)",
                  borderRadius: 4,
                  padding: "20px",
                  zIndex: 2,
                }}
              >
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-muted mb-1">
                    Ubicación
                  </p>
                  <p className="font-display text-[18px] font-medium text-brand-text leading-tight">
                    {featuredHero.title}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-display text-[18px] font-semibold text-brand-primary">
                    {formatPrice(featuredHero.price, featuredHero.currency)}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SEARCH FORM */}
      <div className="relative" style={{ zIndex: 5 }}>
        <form
          onSubmit={handleSearch}
          className="bg-white rounded"
          style={{
            border: "0.5px solid #E8E4DC",
            padding: "8px",
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr auto",
            boxShadow: "0 12px 36px -12px rgba(44,74,62,0.12)",
          }}
        >
          {/* Field 1: Search query */}
          <label
            className="flex items-center gap-3.5 py-3.5 px-5 cursor-text"
            htmlFor="hero-q"
          >
            <span className="text-brand-muted shrink-0">
              <SearchIcon />
            </span>
            <span className="flex flex-col flex-1 min-w-0">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-muted mb-0.5">
                Ubicación o palabra clave
              </span>
              <input
                id="hero-q"
                type="text"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Polanco, Coyoacán, Valle de Bravo..."
                className="w-full border-none outline-none bg-transparent text-[14px] text-brand-text placeholder:text-brand-muted/60"
              />
            </span>
          </label>

          {/* Field 2: Tipo */}
          <label
            className="flex items-center gap-3.5 py-3.5 px-5 cursor-pointer"
            style={{ borderLeft: "0.5px solid #E8E4DC" }}
            htmlFor="hero-tipo"
          >
            <span className="text-brand-muted shrink-0">
              <BuildingIcon />
            </span>
            <span className="flex flex-col flex-1">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-muted mb-0.5">
                Tipo de propiedad
              </span>
              <select
                id="hero-tipo"
                value={tipo}
                onChange={(e) => setTipo(e.target.value)}
                className="w-full border-none outline-none bg-transparent text-[14px] text-brand-text"
              >
                <option value="todas">Todas</option>
                <option value="casa">Casa</option>
                <option value="departamento">Departamento</option>
                <option value="villa">Villa</option>
                <option value="terreno">Terreno</option>
                <option value="local">Local</option>
              </select>
            </span>
          </label>

          {/* Field 3: Operación */}
          <label
            className="flex items-center gap-3.5 py-3.5 px-5 cursor-pointer"
            style={{ borderLeft: "0.5px solid #E8E4DC" }}
            htmlFor="hero-op"
          >
            <span className="text-brand-muted shrink-0">
              <TrendUpIcon />
            </span>
            <span className="flex flex-col flex-1">
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-muted mb-0.5">
                Operación
              </span>
              <select
                id="hero-op"
                value={op}
                onChange={(e) => setOp(e.target.value)}
                className="w-full border-none outline-none bg-transparent text-[14px] text-brand-text"
              >
                <option value="">Venta y renta</option>
                <option value="venta">Venta</option>
                <option value="renta">Renta</option>
              </select>
            </span>
          </label>

          {/* Search button */}
          <button
            type="submit"
            className="bg-brand-primary text-white px-8 rounded text-[12px] uppercase tracking-[0.12em] flex items-center gap-2.5 hover:bg-[#1f3530] transition-colors whitespace-nowrap"
            style={{ margin: "0" }}
          >
            <SearchIcon />
            Buscar
          </button>
        </form>
      </div>
    </section>
  );
}
