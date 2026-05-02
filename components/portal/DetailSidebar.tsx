"use client";

import { useState } from "react";
import Image from "next/image";
import type { Property } from "@/types/database";

interface Props {
  property: Property;
}

function formatPrice(price: number, currency: string) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

function WhatsAppIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function DetailSidebar({ property }: Props) {
  const { price, currency, operation, area_m2, fb_last_posted_at } = property;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  function handleWhatsApp() {
    const text = encodeURIComponent(
      `Hola, me interesa la propiedad: ${property.title}. ¿Podría obtener más información?`
    );
    window.open(`https://wa.me/521XXXXXXXXXX?text=${text}`, "_blank");
  }

  function handleSchedule() {
    const text = encodeURIComponent(
      `Hola, me gustaría agendar una visita para: ${property.title}`
    );
    window.open(`https://wa.me/521XXXXXXXXXX?text=${text}`, "_blank");
  }

  const pricePerM2 =
    area_m2 && area_m2 > 0
      ? formatPrice(Math.round(price / area_m2), currency)
      : null;

  return (
    <div>
      {/* Main dark card */}
      <div
        className="bg-brand-primary text-white p-8 rounded"
        style={{ boxShadow: "0 16px 48px -16px rgba(44,74,62,0.3)" }}
      >
        {/* Price */}
        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-accent mb-2">
          Precio de {operation}
        </p>
        <p
          className="font-display font-semibold tracking-tight text-white mb-1"
          style={{ fontSize: "40px", lineHeight: 1 }}
        >
          {formatPrice(price, currency)}
        </p>
        {operation === "renta" && (
          <p className="text-[13px] text-white/60 mb-1">
            mensuales · {currency}
          </p>
        )}
        {pricePerM2 && (
          <p className="text-[12px] text-white/50 mb-6">
            {pricePerM2} / m²
          </p>
        )}
        {!pricePerM2 && <div className="mb-6" />}

        {/* Contact form or success state */}
        {sent ? (
          <div className="text-center py-5">
            <div
              className="w-14 h-14 rounded-full inline-flex items-center justify-center mb-4 text-brand-accent"
              style={{ background: "rgba(200,169,110,0.2)" }}
            >
              <CheckIcon />
            </div>
            <p
              className="font-display font-medium text-white mb-2"
              style={{ fontSize: "20px" }}
            >
              Mensaje enviado
            </p>
            <p className="text-[13px] text-white/60" style={{ lineHeight: 1.6 }}>
              Un asesor revisará tu solicitud y se pondrá en contacto en las
              próximas 2 horas hábiles.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
            <input
              type="text"
              placeholder="Nombre completo"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-3 px-3.5 text-[14px] rounded text-white placeholder:text-white/40 outline-none focus:ring-1 focus:ring-white/30"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "0.5px solid rgba(255,255,255,0.2)",
              }}
            />
            <input
              type="tel"
              placeholder="Teléfono o WhatsApp"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full p-3 px-3.5 text-[14px] rounded text-white placeholder:text-white/40 outline-none focus:ring-1 focus:ring-white/30"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "0.5px solid rgba(255,255,255,0.2)",
              }}
            />
            <textarea
              placeholder="Mensaje"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full p-3 px-3.5 text-[14px] rounded text-white placeholder:text-white/40 outline-none focus:ring-1 focus:ring-white/30 resize-vertical"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "0.5px solid rgba(255,255,255,0.2)",
                fontFamily: "inherit",
              }}
            />

            <button
              type="submit"
              className="w-full p-3.5 text-[12px] uppercase tracking-[0.12em] rounded font-medium mt-1.5 hover:bg-[#b8963e] transition-colors"
              style={{ background: "#C8A96E", color: "#1A1A1A" }}
            >
              Enviar solicitud
            </button>

            <button
              type="button"
              onClick={handleWhatsApp}
              className="w-full p-3.5 text-[12px] uppercase tracking-[0.12em] rounded flex items-center justify-center gap-2.5 text-white hover:bg-white/10 transition-colors"
              style={{ border: "0.5px solid rgba(255,255,255,0.3)" }}
            >
              <WhatsAppIcon />
              Contactar por WhatsApp
            </button>
          </form>
        )}

        {/* Advisor strip */}
        <div
          className="mt-6 pt-6 flex items-center gap-3"
          style={{ borderTop: "0.5px solid rgba(255,255,255,0.15)" }}
        >
          <div
            className="relative rounded-full overflow-hidden shrink-0 bg-white/10"
            style={{ width: "44px", height: "44px" }}
          >
            <Image
              src="https://picsum.photos/seed/advisor1/80/80"
              alt="Asesora María Fernández"
              fill
              sizes="44px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[13px] font-medium text-white">María Fernández</p>
            <p className="text-[11px] text-white/60 mt-0.5">Asesora · 7 años exp.</p>
          </div>
        </div>
      </div>

      {/* Facebook badge */}
      {fb_last_posted_at && (
        <div
          className="mt-4 px-4 py-3 rounded flex items-center gap-2.5"
          style={{ background: "#E8F0E8" }}
        >
          <span className="text-brand-primary">
            <FacebookIcon />
          </span>
          <span className="text-[11px] text-brand-primary">
            Publicada en grupos de Facebook
          </span>
        </div>
      )}

      {/* Schedule visit button */}
      <button
        type="button"
        onClick={handleSchedule}
        className="mt-4 w-full py-3.5 text-[12px] uppercase tracking-[0.12em] rounded flex items-center justify-center gap-2.5 text-brand-primary bg-white hover:bg-brand-badge transition-colors"
        style={{ border: "0.5px solid #2C4A3E" }}
      >
        <CalendarIcon />
        Agendar visita guiada
      </button>
    </div>
  );
}
