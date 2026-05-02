"use client";

import { useState } from "react";

const PRESET_QUESTIONS = [
  "¿Está disponible?",
  "¿Cuáles son los requisitos?",
  "¿Tiene estacionamiento?",
  "¿Acepta mascotas?",
];

interface Props {
  propertyTitle: string;
  whatsappNumber?: string;
}

export default function PropertyQuestions({
  propertyTitle,
  whatsappNumber = "521XXXXXXXXXX",
}: Props) {
  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState("");

  const toggle = (q: string) =>
    setSelected((prev) =>
      prev.includes(q) ? prev.filter((x) => x !== q) : [...prev, q]
    );

  const handleSend = () => {
    const parts = [...selected, custom.trim()].filter(Boolean);
    if (!parts.length) return;
    const msg = `Hola, me interesa la propiedad: ${propertyTitle}.\n\n${parts.join("\n")}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`, "_blank");
    setSelected([]);
    setCustom("");
  };

  return (
    <div className="border border-brand-border rounded-xl p-5">
      <h3 className="font-display text-base text-brand-text mb-1">
        Preguntas para el anunciante
      </h3>
      <p className="font-body text-xs text-brand-muted mb-4">
        Selecciona una o más preguntas, o escribe tu consulta.
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {PRESET_QUESTIONS.map((q) => (
          <button
            key={q}
            onClick={() => toggle(q)}
            className={`font-body text-xs px-3 py-1.5 rounded-full border transition-all duration-200 ${
              selected.includes(q)
                ? "bg-brand-primary text-white border-brand-primary"
                : "bg-white text-brand-text border-brand-border hover:border-brand-primary/50"
            }`}
          >
            {q}
          </button>
        ))}
      </div>

      <textarea
        value={custom}
        onChange={(e) => setCustom(e.target.value)}
        placeholder="Escribe tu pregunta aquí..."
        rows={2}
        className="w-full font-body text-sm border border-brand-border rounded-lg px-3 py-2 text-brand-text placeholder-brand-muted/60 focus:outline-none focus:border-brand-primary/50 transition-colors resize-none mb-3"
      />

      <button
        onClick={handleSend}
        disabled={!selected.length && !custom.trim()}
        className="bg-brand-primary text-white font-body text-sm px-5 py-2.5 rounded-lg hover:bg-brand-primary/90 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
      >
        Enviar por WhatsApp
      </button>
    </div>
  );
}
