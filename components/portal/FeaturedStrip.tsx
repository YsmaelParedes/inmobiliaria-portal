import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/types/database";

interface Props {
  properties: Property[];
}

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function Pill({
  label,
  variant,
}: {
  label: string;
  variant: "accent" | "primary";
}) {
  return (
    <span
      className="font-mono text-[10px] uppercase tracking-[0.1em] px-2.5 py-1 rounded font-medium"
      style={
        variant === "accent"
          ? { background: "#C8A96E", color: "#1A1A1A" }
          : { background: "#2C4A3E", color: "#fff" }
      }
    >
      {label}
    </span>
  );
}

export default function FeaturedStrip({ properties }: Props) {
  const items = properties.slice(0, 4);

  if (!items.length) return null;

  return (
    <section className="max-w-[1320px] mx-auto mt-6 px-8">
      {/* Header */}
      <div className="flex items-baseline justify-between mb-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-accent mb-2">
            ● Destacadas de la semana
          </p>
          <h2
            className="font-display text-[32px] font-medium tracking-tight text-brand-text"
            style={{ lineHeight: 1.1 }}
          >
            Propiedades selectas
          </h2>
        </div>
        <Link
          href="/"
          className="text-[12px] text-brand-primary uppercase tracking-[0.08em] hover:opacity-80 transition-opacity"
          style={{ borderBottom: "0.5px solid #2C4A3E", paddingBottom: "2px" }}
        >
          Ver todo el catálogo →
        </Link>
      </div>

      {/* Grid */}
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: "repeat(4,1fr)" }}
      >
        {items.map((property) => (
          <Link
            key={property.id}
            href={`/propiedad/${property.slug}`}
            className="block bg-white rounded overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-[2px]"
            style={{ border: "0.5px solid #E8E4DC" }}
          >
            {/* Image */}
            <div
              style={{ aspectRatio: "4/5", position: "relative" }}
              className="overflow-hidden"
            >
              {property.images?.[0] ? (
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  style={{ objectFit: "cover" }}
                />
              ) : (
                <div className="absolute inset-0 placeholder-stripe" />
              )}
              {/* Operation badge */}
              <div className="absolute top-3 left-3">
                <Pill
                  label={property.operation === "venta" ? "Venta" : "Renta"}
                  variant={property.operation === "venta" ? "accent" : "primary"}
                />
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-brand-muted mb-1">
                {property.location ?? property.city ?? ""}
              </p>
              <p
                className="font-display text-[16px] font-medium text-brand-text"
                style={{ lineHeight: 1.2 }}
              >
                {property.title}
              </p>
              <p
                className="font-display text-[16px] text-brand-primary font-semibold mt-2"
              >
                {formatPrice(property.price, property.currency)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
