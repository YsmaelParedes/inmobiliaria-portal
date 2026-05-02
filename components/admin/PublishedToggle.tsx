"use client";

import { useTransition } from "react";
import { Switch } from "@/components/ui/switch";
import { togglePublished } from "@/lib/actions/property";

export default function PublishedToggle({
  id,
  published,
}: {
  id: string;
  published: boolean;
}) {
  const [isPending, startTransition] = useTransition();

  return (
    <Switch
      checked={published}
      disabled={isPending}
      onCheckedChange={(checked) =>
        startTransition(() => togglePublished(id, checked))
      }
    />
  );
}
