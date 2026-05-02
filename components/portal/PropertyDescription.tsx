"use client";
import { useState } from "react";

const PREVIEW_LINES = "6rem"; // ~4 lines at text-sm

export default function PropertyDescription({ description }: { description: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = description.length > 300;

  return (
    <div>
      <h2 className="font-display text-lg text-brand-text mb-3">Descripción</h2>

      <div className="relative">
        <div
          className="font-body text-sm text-brand-muted leading-relaxed whitespace-pre-line overflow-hidden transition-all duration-500 ease-in-out"
          style={{ maxHeight: expanded || !isLong ? "1000px" : PREVIEW_LINES }}
        >
          {description}
        </div>

        {!expanded && isLong && (
          <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white to-transparent pointer-events-none" />
        )}
      </div>

      {isLong && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-body text-brand-primary hover:text-brand-primary/70 transition-colors"
        >
          {expanded ? (
            <>Ver menos <span className="text-[10px]">↑</span></>
          ) : (
            <>Ver descripción completa <span className="text-[10px]">↓</span></>
          )}
        </button>
      )}
    </div>
  );
}
