"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function PageLoader({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const [visible, setVisible] = useState(!isAdmin);

  useEffect(() => {
    if (isAdmin) return;
    const t = setTimeout(() => setVisible(false), 900);
    return () => clearTimeout(t);
  }, [isAdmin]);

  return (
    <>
      {/* Splash screen */}
      <div
        aria-hidden
        className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-brand-primary pointer-events-none transition-opacity duration-700"
        style={{ opacity: visible ? 1 : 0 }}
      >
        {/* Logo */}
        <div
          className="flex flex-col items-center gap-5 transition-all duration-500"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(-12px)",
          }}
        >
          <svg
            width="40" height="40" viewBox="0 0 40 40" fill="none"
            className="text-brand-accent"
          >
            <path
              d="M20 3L37 16V38H25V26H15V38H3V16L20 3Z"
              fill="currentColor"
              fillOpacity="0.25"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>

          <p className="font-display text-2xl font-semibold text-white tracking-tight">
            Portal Inmobiliario
          </p>

          {/* Dots */}
          <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-1.5 rounded-full bg-brand-accent"
                style={{
                  animation: "bounce 1s ease-in-out infinite",
                  animationDelay: `${i * 180}ms`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Contenido con fade-in */}
      <div
        className="transition-opacity duration-500"
        style={{ opacity: visible ? 0 : 1 }}
      >
        {children}
      </div>
    </>
  );
}
