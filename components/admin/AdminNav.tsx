"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    href: "/admin/propiedades",
    label: "Propiedades",
    exact: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75" />
      </svg>
    ),
  },
  {
    href: "/admin/propiedades/nueva",
    label: "Nueva propiedad",
    exact: false,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
      </svg>
    ),
  },
];

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="flex-1 flex flex-col gap-0.5 px-[18px] pb-4">
      {links.map((link) => {
        const isActive = link.exact
          ? pathname === link.href
          : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            className="flex items-center gap-3 px-3 py-[11px] text-[13px] rounded-[3px] transition-all"
            style={{
              color: isActive ? "white" : "rgba(255,255,255,0.65)",
              background: isActive ? "rgba(255,255,255,0.08)" : "transparent",
              borderLeft: isActive ? "2px solid #C8A96E" : "2px solid transparent",
            }}
          >
            {link.icon}
            {link.label}
          </Link>
        );
      })}

      <div className="my-2" style={{ borderTop: "0.5px solid rgba(255,255,255,0.1)" }} />

      <Link
        href="/"
        target="_blank"
        className="flex items-center gap-3 px-3 py-[11px] text-[13px] rounded-[3px] transition-all hover:bg-white/10"
        style={{ color: "rgba(255,255,255,0.65)" }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
        </svg>
        Ver portal
      </Link>
    </nav>
  );
}
