export type PropertyType = "casa" | "departamento" | "terreno" | "local" | "villa";
export type OperationType = "venta" | "renta";

export interface Property {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  type: PropertyType;
  operation: OperationType;
  price: number;
  currency: string;
  location: string | null;
  city: string | null;
  state: string | null;
  bedrooms: number | null;
  bathrooms: number | null;
  area_m2: number | null;
  parking: number | null;
  pets_allowed: boolean;
  published: boolean;
  featured: boolean;
  fb_last_posted_at: string | null;
  images: string[];
  created_at: string;
  updated_at: string;
}

export type PropertyInsert = Omit<Property, "id" | "created_at" | "updated_at">;
export type PropertyUpdate = Partial<PropertyInsert>;
