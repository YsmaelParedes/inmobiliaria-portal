"use client";

import { useState } from "react";

const FAQ = [
  {
    q: "¿Es posible agendar una visita el fin de semana?",
    a: "Sí. Recibimos visitas de jueves a domingo con cita previa. Un asesor te confirma el horario en menos de 2 horas hábiles.",
  },
  {
    q: "¿La propiedad cuenta con escrituras?",
    a: "Sí, contamos con escritura pública vigente y documentación al corriente. La revisión completa se entrega al iniciar el proceso de compraventa.",
  },
  {
    q: "¿Se acepta financiamiento bancario?",
    a: "Aceptamos crédito hipotecario, INFONAVIT, FOVISSSTE y crédito puente. Trabajamos con varias instituciones para acompañarte en el proceso.",
  },
  {
    q: "¿La cuota de mantenimiento está incluida?",
    a: "La cuota de mantenimiento es de $4,200 mensuales y se cubre por separado. Incluye seguridad 24/7, áreas comunes y servicios.",
  },
];

export default function PropertyAccordion() {
  const [open, setOpen] = useState<number>(0);

  return (
    <div>
      <h2
        className="font-display font-medium tracking-tight text-brand-text mb-5"
        style={{ fontSize: "28px" }}
      >
        Preguntas frecuentes
      </h2>

      <div>
        {FAQ.map((item, i) => (
          <div
            key={i}
            style={{ borderBottom: "0.5px solid #E8E4DC" }}
          >
            <button
              type="button"
              onClick={() => setOpen(open === i ? -1 : i)}
              className="w-full py-5 text-left flex justify-between items-center gap-4 text-[16px] text-brand-text hover:text-brand-primary transition-colors"
            >
              <span style={{ fontWeight: 500 }}>{item.q}</span>
              <span
                className="inline-flex items-center justify-center shrink-0"
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  border: "0.5px solid #E8E4DC",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    transition: "transform 0.25s ease",
                    transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </span>
            </button>

            {open === i && (
              <p
                className="pb-6 text-[14px] text-brand-muted"
                style={{ lineHeight: 1.7, maxWidth: 620 }}
              >
                {item.a}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
