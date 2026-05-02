"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  apiKey?: string;
  defaultLocation?: string;
  defaultCity?: string;
  defaultState?: string;
}

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    google: any;
  }
}

const inputClass =
  "h-9 w-full rounded border border-brand-border bg-white px-3 py-1.5 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-primary/40 placeholder:text-brand-muted/50 disabled:opacity-50";

export default function AddressAutocomplete({
  apiKey,
  defaultLocation = "",
  defaultCity = "",
  defaultState = "",
}: Props) {
  const searchRef = useRef<HTMLInputElement>(null);
  const acRef     = useRef<unknown>(null);
  const [location, setLocation] = useState(defaultLocation);
  const [city,     setCity]     = useState(defaultCity);
  const [state,    setState]    = useState(defaultState);
  const [status,   setStatus]   = useState<"idle" | "loading" | "ready" | "error">("idle");

  useEffect(() => {
    if (!apiKey) return;

    function attachAutocomplete() {
      if (!searchRef.current || acRef.current) return;

      const ac = new window.google.maps.places.Autocomplete(searchRef.current, {
        componentRestrictions: { country: "mx" },
        fields: ["address_components"],
        types: ["geocode", "establishment"],
      });

      acRef.current = ac;

      ac.addListener("place_changed", () => {
        const place = ac.getPlace();
        if (!place.address_components) return;

        let nbhd = "", cityVal = "", stateVal = "";
        for (const c of place.address_components) {
          const t = c.types as string[];
          if (t.includes("sublocality_level_1") || t.includes("neighborhood"))
            nbhd = c.long_name;
          if (t.includes("locality"))
            cityVal = c.long_name;
          if (t.includes("administrative_area_level_1"))
            stateVal = c.long_name;
        }
        if (nbhd)     setLocation(nbhd);
        if (cityVal)  setCity(cityVal);
        if (stateVal) setState(stateVal);
        setStatus("ready");
      });

      setStatus("ready");
    }

    function pollForMaps() {
      if (window.google?.maps?.places) {
        attachAutocomplete();
        return true;
      }
      return false;
    }

    // Already loaded
    if (pollForMaps()) return;

    setStatus("loading");

    // Inject script only once
    if (!document.querySelector('script[data-gmaps]')) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.dataset.gmaps = "1";
      document.head.appendChild(script);
    }

    // Poll until the Places library is truly ready (handles async load timing)
    const interval = setInterval(() => {
      if (pollForMaps()) {
        clearInterval(interval);
      }
    }, 100);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      if (!window.google?.maps?.places) {
        setStatus("error");
      }
    }, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [apiKey]);

  return (
    <div className="flex flex-col gap-4">

      {/* Buscador de Google Maps */}
      {apiKey ? (
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-brand-text flex items-center gap-1.5">
            <svg className="size-4 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            Buscar dirección en Google Maps
          </label>
          <input
            ref={searchRef}
            type="text"
            placeholder="Escribe la colonia, calle o zona para autocompletar…"
            className={inputClass}
          />
          <p className="text-[11px] text-brand-muted">
            {status === "ready"
              ? "✓ Google Maps listo — selecciona del dropdown y los campos se llenarán."
              : status === "loading"
              ? "Cargando Google Maps…"
              : status === "error"
              ? "⚠ No se pudo cargar Google Maps. Verifica que la API key esté habilitada para Places API."
              : "Selecciona del dropdown y los campos de abajo se llenarán automáticamente."}
          </p>
        </div>
      ) : (
        <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 px-3 py-2 rounded-lg">
          Agrega <code className="font-mono">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> en tu <code className="font-mono">.env.local</code> para activar el autocompletado de Google Maps.
        </p>
      )}

      {/* Campos manuales */}
      <div className="grid grid-cols-3 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="location" className="text-sm font-medium text-brand-text">
            Colonia / Zona
          </label>
          <input
            id="location"
            name="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Polanco"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="city" className="text-sm font-medium text-brand-text">
            Ciudad
          </label>
          <input
            id="city"
            name="city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="CDMX"
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="state" className="text-sm font-medium text-brand-text">
            Estado
          </label>
          <input
            id="state"
            name="state"
            value={state}
            onChange={(e) => setState(e.target.value)}
            placeholder="Ciudad de México"
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}
