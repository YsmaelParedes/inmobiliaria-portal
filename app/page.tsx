import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import Navbar from "@/components/portal/Navbar";
import Hero from "@/components/portal/Hero";
import FeaturedStrip from "@/components/portal/FeaturedStrip";
import FilterBar from "@/components/portal/FilterBar";
import PropertyCard from "@/components/portal/PropertyCard";
import ValuePropsSection from "@/components/portal/ValuePropsSection";
import Footer from "@/components/portal/Footer";
import type { Property, PropertyType, OperationType } from "@/types/database";

interface PageProps {
  searchParams: {
    q?: string;
    tipo?: string;
    op?: string;
    estado?: string;
    rec?: string;
    ban?: string;
    estac?: string;
    mascotas?: string;
    precio_min?: string;
    precio_max?: string;
    area_min?: string;
    area_max?: string;
  };
}

export default async function HomePage({ searchParams }: PageProps) {
  const supabase = createClient();

  // Estados disponibles para el filtro
  const { data: stateRows } = await supabase
    .from("properties")
    .select("state")
    .eq("published", true)
    .not("state", "is", null);

  const states = Array.from(
    new Set((stateRows ?? []).map((r) => r.state as string).filter(Boolean))
  ).sort();

  // Featured properties for Hero + FeaturedStrip
  const { data: featuredProperties } = await supabase
    .from("properties")
    .select(
      "id, slug, title, type, operation, price, currency, location, city, images, featured, published"
    )
    .eq("published", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(4);

  const featuredHero = (featuredProperties?.[0] as Property) ?? null;

  // Query with all filters
  let query = supabase
    .from("properties")
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });

  if (searchParams.tipo)
    query = query.eq("type", searchParams.tipo as PropertyType);
  if (searchParams.op)
    query = query.eq("operation", searchParams.op as OperationType);
  if (searchParams.estado)
    query = query.eq("state", searchParams.estado);
  if (searchParams.precio_min)
    query = query.gte("price", Number(searchParams.precio_min));
  if (searchParams.precio_max)
    query = query.lte("price", Number(searchParams.precio_max));
  if (searchParams.rec)
    query = query.gte("bedrooms", Number(searchParams.rec));
  if (searchParams.ban && searchParams.ban !== "0")
    query = query.gte("bathrooms", Number(searchParams.ban));
  if (searchParams.estac && searchParams.estac !== "0")
    query = query.gte("parking", Number(searchParams.estac));
  if (searchParams.area_min)
    query = query.gte("area_m2", Number(searchParams.area_min));
  if (searchParams.area_max)
    query = query.lte("area_m2", Number(searchParams.area_max));
  if (searchParams.mascotas)
    query = query.eq("pets_allowed", true);

  const { data: properties } = await query;
  const total = properties?.length ?? 0;

  return (
    <>
      <Navbar />
      <Hero featuredHero={featuredHero} />
      <FeaturedStrip properties={(featuredProperties as Property[]) ?? []} />

      {/* Sticky filter bar */}
      <Suspense>
        <FilterBar states={states} total={total} />
      </Suspense>

      {/* Results grid */}
      <section className="max-w-[1320px] mx-auto px-4 md:px-8 py-6">
        {!properties?.length ? (
          <div
            className="text-center py-24 rounded bg-white"
            style={{ border: "1px dashed #E8E4DC" }}
          >
            <div
              className="w-16 h-16 rounded-full bg-brand-badge text-brand-primary inline-flex items-center justify-center mb-6"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
            <p
              className="font-display font-medium text-brand-text mb-2"
              style={{ fontSize: "28px" }}
            >
              Sin resultados
            </p>
            <p
              className="text-[14px] text-brand-muted mx-auto mb-7"
              style={{ maxWidth: "360px" }}
            >
              No encontramos propiedades con esos filtros. Prueba a relajar tu
              búsqueda o explora otras zonas de nuestro catálogo.
            </p>
            <a
              href="/"
              className="bg-brand-primary text-white text-xs uppercase tracking-widest px-6 py-3 rounded inline-block hover:bg-[#1f3530] transition-colors"
            >
              Ver todas las propiedades
            </a>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((p: Property) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
      </section>

      <ValuePropsSection />
      <Footer />
    </>
  );
}
