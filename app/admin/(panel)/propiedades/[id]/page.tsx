import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import PropertyForm from "@/components/admin/PropertyForm";
import { updateProperty } from "@/lib/actions/property";
import type { Property } from "@/types/database";

export default async function EditarPropiedadPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = createClient();
  const { data: property } = await supabase
    .from("properties")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!property) notFound();

  const action = updateProperty.bind(null, params.id);

  return (
    <div>
      {/* Sticky page header */}
      <header
        className="flex items-end justify-between gap-4 px-4 md:px-10 py-5 md:py-7 bg-white sticky top-0 z-20 flex-wrap"
        style={{ borderBottom: "0.5px solid #E8E4DC" }}
      >
        <div>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-muted mb-1.5">
            ● Modificar entrada existente
          </p>
          <h1
            className="font-display font-medium text-brand-text leading-tight"
            style={{ fontSize: 28, letterSpacing: "-0.01em", maxWidth: 600 }}
          >
            {property.title}
          </h1>
        </div>

        <Link
          href="/admin/propiedades"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] uppercase px-5 py-3 rounded-[3px] transition-colors hover:bg-brand-bg shrink-0"
          style={{ border: "0.5px solid #E8E4DC", color: "#2C4A3E" }}
        >
          ← Volver al listado
        </Link>
      </header>

      <div className="px-4 md:px-10 py-6 md:py-8">
        <PropertyForm
          property={property as Property}
          action={action}
          submitLabel="Guardar cambios"
          mapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}
        />
      </div>
    </div>
  );
}
