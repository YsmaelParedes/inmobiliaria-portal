import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AdminNav from "@/components/admin/AdminNav";
import AdminLogoutButton from "@/components/admin/LogoutButton";
import Link from "next/link";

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
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        className="w-64 shrink-0 flex flex-col sticky top-0 h-screen"
        style={{ background: "#2C4A3E", color: "white" }}
      >
        {/* Logo */}
        <div className="px-[18px] pt-6 pb-7">
          <Link
            href="/"
            className="font-display text-[18px] font-semibold text-white inline-flex items-baseline gap-2"
          >
            Casa &amp; Tierra
            <span className="font-mono text-[8px] tracking-[0.2em] opacity-50">ADMIN</span>
          </Link>
        </div>

        <AdminNav />

        {/* User strip */}
        <div
          className="mx-[18px] mb-5 pt-4 flex items-center gap-2.5"
          style={{ borderTop: "0.5px solid rgba(255,255,255,0.1)" }}
        >
          <div
            className="w-8 h-8 rounded-full shrink-0 flex items-center justify-center text-xs font-semibold"
            style={{ background: "#C8A96E", color: "#2C4A3E" }}
          >
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{displayName}</p>
            <p className="text-[10px]" style={{ color: "rgba(255,255,255,0.5)" }}>
              Administrador
            </p>
          </div>
          <AdminLogoutButton />
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 bg-brand-bg overflow-auto">{children}</main>
    </div>
  );
}
