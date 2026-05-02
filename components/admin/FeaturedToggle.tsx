"use client";

import { useTransition } from "react";
import { Switch } from "@/components/ui/switch";
import { toggleFeatured } from "@/lib/actions/property";

export default function FeaturedToggle({
  id,
  featured,
}: {
  id: string;
  featured: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <Switch
      checked={featured}
      disabled={isPending}
      onCheckedChange={(checked) =>
        startTransition(() => toggleFeatured(id, checked))
      }
    />
  );
}
