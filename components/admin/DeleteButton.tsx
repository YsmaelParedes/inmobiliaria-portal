"use client";

import { useTransition } from "react";
import { deleteProperty } from "@/lib/actions/property";

export default function DeleteButton({
  id,
  title,
}: {
  id: string;
  title: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    if (!confirm(`¿Eliminar "${title}"? Esta acción no se puede deshacer.`)) return;
    startTransition(() => deleteProperty(id));
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      title="Eliminar"
      className="inline-flex items-center justify-center w-[30px] h-[30px] rounded-[3px] bg-white transition-colors hover:bg-red-50 text-red-500 disabled:opacity-50 disabled:cursor-not-allowed"
      style={{ border: "0.5px solid #E8E4DC" }}
    >
      {isPending ? (
        <svg
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="animate-spin"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 12a9 9 0 11-18 0"
          />
        </svg>
      ) : (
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
          <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
          <path d="M10 11v6M14 11v6" />
        </svg>
      )}
    </button>
  );
}
