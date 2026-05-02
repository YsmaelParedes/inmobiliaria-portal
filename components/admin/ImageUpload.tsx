"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

interface Props {
  existingImages?: string[];
  propertyId?: string;
}

export default function ImageUpload({ existingImages = [], propertyId }: Props) {
  const [images, setImages] = useState<string[]>(existingImages);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(files: FileList) {
    setUploading(true);
    setError("");
    const supabase = createClient();
    const newUrls: string[] = [];
    const folder = propertyId ?? `tmp-${Date.now()}`;

    const ALLOWED_MIME: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/png": "png",
      "image/webp": "webp",
    };

    for (const file of Array.from(files)) {
      const ext = ALLOWED_MIME[file.type];
      if (!ext) {
        setError(`"${file.name}" no es un formato permitido (JPG, PNG, WEBP).`);
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        setError(`"${file.name}" supera 10 MB, se omitió.`);
        continue;
      }
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("property-images")
        .upload(path, file, { upsert: true, contentType: file.type });

      if (uploadError) {
        setError(`Error subiendo ${file.name}: ${uploadError.message}`);
        continue;
      }

      const { data } = supabase.storage.from("property-images").getPublicUrl(path);
      newUrls.push(data.publicUrl);
    }

    setImages((prev) => [...prev, ...newUrls]);
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  function remove(url: string) {
    setImages((prev) => prev.filter((u) => u !== url));
  }

  function moveFirst(url: string) {
    setImages((prev) => [url, ...prev.filter((u) => u !== url)]);
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Hidden inputs — uno por URL */}
      {images.map((url) => (
        <input key={url} type="hidden" name="images" value={url} />
      ))}

      {/* Previews */}
      {images.length > 0 && (
        <div className="max-h-72 overflow-y-auto rounded-lg border border-brand-border bg-brand-bg p-2 [&::-webkit-scrollbar]:w-[4px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-brand-border [&::-webkit-scrollbar-thumb]:rounded-full">
          <div className="grid grid-cols-4 gap-2">
          {images.map((url, i) => (
            <div
              key={url}
              className="relative group aspect-square rounded overflow-hidden border border-brand-border"
            >
              <Image
                src={url}
                alt={`Imagen ${i + 1}`}
                fill
                sizes="120px"
                className="object-cover"
              />
              {i === 0 && (
                <span className="absolute top-1 left-1 bg-brand-accent text-white text-[10px] px-1.5 py-0.5 rounded pointer-events-none">
                  Principal
                </span>
              )}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5">
                {i !== 0 && (
                  <button
                    type="button"
                    onClick={() => moveFirst(url)}
                    className="text-white text-[10px] bg-white/20 hover:bg-white/40 px-2 py-1 rounded transition-colors"
                  >
                    Hacer principal
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => remove(url)}
                  className="text-red-300 text-[10px] bg-white/20 hover:bg-white/40 px-2 py-1 rounded transition-colors"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      {/* Zona de subida */}
      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className="w-full border-2 border-dashed border-brand-border rounded-md py-8 flex flex-col items-center gap-2 text-brand-muted hover:border-brand-primary/40 hover:text-brand-primary transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {uploading ? (
          <>
            <svg className="size-6 animate-spin text-brand-primary" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <span className="text-sm font-body text-brand-primary">Subiendo imágenes...</span>
          </>
        ) : (
          <>
            <svg className="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
            </svg>
            <span className="text-sm font-body">
              {images.length > 0 ? "Agregar más imágenes" : "Subir imágenes"}
            </span>
            <span className="text-xs font-body">JPG, PNG, WEBP · Máx 10 MB c/u · Múltiples</span>
          </>
        )}
      </button>

      {error && (
        <p className="text-xs text-red-600 bg-red-50 px-3 py-2 rounded">{error}</p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        multiple
        className="hidden"
        onChange={(e) => e.target.files && handleFiles(e.target.files)}
      />
    </div>
  );
}
