import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminShell from "@/components/admin/AdminShell";

export default async function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const email = user.email ?? "";
  const initials = email.slice(0, 2).toUpperCase();
  const displayName = email.split("@")[0];

  return (
    <AdminShell initials={initials} displayName={displayName}>
      {children}
    </AdminShell>
  );
}
