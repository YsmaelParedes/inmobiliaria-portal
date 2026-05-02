"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import PublishedToggle from "@/components/admin/PublishedToggle";
import FeaturedToggle from "@/components/admin/FeaturedToggle";
import DeleteButton from "@/components/admin/DeleteButton";
import type { Property } from "@/types/database";

const TYPE_LABELS: Record<string, string> = {
  casa: "Casa",
  departamento: "Depto.",
  terreno: "Terreno",
  local: "Local",
  villa: "Villa",
};

function formatPrice(price: number, currency = "MXN") {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

const selectStyle: React.CSSProperties = {
  fontSize: 13,
  padding: "11px 12px",
  border: "0.5px solid #E8E4DC",
  borderRadius: 3,
  background: "white",
  outline: "none",
};

export default function PropertyListClient({ properties }: { properties: Property[] }) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [view, setView] = useState<"table" | "grid">("table");

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (
        search &&
        !`${p.title} ${p.location} ${p.city}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
        return false;
      if (filterType && p.type !== filterType) return false;
      if (filterStatus === "published" && !p.published) return false;
      if (filterStatus === "draft" && p.published) return false;
      if (filterStatus === "featured" && !p.featured) return false;
      return true;
    });
  }, [properties, search, filterType, filterStatus]);

  return (
    <div>
      {/* Toolbar */}
      <div
        className="bg-white rounded-[4px] flex gap-3 items-center flex-wrap p-4 mb-4"
        style={{ border: "0.5px solid #E8E4DC" }}
      >
        {/* Search */}
        <label
          className="flex-1 flex items-center gap-2.5 px-3.5 rounded-[3px]"
          style={{ minWidth: 200, border: "0.5px solid #E8E4DC" }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9E9484" strokeWidth="1.5">
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por título, zona, ciudad..."
            className="flex-1 py-[11px] text-[13px] bg-transparent outline-none"
          />
        </label>

        {/* Type filter */}
        <select value={filterType} onChange={(e) => setFilterType(e.target.value)} style={selectStyle}>
          <option value="">Todos los tipos</option>
          {Object.entries(TYPE_LABELS).map(([v, l]) => (
            <option key={v} value={v}>{l}</option>
          ))}
        </select>

        {/* Status filter */}
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={selectStyle}>
          <option value="">Todos los estados</option>
          <option value="published">Publicadas</option>
          <option value="draft">Borradores</option>
          <option value="featured">Destacadas</option>
        </select>

        {/* View toggle */}
        <div className="flex bg-white rounded-[3px] p-0.5" style={{ border: "0.5px solid #E8E4DC" }}>
          <button
            onClick={() => setView("table")}
            className="px-3 py-[7px] text-[11px] rounded-[2px] transition-colors"
            style={{
              background: view === "table" ? "#2C4A3E" : "transparent",
              color: view === "table" ? "white" : "#9E9484",
            }}
          >
            Tabla
          </button>
          <button
            onClick={() => setView("grid")}
            className="px-3 py-[7px] text-[11px] rounded-[2px] transition-colors"
            style={{
              background: view === "grid" ? "#2C4A3E" : "transparent",
              color: view === "grid" ? "white" : "#9E9484",
            }}
          >
            Tarjetas
          </button>
        </div>
      </div>

      {/* Table view */}
      {view === "table" && (
        <div
          className="bg-white rounded-[4px] overflow-hidden"
          style={{ border: "0.5px solid #E8E4DC" }}
        >
          <div className="overflow-x-auto">
            <table className="w-full" style={{ borderCollapse: "collapse", minWidth: 1100 }}>
              <thead>
                <tr style={{ background: "#F7F4ED", textAlign: "left" }}>
                  {["Propiedad", "Tipo", "Operación", "Precio", "Publicada", "Destacada", "Facebook", "Acciones"].map(
                    (h, i) => (
                      <th
                        key={h}
                        className="font-mono"
                        style={{
                          padding: "14px 16px",
                          fontSize: 10,
                          letterSpacing: "0.18em",
                          textTransform: "uppercase",
                          color: "#9E9484",
                          fontWeight: 500,
                          textAlign: i === 7 ? "right" : "left",
                        }}
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => {
                  const thumb = p.images?.[0] ?? null;
                  return (
                    <tr key={p.id} style={{ borderTop: "0.5px solid #E8E4DC" }}>
                      {/* Property */}
                      <td style={{ padding: "14px 16px" }}>
                        <Link
                          href={`/admin/propiedades/${p.id}`}
                          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                        >
                          <div
                            className="relative shrink-0 rounded-[3px] overflow-hidden"
                            style={{ width: 56, height: 42 }}
                          >
                            {thumb ? (
                              <Image src={thumb} alt={p.title} fill sizes="56px" className="object-cover" />
                            ) : (
                              <div className="absolute inset-0 placeholder-stripe" />
                            )}
                          </div>
                          <div>
                            <p className="text-[13px] font-medium text-brand-text">{p.title}</p>
                            <p className="font-mono text-[10px] text-brand-muted" style={{ letterSpacing: "0.06em" }}>
                              {p.location}, {p.city}
                            </p>
                          </div>
                        </Link>
                      </td>

                      {/* Type */}
                      <td className="text-[12px] text-brand-text" style={{ padding: "14px 16px" }}>
                        {TYPE_LABELS[p.type] ?? p.type}
                      </td>

                      {/* Operation */}
                      <td style={{ padding: "14px 16px" }}>
                        <span
                          className="font-mono text-[10px] px-2 py-1 rounded-[3px] uppercase tracking-widest"
                          style={
                            p.operation === "venta"
                              ? { background: "rgba(200,169,110,0.15)", color: "#B08D3A" }
                              : { background: "rgba(44,74,62,0.1)", color: "#2C4A3E" }
                          }
                        >
                          {p.operation}
                        </span>
                      </td>

                      {/* Price */}
                      <td
                        className="font-medium text-[13px] text-brand-text"
                        style={{ padding: "14px 16px", fontVariantNumeric: "tabular-nums" }}
                      >
                        {formatPrice(p.price, p.currency)}
                      </td>

                      {/* Published */}
                      <td style={{ padding: "14px 16px" }}>
                        <PublishedToggle id={p.id} published={p.published} />
                      </td>

                      {/* Featured */}
                      <td style={{ padding: "14px 16px" }}>
                        <FeaturedToggle id={p.id} featured={p.featured} />
                      </td>

                      {/* Facebook */}
                      <td style={{ padding: "14px 16px" }}>
                        {p.fb_last_posted_at ? (
                          <span
                            className="inline-flex items-center gap-1.5 text-[11px]"
                            style={{ color: "#2C4A3E" }}
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            Publicado
                          </span>
                        ) : (
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-border" />
                        )}
                      </td>

                      {/* Actions */}
                      <td style={{ padding: "14px 16px", textAlign: "right" }}>
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            href={`/propiedad/${p.slug}`}
                            target="_blank"
                            title="Ver en portal"
                            className="inline-flex items-center justify-center w-[30px] h-[30px] rounded-[3px] bg-white transition-colors hover:bg-brand-bg text-brand-muted"
                            style={{ border: "0.5px solid #E8E4DC" }}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                          </Link>
                          <Link
                            href={`/admin/propiedades/${p.id}`}
                            title="Editar"
                            className="inline-flex items-center justify-center w-[30px] h-[30px] rounded-[3px] bg-white transition-colors hover:bg-brand-bg text-brand-text"
                            style={{ border: "0.5px solid #E8E4DC" }}
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                            </svg>
                          </Link>
                          <DeleteButton id={p.id} title={p.title} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="text-center py-20">
                      <p className="font-display text-[22px] font-medium text-brand-text mb-1">
                        Sin resultados
                      </p>
                      <p className="text-[13px] text-brand-muted">
                        Ajusta los filtros para ver más propiedades.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Grid view */}
      {view === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((p) => {
            const thumb = p.images?.[0] ?? null;
            return (
              <div
                key={p.id}
                className="bg-white rounded-[4px] overflow-hidden"
                style={{ border: "0.5px solid #E8E4DC" }}
              >
                <div className="relative" style={{ aspectRatio: "4/3" }}>
                  {thumb ? (
                    <Image src={thumb} alt={p.title} fill sizes="400px" className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 placeholder-stripe" />
                  )}
                  <span
                    className="absolute top-3 left-3 font-mono text-[10px] px-2 py-1 rounded-[3px] uppercase tracking-widest"
                    style={
                      p.operation === "venta"
                        ? { background: "rgba(200,169,110,0.9)", color: "#3A2D0A" }
                        : { background: "rgba(44,74,62,0.9)", color: "white" }
                    }
                  >
                    {p.operation}
                  </span>
                  {!p.published && (
                    <span
                      className="absolute top-3 right-3 font-mono text-[10px] px-2 py-1 rounded-[3px] uppercase tracking-widest"
                      style={{ background: "rgba(0,0,0,0.6)", color: "white" }}
                    >
                      Borrador
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <p className="font-medium text-[14px] text-brand-text mb-1">{p.title}</p>
                  <p className="text-[12px] text-brand-muted mb-3">{p.location}</p>
                  <p
                    className="font-display text-[18px] font-semibold"
                    style={{ color: "#2C4A3E" }}
                  >
                    {formatPrice(p.price, p.currency)}
                  </p>

                  <div
                    className="flex gap-2 mt-3 pt-3"
                    style={{ borderTop: "0.5px solid #E8E4DC" }}
                  >
                    <Link
                      href={`/admin/propiedades/${p.id}`}
                      className="flex-1 py-2 text-[11px] text-center rounded-[3px] transition-colors hover:bg-brand-bg"
                      style={{ border: "0.5px solid #E8E4DC" }}
                    >
                      Editar
                    </Link>
                    <Link
                      href={`/propiedad/${p.slug}`}
                      target="_blank"
                      className="flex-1 py-2 text-[11px] text-white text-center rounded-[3px] transition-opacity hover:opacity-90"
                      style={{ background: "#2C4A3E" }}
                    >
                      Ver
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="col-span-3 text-center py-20">
              <p className="font-display text-[22px] font-medium text-brand-text mb-1">
                Sin resultados
              </p>
              <p className="text-[13px] text-brand-muted">
                Ajusta los filtros para ver más propiedades.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
