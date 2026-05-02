"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { Property } from "@/types/database";

const TYPE_LABELS: Record<string, string> = {
  casa: "Casa",
  departamento: "Departamento",
  terreno: "Terreno",
  local: "Local",
  villa: "Villa",
};

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

// ── Icons (14px, stroke 1.5) ─────────────────────────────────────────────────

function BedIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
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
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 10h18v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-4z" />
      <path d="M5 10V6a2 2 0 0 1 2-2h2" />
      <path d="M9 4v3" />
    </svg>
  );
}

function AreaIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="1" />
      <path d="M9 4v4M4 9h4M15 20v-4M20 15h-4" />
    </svg>
  );
}

function CarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17h14M5 17v-5l2-5h10l2 5v5" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
    </svg>
  );
}

function ChevRightIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function HeartIcon({ filled }: { filled: boolean }) {
  if (filled) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="#B84141" stroke="#B84141" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

// ── Main component ───────────────────────────────────────────────────────────

export default function PropertyCard({ property }: { property: Property }) {
  const router = useRouter();
  const [hover, setHover] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);
  const [fav, setFav] = useState(false);

  const {
    slug,
    title,
    type,
    operation,
    price,
    currency,
    location,
    city,
    state,
    bedrooms,
    bathrooms,
    area_m2,
    parking,
    images,
    featured,
  } = property;

  const hasStats = bedrooms != null || bathrooms != null || area_m2 != null || parking != null;
  const currentImage =
    images?.[imgIdx] ?? images?.[0] ?? "https://picsum.photos/seed/prop/800/600";

  function handleCardClick() {
    router.push(`/propiedad/${slug}`);
  }

  return (
    <article
      className="animate-fade-in"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setImgIdx(0); }}
    >
      {/* IMAGE SECTION */}
      <div
        className="relative overflow-hidden rounded mb-3.5"
        style={{ cursor: "pointer" }}
        onClick={handleCardClick}
      >
        <div style={{ aspectRatio: "4/3", position: "relative", overflow: "hidden" }}>
          {currentImage ? (
            <Image
              src={currentImage}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{
                objectFit: "cover",
                transform: hover ? "scale(1.04)" : "scale(1)",
                transition: "transform 0.6s ease",
              }}
            />
          ) : (
            <div className="absolute inset-0 placeholder-stripe" />
          )}
        </div>

        {/* Operation badge */}
        <div className="absolute top-3.5 left-3.5 flex gap-1.5" style={{ zIndex: 2 }}>
          <span
            className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded font-medium"
            style={
              operation === "venta"
                ? { background: "#C8A96E", color: "#1A1A1A" }
                : { background: "#2C4A3E", color: "#fff" }
            }
          >
            {operation === "venta" ? "Venta" : "Renta"}
          </span>
          {featured && (
            <span
              className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded font-medium"
              style={{ background: "rgba(255,255,255,0.92)", color: "#2C4A3E" }}
            >
              ✦ Selecta
            </span>
          )}
        </div>

        {/* Heart button */}
        <button
          type="button"
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-150 hover:bg-white"
          style={{
            background: "rgba(255,255,255,0.94)",
            zIndex: 2,
            color: fav ? "#B84141" : "#1A1A1A",
          }}
          onClick={(e) => {
            e.stopPropagation();
            setFav(!fav);
          }}
          aria-label={fav ? "Quitar de favoritos" : "Guardar en favoritos"}
        >
          <HeartIcon filled={fav} />
        </button>

        {/* Image dots (hover + multiple images) */}
        {images && images.length > 1 && hover && (
          <div
            className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1 px-2 py-1 rounded-full"
            style={{
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(4px)",
              zIndex: 2,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {images.slice(0, 5).map((_, i) => (
              <span
                key={i}
                className="block rounded-full cursor-pointer"
                style={{
                  width: "6px",
                  height: "6px",
                  background: i === imgIdx ? "#fff" : "rgba(255,255,255,0.5)",
                  transition: "background 0.2s",
                }}
                onMouseEnter={() => setImgIdx(i)}
              />
            ))}
          </div>
        )}
      </div>

      {/* INFO SECTION */}
      <div
        onClick={handleCardClick}
        style={{ cursor: "pointer" }}
        role="link"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter") handleCardClick(); }}
      >
        {/* Type + location */}
        <div className="flex justify-between items-baseline mb-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted">
            {TYPE_LABELS[type] ?? type} · {location ?? city ?? ""}
          </p>
        </div>

        {/* Title */}
        <h3
          className="font-display font-medium tracking-tight mb-1.5 text-brand-text line-clamp-2"
          style={{ fontSize: "22px", lineHeight: 1.15 }}
        >
          {title}
        </h3>

        {/* City/state */}
        <p className="text-[12px] text-brand-muted mb-3.5">
          {[city, state].filter(Boolean).join(", ")}
        </p>

        {/* Stats row */}
        {hasStats && (
          <div
            className="flex gap-[18px] text-[12px] text-brand-muted py-3 mb-3.5"
            style={{
              borderTop: "0.5px solid #E8E4DC",
              borderBottom: "0.5px solid #E8E4DC",
            }}
          >
            {bedrooms != null && (
              <span className="flex gap-1.5 items-center">
                <BedIcon />
                {bedrooms} rec.
              </span>
            )}
            {bathrooms != null && (
              <span className="flex gap-1.5 items-center">
                <BathIcon />
                {bathrooms} baños
              </span>
            )}
            {area_m2 != null && (
              <span className="flex gap-1.5 items-center">
                <AreaIcon />
                {area_m2} m²
              </span>
            )}
            {parking != null && (
              <span className="flex gap-1.5 items-center">
                <CarIcon />
                {parking}
              </span>
            )}
          </div>
        )}

        {/* Price row */}
        <div className="flex justify-between items-end">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-muted mb-0.5">
              Precio de {operation}
            </p>
            <p
              className="font-display font-semibold text-brand-primary tracking-tight"
              style={{ fontSize: "22px", lineHeight: 1 }}
            >
              {formatPrice(price, currency)}
              {operation === "renta" && (
                <span className="text-[12px] text-brand-muted font-normal ml-1">
                  /mes
                </span>
              )}
            </p>
          </div>

          <span
            className="inline-flex items-center gap-1.5 text-[11px] text-brand-primary uppercase tracking-[0.08em]"
            style={{ borderBottom: "0.5px solid #2C4A3E", paddingBottom: "2px" }}
          >
            Ver más <ChevRightIcon />
          </span>
        </div>
      </div>
    </article>
  );
}
