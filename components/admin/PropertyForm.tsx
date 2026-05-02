"use client";

import { useRef } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import ImageUpload from "@/components/admin/ImageUpload";
import AddressAutocomplete from "@/components/admin/AddressAutocomplete";
import type { Property } from "@/types/database";

type ServerAction = (formData: FormData) => Promise<unknown>;

interface Props {
  property?: Property;
  action: ServerAction;
  submitLabel: string;
  mapsApiKey?: string;
}

const selectClass =
  "h-9 w-full rounded border border-brand-border bg-white px-3 py-1.5 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-primary/40 disabled:opacity-50";

export default function PropertyForm({ property, action, submitLabel, mapsApiKey }: Props) {
  const publishedRef   = useRef<HTMLInputElement>(null);
  const featuredRef    = useRef<HTMLInputElement>(null);
  const petsAllowedRef = useRef<HTMLInputElement>(null);

  return (
    <form action={action as (formData: FormData) => void} className="flex flex-col gap-6 max-w-2xl">

      {/* Título */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="title">Título *</Label>
        <Input id="title" name="title" defaultValue={property?.title} placeholder="Residencia Los Olivos" required />
      </div>

      {/* Descripción */}
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="description">Descripción</Label>
        <Textarea id="description" name="description" defaultValue={property?.description ?? ""} placeholder="3 recámaras, jardín privado..." rows={4} />
      </div>

      {/* Tipo y Operación */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="type">Tipo *</Label>
          <select id="type" name="type" defaultValue={property?.type ?? ""} required className={selectClass}>
            <option value="" disabled>Seleccionar tipo</option>
            <option value="casa">Casa</option>
            <option value="departamento">Departamento</option>
            <option value="terreno">Terreno</option>
            <option value="local">Local</option>
            <option value="villa">Villa</option>
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="operation">Operación *</Label>
          <select id="operation" name="operation" defaultValue={property?.operation ?? ""} required className={selectClass}>
            <option value="" disabled>Venta o Renta</option>
            <option value="venta">Venta</option>
            <option value="renta">Renta</option>
          </select>
        </div>
      </div>

      {/* Precio y Moneda */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="price">Precio *</Label>
          <Input id="price" name="price" type="number" min={0} step="0.01" defaultValue={property?.price} placeholder="3200000" required />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="currency">Moneda</Label>
          <select id="currency" name="currency" defaultValue={property?.currency ?? "MXN"} className={selectClass}>
            <option value="MXN">MXN — Peso mexicano</option>
            <option value="USD">USD — Dólar</option>
          </select>
        </div>
      </div>

      {/* Ubicación con Google Maps */}
      <div className="flex flex-col gap-1.5">
        <Label>Ubicación</Label>
        <AddressAutocomplete
          apiKey={mapsApiKey}
          defaultLocation={property?.location ?? ""}
          defaultCity={property?.city ?? ""}
          defaultState={property?.state ?? ""}
        />
      </div>

      {/* Atributos numéricos */}
      <div className="grid grid-cols-4 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bedrooms">Recámaras</Label>
          <Input id="bedrooms" name="bedrooms" type="number" min={0} defaultValue={property?.bedrooms ?? ""} placeholder="3" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="bathrooms">Baños</Label>
          <Input id="bathrooms" name="bathrooms" type="number" min={0} step="0.5" defaultValue={property?.bathrooms ?? ""} placeholder="2" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="area_m2">Superficie m²</Label>
          <Input id="area_m2" name="area_m2" type="number" min={0} defaultValue={property?.area_m2 ?? ""} placeholder="180" />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="parking">Estacionamientos</Label>
          <Input id="parking" name="parking" type="number" min={0} defaultValue={property?.parking ?? ""} placeholder="2" />
        </div>
      </div>

      {/* Imágenes */}
      <div className="flex flex-col gap-1.5">
        <Label>Imágenes de la propiedad</Label>
        <p className="text-xs text-brand-muted -mt-0.5">La primera imagen será la portada.</p>
        <ImageUpload existingImages={property?.images ?? []} propertyId={property?.id} />
      </div>

      {/* Toggles */}
      <div className="flex flex-wrap gap-8">
        <div className="flex items-center gap-3">
          <Switch
            id="published"
            defaultChecked={property?.published ?? false}
            onCheckedChange={(checked) => { if (publishedRef.current) publishedRef.current.value = String(checked); }}
          />
          <Label htmlFor="published">Publicado en portal</Label>
          <input ref={publishedRef} type="hidden" name="published" defaultValue={String(property?.published ?? false)} />
        </div>
        <div className="flex items-center gap-3">
          <Switch
            id="featured"
            defaultChecked={property?.featured ?? false}
            onCheckedChange={(checked) => { if (featuredRef.current) featuredRef.current.value = String(checked); }}
          />
          <Label htmlFor="featured">Destacada (FB automático)</Label>
          <input ref={featuredRef} type="hidden" name="featured" defaultValue={String(property?.featured ?? false)} />
        </div>
        <div className="flex items-center gap-3">
          <Switch
            id="pets_allowed"
            defaultChecked={property?.pets_allowed ?? false}
            onCheckedChange={(checked) => { if (petsAllowedRef.current) petsAllowedRef.current.value = String(checked); }}
          />
          <Label htmlFor="pets_allowed">Acepta mascotas</Label>
          <input ref={petsAllowedRef} type="hidden" name="pets_allowed" defaultValue={String(property?.pets_allowed ?? false)} />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <Button type="submit" className="bg-brand-primary text-white hover:bg-brand-primary/90">
          {submitLabel}
        </Button>
        <Button type="button" variant="outline" onClick={() => window.history.back()}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}
