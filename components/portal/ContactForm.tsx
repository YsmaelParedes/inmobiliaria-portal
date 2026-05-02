"use client";
import { useState } from "react";

interface ContactFormProps {
  propertyTitle: string;
  operation?: string;
  whatsappNumber?: string;
}

const COUNTRIES = [
  { flag: "🇲🇽", code: "+52" },
  { flag: "🇺🇸", code: "+1" },
  { flag: "🇨🇦", code: "+1 CA" },
  { flag: "🇨🇴", code: "+57" },
  { flag: "🇦🇷", code: "+54" },
];

export default function ContactForm({
  propertyTitle,
  operation = "renta",
  whatsappNumber = "521XXXXXXXXXX",
}: ContactFormProps) {
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [country, setCountry] = useState("+52");
  const [phone, setPhone]     = useState("");
  const [rfc, setRfc]         = useState("");
  const [message, setMessage] = useState(
    `¡Hola! Quiero que se comuniquen conmigo por esta propiedad en ${operation}: ${propertyTitle}.`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      message,
      name  ? `Nombre: ${name}`              : "",
      email ? `Email: ${email}`              : "",
      phone ? `Tel: ${country} ${phone}`     : "",
      rfc   ? `RFC/CURP: ${rfc}`             : "",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines)}`, "_blank");
  };

  const inputClass =
    "w-full border border-brand-border rounded-lg px-3 py-2.5 font-body text-sm text-brand-text placeholder-brand-muted/50 focus:outline-none focus:border-brand-primary/50 transition-colors bg-white";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">

      {/* Nombre + Email */}
      <div className="grid grid-cols-2 gap-3">
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>

      {/* País + Teléfono */}
      <div className="flex gap-2">
        <select
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className="border border-brand-border rounded-lg px-2 py-2.5 font-body text-sm text-brand-text focus:outline-none focus:border-brand-primary/50 transition-colors bg-white shrink-0"
        >
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.flag} {c.code}
            </option>
          ))}
        </select>
        <input
          type="tel"
          placeholder="Teléfono"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={`${inputClass} flex-1`}
        />
      </div>

      {/* RFC/CURP */}
      <input
        type="text"
        placeholder="RFC/CURP"
        value={rfc}
        onChange={(e) => setRfc(e.target.value)}
        className={inputClass}
      />

      {/* Mensaje */}
      <textarea
        placeholder="Mensaje"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
        className={`${inputClass} resize-none leading-relaxed`}
      />

      {/* Botón */}
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white font-body text-sm font-semibold py-3.5 rounded-lg hover:bg-brand-primary/90 transition-all duration-200"
      >
        Contactar
        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
      </button>

      {/* Disclaimer */}
      <p className="font-body text-[10px] text-brand-muted/70 leading-relaxed text-center">
        Al enviar estás aceptando los{" "}
        <a href="/terminos" className="underline hover:text-brand-text transition-colors">Términos y condiciones de Uso</a>
        {" "}y la{" "}
        <a href="/privacidad" className="underline hover:text-brand-text transition-colors">Política de Privacidad</a>
      </p>

    </form>
  );
}
