import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PropertyListClient from "@/components/admin/PropertyListClient";
import type { Property } from "@/types/database";

export default async function PropiedadesPage() {
  const supabase = createClient();
  const { data: properties } = await supabase
    .from("properties")
    .select("*")
    .order("created_at", { ascending: false });

  const total = properties?.length ?? 0;
  const published = properties?.filter((p) => p.published).length ?? 0;

  return (
    <div>
      {/* Sticky page header */}
      <header
        className="flex items-end justify-between gap-4 px-4 md:px-10 py-5 md:py-7 bg-white sticky top-0 z-20 flex-wrap"
        style={{ borderBottom: "0.5px solid #E8E4DC" }}
      >
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-muted mb-1.5">
            ● {total} en catálogo · {published} publicadas
          </p>
          <h1
            className="font-display font-medium text-brand-text"
            style={{ fontSize: 28, letterSpacing: "-0.01em" }}
          >
            Propiedades
          </h1>
        </div>

        <Link
          href="/admin/propiedades/nueva"
          className="inline-flex items-center gap-2 text-white font-mono text-xs tracking-[0.12em] uppercase px-5 py-3 rounded-[3px] transition-opacity hover:opacity-90 shrink-0"
          style={{ background: "#2C4A3E" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Nueva propiedad
        </Link>
      </header>

      <div className="px-4 md:px-10 py-6 md:py-8">
        <PropertyListClient properties={(properties as Property[]) ?? []} />
      </div>
    </div>
  );
}
