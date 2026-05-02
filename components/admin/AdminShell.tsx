"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AdminNav from "@/components/admin/AdminNav";
import AdminLogoutButton from "@/components/admin/LogoutButton";

interface Props {
  initials: string;
  displayName: string;
  children: React.ReactNode;
}

function SidebarContent({
  initials,
  displayName,
  onClose,
}: {
  initials: string;
  displayName: string;
  onClose?: () => void;
}) {
  return (
    <>
      <div className="px-[18px] pt-6 pb-7 flex items-center justify-between">
        <Link
          href="/"
          onClick={onClose}
          className="font-display text-[18px] font-semibold text-white inline-flex items-baseline gap-2"
        >
          Casa &amp; Tierra
          <span className="font-mono text-[8px] tracking-[0.2em] opacity-50">ADMIN</span>
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-white/60 hover:text-white transition-colors"
            aria-label="Cerrar menú"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <AdminNav />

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
    </>
  );
}

export default function AdminShell({ initials, displayName, children }: Props) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  return (
    <div className="flex min-h-screen">
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[60] lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Desktop sidebar — always visible */}
      <aside
        className="hidden lg:flex w-64 shrink-0 flex-col sticky top-0 h-screen"
        style={{ background: "#2C4A3E", color: "white" }}
      >
        <SidebarContent initials={initials} displayName={displayName} />
      </aside>

      {/* Mobile sidebar drawer */}
      <div
        className={`lg:hidden fixed inset-y-0 left-0 z-[70] w-64 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ background: "#2C4A3E", color: "white" }}
      >
        <SidebarContent
          initials={initials}
          displayName={displayName}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile top bar */}
        <header
          className="lg:hidden sticky top-0 z-50 bg-white flex items-center gap-3 px-4"
          style={{ borderBottom: "0.5px solid #E8E4DC", minHeight: "56px" }}
        >
          <button
            onClick={() => setSidebarOpen(true)}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center text-brand-primary"
            aria-label="Abrir menú"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 6h16M4 12h16M4 18h10" />
            </svg>
          </button>
          <span className="font-display text-[16px] font-semibold text-brand-primary">
            Casa &amp; Tierra
          </span>
          <span className="font-mono text-[9px] tracking-[0.18em] text-brand-muted uppercase">
            Admin
          </span>
        </header>

        <main className="flex-1 bg-brand-bg overflow-auto">{children}</main>
      </div>
    </div>
  );
}
