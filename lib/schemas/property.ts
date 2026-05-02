import { z } from "zod";

export const propertySchema = z.object({
  title: z.string().min(3, "El título debe tener al menos 3 caracteres"),
  description: z.string().optional(),
  type: z.enum(["casa", "departamento", "terreno", "local", "villa"]),
  operation: z.enum(["venta", "renta"]),
  price: z.coerce.number().positive("El precio debe ser mayor a 0"),
  currency: z.string().default("MXN"),
  location: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  bedrooms: z.coerce.number().int().min(0).optional().nullable(),
  bathrooms: z.coerce.number().min(0).optional().nullable(),
  area_m2: z.coerce.number().positive().optional().nullable(),
  parking: z.coerce.number().int().min(0).optional().nullable(),
  pets_allowed: z.boolean().default(false),
  published: z.boolean().default(false),
  featured: z.boolean().default(false),
});

export type PropertyFormValues = z.infer<typeof propertySchema>;
