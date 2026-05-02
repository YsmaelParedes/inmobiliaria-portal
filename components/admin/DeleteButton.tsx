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
      className="text-red-500 text-xs hover:underline underline-offset-2 disabled:opacity-50"
    >
      {isPending ? "..." : "Eliminar"}
    </button>
  );
}
