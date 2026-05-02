"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useCallback } from "react";

interface Props {
  states: string[];
  total: number;
}

const TYPE_TABS = [
  { id: "", label: "Todas" },
  { id: "casa", label: "Casas" },
  { id: "departamento", label: "Departamentos" },
  { id: "villa", label: "Villas" },
  { id: "terreno", label: "Terrenos" },
  { id: "local", label: "Locales" },
];

const OP_TABS = [
  { id: "", label: "Venta y renta" },
  { id: "venta", label: "En venta" },
  { id: "renta", label: "En renta" },
];

// ── Sub-components ──────────────────────────────────────────────────────────

function FilterSection({
  title,
  children,
  last = false,
}: {
  title: string;
  children: React.ReactNode;
  last?: boolean;
}) {
  return (
    <div
      className={last ? "pb-7" : "pb-7 mb-7"}
      style={last ? undefined : { borderBottom: "0.5px solid #E8E4DC" }}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-muted mb-3.5">
        {title}
      </p>
      {children}
    </div>
  );
}

function PriceInput({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder: string;
  onChange: (v: string) => void;
}) {
  return (
    <label
      className="block rounded cursor-text"
      style={{ border: "0.5px solid #E8E4DC", padding: "10px 14px" }}
    >
      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-muted block mb-0.5">
        {label}
      </span>
      <input
        type="number"
        min={0}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border-none outline-none bg-transparent text-[14px] text-brand-text"
      />
    </label>
  );
}

function Pills({
  options,
  active,
  onSelect,
}: {
  options: { v: string; l: string }[];
  active: string;
  onSelect: (v: string) => void;
}) {
  return (
    <div className="flex gap-1.5 flex-wrap">
      {options.map(({ v, l }) => (
        <button
          key={v}
          type="button"
          onClick={() => onSelect(v)}
          className="py-2 px-3.5 text-[12px] rounded transition-all duration-150"
          style={
            active === v
              ? { border: "0.5px solid #2C4A3E", background: "#2C4A3E", color: "#fff" }
              : { border: "0.5px solid #E8E4DC", background: "#fff", color: "#1A1A1A" }
          }
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function ToggleRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex justify-between items-center py-2.5 cursor-pointer">
      <span className="text-[14px] text-brand-text">{label}</span>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className="w-10 relative transition-colors duration-200 rounded-full shrink-0"
        style={{
          height: "22px",
          background: value ? "#2C4A3E" : "#D8D2C5",
        }}
      >
        <span
          className="absolute top-0.5 rounded-full bg-white transition-all duration-200"
          style={{
            width: "18px",
            height: "18px",
            left: value ? "22px" : "2px",
          }}
        />
      </button>
    </label>
  );
}

// ── Main component ───────────────────────────────────────────────────────────

export default function FilterBar({ states, total }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // URL params
  const tipo = params.get("tipo") ?? "";
  const op = params.get("op") ?? "";
  const estado = params.get("estado") ?? "";
  const rec = params.get("rec") ?? "";
  const ban = params.get("ban") ?? "";
  const estac = params.get("estac") ?? "";
  const mascotas = params.get("mascotas") ?? "";
  const precioMin = params.get("precio_min") ?? "";
  const precioMax = params.get("precio_max") ?? "";
  const areaMin = params.get("area_min") ?? "";
  const areaMax = params.get("area_max") ?? "";

  // Drawer-local state (applied on "Aplicar filtros")
  const [dEstado, setDEstado] = useState(estado);
  const [dPrecioMin, setDPrecioMin] = useState(precioMin);
  const [dPrecioMax, setDPrecioMax] = useState(precioMax);
  const [dRec, setDRec] = useState(rec);
  const [dBan, setDBan] = useState(ban);
  const [dEstac, setDEstac] = useState(estac);
  const [dAreaMin, setDAreaMin] = useState(areaMin);
  const [dAreaMax, setDAreaMax] = useState(areaMax);
  const [dMascotas, setDMascotas] = useState(mascotas);

  // Active filter count (for badge)
  const activeFiltersCount = [
    estado,
    precioMin,
    precioMax,
    rec,
    ban,
    estac,
    areaMin,
    areaMax,
    mascotas,
  ].filter(Boolean).length;

  function set(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.push(`/?${next.toString()}`);
  }

  const setMulti = useCallback(
    (pairs: Record<string, string>) => {
      const next = new URLSearchParams(params.toString());
      Object.entries(pairs).forEach(([k, v]) => {
        if (v) next.set(k, v);
        else next.delete(k);
      });
      router.push(`/?${next.toString()}`);
    },
    [params, router]
  );

  function clearAll() {
    router.push("/");
  }

  function openDrawer() {
    // Reset drawer state to current URL values
    setDEstado(estado);
    setDPrecioMin(precioMin);
    setDPrecioMax(precioMax);
    setDRec(rec);
    setDBan(ban);
    setDEstac(estac);
    setDAreaMin(areaMin);
    setDAreaMax(areaMax);
    setDMascotas(mascotas);
    setDrawerOpen(true);
  }

  function applyDrawerFilters() {
    setMulti({
      estado: dEstado,
      precio_min: dPrecioMin,
      precio_max: dPrecioMax,
      rec: dRec,
      ban: dBan,
      estac: dEstac,
      area_min: dAreaMin,
      area_max: dAreaMax,
      mascotas: dMascotas,
    });
    setDrawerOpen(false);
  }

  return (
    <>
      <div
        id="listing"
        className="sticky z-30 w-full"
        style={{
          top: "70px",
          backgroundColor: "rgba(250,250,247,0.95)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          borderTop: "0.5px solid #E8E4DC",
          borderBottom: "0.5px solid #E8E4DC",
          marginTop: "80px",
        }}
      >
        <div className="max-w-[1320px] mx-auto px-4 md:px-8 py-3.5 flex items-center justify-between gap-4 md:gap-6 flex-wrap">
          {/* LEFT: Type tabs */}
          <div className="flex gap-1 overflow-x-auto flex-nowrap [&::-webkit-scrollbar]:hidden pb-0.5">
            {TYPE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => set("tipo", tab.id)}
                className="py-2 px-3.5 text-[12px] tracking-[0.06em] rounded transition-all duration-150"
                style={
                  tipo === tab.id
                    ? {
                        color: "#2C4A3E",
                        fontWeight: 500,
                        borderBottom: "1.5px solid #2C4A3E",
                        paddingBottom: "6px",
                      }
                    : {
                        color: "#777777",
                        borderBottom: "1.5px solid transparent",
                        paddingBottom: "6px",
                      }
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* RIGHT: count + op toggle + filtros button */}
          <div className="flex gap-3 items-center">
            <span className="text-[12px] text-brand-muted">
              <strong className="text-brand-text font-medium">{total}</strong>{" "}
              resultados
            </span>

            {/* Op toggle */}
            <div
              className="flex rounded p-0.5"
              style={{ background: "#fff", border: "0.5px solid #E8E4DC" }}
            >
              {OP_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => set("op", t.id)}
                  className="text-[11px] px-3 py-1.5 transition-all duration-150"
                  style={
                    op === t.id
                      ? {
                          background: "#2C4A3E",
                          color: "#fff",
                          borderRadius: "2px",
                        }
                      : {
                          color: "#777777",
                          borderRadius: "2px",
                        }
                  }
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* Filtros button */}
            <button
              type="button"
              onClick={openDrawer}
              className="flex items-center gap-2 py-[7px] px-3.5 text-[12px] tracking-[0.06em] text-brand-primary rounded relative transition-colors duration-150 hover:bg-brand-badge"
              style={{ border: "0.5px solid #2C4A3E" }}
            >
              {/* Filter icon */}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="8" y1="12" x2="16" y2="12" />
                <line x1="11" y1="18" x2="13" y2="18" />
              </svg>
              Filtros
              {activeFiltersCount > 0 && (
                <span
                  className="font-mono text-[10px] font-semibold px-1.5 py-px rounded-full ml-1"
                  style={{ background: "#C8A96E", color: "#1A1A1A" }}
                >
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Drawer */}
      {drawerOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-[80]"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Panel */}
          <div
            className="fixed right-0 top-0 bottom-0 bg-white flex flex-col z-[90]"
            style={{ width: "min(560px,100vw)" }}
          >
            {/* Header */}
            <div
              className="px-8 py-6 flex items-center justify-between shrink-0"
              style={{ borderBottom: "0.5px solid #E8E4DC" }}
            >
              <h2 className="font-display text-[22px] font-medium text-brand-text">
                Filtros avanzados
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-2 text-brand-muted hover:text-brand-primary transition-colors"
                aria-label="Cerrar filtros"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-8 py-6">
              {/* Precio */}
              <FilterSection title="Rango de precio">
                <div className="grid grid-cols-2 gap-3">
                  <PriceInput
                    label="Mínimo"
                    value={dPrecioMin}
                    placeholder="$ 0"
                    onChange={setDPrecioMin}
                  />
                  <PriceInput
                    label="Máximo"
                    value={dPrecioMax}
                    placeholder="Sin límite"
                    onChange={setDPrecioMax}
                  />
                </div>
              </FilterSection>

              {/* Recámaras */}
              <FilterSection title="Recámaras">
                <Pills
                  options={[
                    { v: "", l: "Cualquiera" },
                    { v: "1", l: "1+" },
                    { v: "2", l: "2+" },
                    { v: "3", l: "3+" },
                    { v: "4", l: "4+" },
                    { v: "5", l: "5+" },
                  ]}
                  active={dRec}
                  onSelect={setDRec}
                />
              </FilterSection>

              {/* Baños */}
              <FilterSection title="Baños">
                <Pills
                  options={[
                    { v: "", l: "Cualquiera" },
                    { v: "1", l: "1+" },
                    { v: "2", l: "2+" },
                    { v: "3", l: "3+" },
                    { v: "4", l: "4+" },
                  ]}
                  active={dBan}
                  onSelect={setDBan}
                />
              </FilterSection>

              {/* Estacionamientos */}
              <FilterSection title="Estacionamientos">
                <Pills
                  options={[
                    { v: "", l: "Cualquiera" },
                    { v: "1", l: "1+" },
                    { v: "2", l: "2+" },
                    { v: "3", l: "3+" },
                  ]}
                  active={dEstac}
                  onSelect={setDEstac}
                />
              </FilterSection>

              {/* Estado */}
              <FilterSection title="Estado">
                <select
                  value={dEstado}
                  onChange={(e) => setDEstado(e.target.value)}
                  className="w-full bg-white text-[14px] text-brand-text rounded p-3 outline-none focus:ring-1 focus:ring-brand-primary"
                  style={{ border: "0.5px solid #E8E4DC" }}
                >
                  <option value="">Todos los estados</option>
                  {states.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </FilterSection>

              {/* Superficie */}
              <FilterSection title="Superficie (m²)">
                <div className="grid grid-cols-2 gap-3">
                  <PriceInput
                    label="Mínima"
                    value={dAreaMin}
                    placeholder="0 m²"
                    onChange={setDAreaMin}
                  />
                  <PriceInput
                    label="Máxima"
                    value={dAreaMax}
                    placeholder="Sin límite"
                    onChange={setDAreaMax}
                  />
                </div>
              </FilterSection>

              {/* Otras opciones */}
              <FilterSection title="Otras opciones" last>
                <ToggleRow
                  label="Acepta mascotas"
                  value={!!dMascotas}
                  onChange={(v) => setDMascotas(v ? "1" : "")}
                />
              </FilterSection>
            </div>

            {/* Footer */}
            <div
              className="px-8 py-5 flex justify-between gap-3 items-center shrink-0"
              style={{ borderTop: "0.5px solid #E8E4DC" }}
            >
              <button
                type="button"
                onClick={() => {
                  clearAll();
                  setDrawerOpen(false);
                }}
                className="text-[12px] text-brand-muted uppercase tracking-[0.08em] hover:text-brand-text transition-colors"
                style={{ borderBottom: "0.5px solid #777", paddingBottom: "2px" }}
              >
                Limpiar filtros
              </button>
              <button
                type="button"
                onClick={applyDrawerFilters}
                className="bg-brand-primary text-white px-8 py-3 text-[12px] uppercase tracking-[0.12em] rounded hover:bg-[#1f3530] transition-colors"
              >
                Aplicar filtros
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}
