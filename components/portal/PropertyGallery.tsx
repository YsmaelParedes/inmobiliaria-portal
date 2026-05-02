"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";

interface Props {
  images: string[];
  title: string;
}

// ── Lightbox ─────────────────────────────────────────────────────────────────

function Lightbox({
  images,
  startIndex,
  onClose,
}: {
  images: string[];
  startIndex: number;
  onClose: () => void;
}) {
  const [idx, setIdx] = useState(startIndex);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") setIdx((i) => (i === 0 ? images.length - 1 : i - 1));
      if (e.key === "ArrowRight") setIdx((i) => (i === images.length - 1 ? 0 : i + 1));
    };
    window.addEventListener("keydown", handler);
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [images.length, onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors p-2"
        aria-label="Cerrar"
      >
        <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Counter */}
      <p className="absolute top-5 left-1/2 -translate-x-1/2 text-white/60 text-sm font-mono">
        {idx + 1} / {images.length}
      </p>

      {/* Main image */}
      <div
        className="relative w-full max-w-5xl px-16"
        style={{ height: "65vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={images[idx]}
          alt={`Foto ${idx + 1}`}
          fill
          sizes="90vw"
          className="object-contain"
        />

        {images.length > 1 && (
          <>
            <button
              onClick={() => setIdx((i) => (i === 0 ? images.length - 1 : i - 1))}
              className="absolute left-2 top-1/2 -translate-y-1/2 size-11 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              onClick={() => setIdx((i) => (i === images.length - 1 ? 0 : i + 1))}
              className="absolute right-2 top-1/2 -translate-y-1/2 size-11 rounded-full bg-white/15 hover:bg-white/30 flex items-center justify-center text-white transition-colors"
            >
              <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </>
        )}
      </div>

      {/* Thumbnail strip */}
      <div
        className="flex gap-2 mt-4 px-6 overflow-x-auto max-w-5xl pb-1 [&::-webkit-scrollbar]:h-[3px] [&::-webkit-scrollbar-track]:bg-white/10 [&::-webkit-scrollbar-thumb]:bg-white/40 [&::-webkit-scrollbar-thumb]:rounded-full"
        onClick={(e) => e.stopPropagation()}
      >
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className="relative shrink-0 rounded overflow-hidden transition-all"
            style={{
              width: "80px",
              height: "56px",
              border: i === idx ? "1.5px solid #C8A96E" : "1.5px solid transparent",
              opacity: i === idx ? 1 : 0.45,
            }}
          >
            <Image src={img} alt={`Miniatura ${i + 1}`} fill sizes="80px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Mobile slideshow ──────────────────────────────────────────────────────────

function MobileSlideshow({
  images,
  title,
  onImageClick,
}: {
  images: string[];
  title: string;
  onImageClick: (i: number) => void;
}) {
  const [current, setCurrent] = useState(0);
  const prev = useCallback(
    () => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1)),
    [images.length]
  );
  const next = useCallback(
    () => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1)),
    [images.length]
  );

  return (
    <div className="md:hidden mb-6">
      <div
        className="relative aspect-[4/3] rounded overflow-hidden bg-brand-bg group cursor-pointer"
        onClick={() => onImageClick(current)}
      >
        <Image
          src={images[current]}
          alt={`${title} — foto ${current + 1}`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {images.length > 1 && (
          <>
            <span className="absolute bottom-3 right-3 bg-black/50 text-white text-xs font-mono px-2.5 py-1 rounded-full backdrop-blur-sm">
              {current + 1} / {images.length}
            </span>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              aria-label="Anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 size-9 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
            >
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              aria-label="Siguiente"
              className="absolute right-3 top-1/2 -translate-y-1/2 size-9 flex items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/60 transition-all opacity-0 group-hover:opacity-100"
            >
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1 mt-2">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="relative size-14 shrink-0 rounded overflow-hidden transition-all"
              style={
                i === current
                  ? { border: "1.5px solid #2C4A3E", opacity: 1 }
                  : { opacity: 0.55 }
              }
            >
              <Image src={img} alt={`Miniatura ${i + 1}`} fill sizes="56px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Main export ───────────────────────────────────────────────────────────────

export default function PropertyGallery({ images, title }: Props) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  if (!images.length) {
    return (
      <div
        className="rounded overflow-hidden mb-6 placeholder-stripe flex items-center justify-center"
        style={{ aspectRatio: "16/9" }}
      >
        <svg className="size-16 text-brand-border" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1}
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 21h18M6.75 10.5h.008v.008H6.75V10.5zM12 3v1.5"
          />
        </svg>
      </div>
    );
  }

  const extraCount = images.length - 5;

  return (
    <>
      {/* Desktop grid */}
      <div
        className="hidden md:grid mb-3 overflow-hidden"
        style={{
          gridTemplateColumns: "2fr 1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: "8px",
          height: "540px",
          borderRadius: "4px",
        }}
      >
        {/* Main image — spans both rows */}
        <button
          className="relative overflow-hidden rounded p-0 cursor-pointer group"
          style={{ gridColumn: "1", gridRow: "1 / 3", borderRadius: "4px" }}
          onClick={() => setLightboxIdx(0)}
          aria-label="Ver imagen 1"
        >
          <Image
            src={images[0]}
            alt={title}
            fill
            priority
            sizes="50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </button>

        {/* Thumbnails 1-4 */}
        {[1, 2, 3, 4].map((i) => (
          <button
            key={i}
            className="relative overflow-hidden rounded p-0 cursor-pointer group"
            style={{ borderRadius: "4px" }}
            onClick={() => setLightboxIdx(i)}
            aria-label={`Ver imagen ${i + 1}`}
          >
            {images[i] ? (
              <>
                <Image
                  src={images[i]}
                  alt={`${title} ${i + 1}`}
                  fill
                  sizes="25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                {i === 4 && extraCount > 0 && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center group-hover:bg-black/60 transition-colors">
                    <span className="text-white text-base font-medium font-display">
                      +{extraCount} fotos
                    </span>
                  </div>
                )}
              </>
            ) : (
              <div className="absolute inset-0 placeholder-stripe" />
            )}
          </button>
        ))}
      </div>

      {/* "Ver todas" button */}
      <div className="hidden md:block mb-6">
        <button
          onClick={() => setLightboxIdx(0)}
          className="mt-3 px-3.5 py-2 text-[12px] bg-white inline-flex items-center gap-2 rounded hover:bg-brand-bg transition-colors"
          style={{ border: "0.5px solid #E8E4DC" }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 21h18M6.75 10.5h.008v.008H6.75V10.5zM12 3v1.5"
            />
          </svg>
          Ver las {images.length} fotografías
        </button>
      </div>

      {/* Mobile slideshow */}
      <MobileSlideshow images={images} title={title} onImageClick={setLightboxIdx} />

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <Lightbox
          images={images}
          startIndex={lightboxIdx}
          onClose={() => setLightboxIdx(null)}
        />
      )}
    </>
  );
}
