"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={
          scrolled
            ? {
                backgroundColor: "rgba(250,250,247,0.92)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderBottom: "0.5px solid #E8E4DC",
              }
            : {
                backgroundColor: "transparent",
                borderBottom: "0.5px solid transparent",
              }
        }
      >
        <div className="max-w-[1320px] mx-auto px-4 md:px-8 py-4 md:py-5 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-baseline gap-1 group">
            <span
              className="font-display text-[22px] font-semibold text-brand-primary tracking-tight"
              style={{ lineHeight: 1 }}
            >
              Casa &amp; Tierra
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-brand-muted ml-1">
              EST. 2018
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-7">
            <Link
              href="/"
              className="text-[12px] uppercase tracking-[0.14em] text-brand-muted hover:text-brand-primary transition-colors duration-200"
            >
              Propiedades
            </Link>
            <Link
              href="/?op=venta"
              className="text-[12px] uppercase tracking-[0.14em] text-brand-muted hover:text-brand-primary transition-colors duration-200"
            >
              En venta
            </Link>
            <Link
              href="/?op=renta"
              className="text-[12px] uppercase tracking-[0.14em] text-brand-muted hover:text-brand-primary transition-colors duration-200"
            >
              En renta
            </Link>
            <a
              href="#nosotros"
              className="text-[12px] uppercase tracking-[0.14em] text-brand-muted hover:text-brand-primary transition-colors duration-200"
            >
              Nosotros
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="tel:+525512345678"
              className="flex items-center gap-1.5 text-[12px] text-brand-primary px-3.5 py-2 transition-colors duration-200"
            >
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
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.73a16 16 0 0 0 6.29 6.29l1.12-1.12a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              +52 55 1234 5678
            </a>
            <a
              href="#nosotros"
              className="bg-brand-primary text-white text-[12px] uppercase tracking-[0.08em] px-[22px] py-[11px] rounded hover:bg-[#1f3530] transition-colors duration-200"
            >
              Agendar visita
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] min-h-[44px] min-w-[44px] items-center justify-center text-brand-primary hover:opacity-70 transition-opacity"
            aria-label="Abrir menú"
            onClick={() => setDrawerOpen(true)}
          >
            <span className="block w-[22px] h-[1.5px] bg-current" />
            <span className="block w-[22px] h-[1.5px] bg-current" />
            <span className="block w-[14px] h-[1.5px] bg-current" />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {drawerOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[60] bg-black/50"
            onClick={() => setDrawerOpen(false)}
          />
          {/* Panel */}
          <div className="fixed right-0 top-0 bottom-0 z-[70] w-[min(340px,100vw)] bg-white flex flex-col">
            {/* Drawer header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-brand-border">
              <span className="font-display text-[20px] font-semibold text-brand-primary tracking-tight">
                Casa &amp; Tierra
              </span>
              <button
                onClick={() => setDrawerOpen(false)}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-brand-muted hover:text-brand-primary transition-colors"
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
            </div>

            {/* Drawer nav */}
            <nav className="flex flex-col px-6 py-6 gap-1 flex-1">
              {[
                { label: "Propiedades", href: "/" },
                { label: "En venta", href: "/?op=venta" },
                { label: "En renta", href: "/?op=renta" },
                { label: "Nosotros", href: "#nosotros" },
              ].map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setDrawerOpen(false)}
                  className="py-4 text-[14px] text-brand-text border-b border-brand-border/50 hover:text-brand-primary transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Drawer CTA */}
            <div className="px-6 pb-8">
              <a
                href="#nosotros"
                onClick={() => setDrawerOpen(false)}
                className="block bg-brand-primary text-white text-[12px] uppercase tracking-[0.08em] px-6 py-4 rounded text-center hover:bg-[#1f3530] transition-colors"
              >
                Agendar visita
              </a>
            </div>
          </div>
        </>
      )}
    </>
  );
}
