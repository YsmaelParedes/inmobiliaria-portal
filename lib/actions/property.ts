"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { propertySchema } from "@/lib/schemas/property";
import { generateSlug } from "@/lib/slug";

async function requireAuth() {
  const supabase = createClient();
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) throw new Error("Unauthorized");
  return supabase;
}

export async function createProperty(formData: FormData) {
  const supabase = await requireAuth();

  const raw = Object.fromEntries(formData);
  const parsed = propertySchema.safeParse({
    ...raw,
    published: raw.published === "true",
    featured: raw.featured === "true",
    pets_allowed: raw.pets_allowed === "true",
    bedrooms: raw.bedrooms || null,
    bathrooms: raw.bathrooms || null,
    area_m2: raw.area_m2 || null,
    parking: raw.parking || null,
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  const slug = generateSlug(parsed.data.title);
  const images = formData.getAll("images").filter(Boolean) as string[];

  const { error } = await supabase.from("properties").insert({
    ...parsed.data,
    slug,
    images,
  });

  if (error) return { error: { _root: [error.message] } };

  revalidatePath("/admin/propiedades");
  redirect("/admin/propiedades");
}

export async function updateProperty(id: string, formData: FormData) {
  const supabase = await requireAuth();

  const raw = Object.fromEntries(formData);
  const parsed = propertySchema.safeParse({
    ...raw,
    published: raw.published === "true",
    featured: raw.featured === "true",
    pets_allowed: raw.pets_allowed === "true",
    bedrooms: raw.bedrooms || null,
    bathrooms: raw.bathrooms || null,
    area_m2: raw.area_m2 || null,
    parking: raw.parking || null,
  });

  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors };
  }

  // IDOR protection: verify the record exists before mutating
  const { data: existing } = await supabase
    .from("properties")
    .select("id")
    .eq("id", id)
    .single();
  if (!existing) return { error: { _root: ["Propiedad no encontrada"] } };

  const images = formData.getAll("images").filter(Boolean) as string[];

  const { error } = await supabase
    .from("properties")
    .update({ ...parsed.data, images })
    .eq("id", id);

  if (error) return { error: { _root: [error.message] } };

  revalidatePath("/admin/propiedades");
  redirect("/admin/propiedades");
}

export async function deleteProperty(id: string) {
  const supabase = await requireAuth();
  await supabase.from("properties").delete().eq("id", id);
  revalidatePath("/admin/propiedades");
}

export async function togglePublished(id: string, published: boolean) {
  const supabase = await requireAuth();
  await supabase.from("properties").update({ published }).eq("id", id);
  revalidatePath("/admin/propiedades");
}

export async function toggleFeatured(id: string, featured: boolean) {
  const supabase = await requireAuth();
  await supabase.from("properties").update({ featured }).eq("id", id);
  revalidatePath("/admin/propiedades");
}
