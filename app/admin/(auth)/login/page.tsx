"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    window.location.href = "/admin/propiedades";
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-brand-bg">
      {/* Left: editorial panel */}
      <div
        className="hidden lg:flex flex-col justify-between p-14 relative overflow-hidden"
        style={{ background: "#2C4A3E" }}
      >
        <div className="relative z-10">
          <Link
            href="/"
            className="font-display text-[22px] font-semibold text-white inline-flex items-baseline gap-2"
          >
            Casa &amp; Tierra
            <span className="font-mono text-[9px] tracking-[0.2em] opacity-50">ADMIN</span>
          </Link>
        </div>

        <div className="relative z-10">
          <p
            className="font-mono text-[11px] tracking-[0.22em] uppercase mb-6"
            style={{ color: "#C8A96E" }}
          >
            ● Panel administrativo
          </p>
          <h1
            className="font-display font-medium leading-[1.05] text-white mb-6"
            style={{ fontSize: "clamp(36px,4vw,52px)", letterSpacing: "-0.02em" }}
          >
            Administra tu<br />
            <em>portafolio</em><br />
            con confianza.
          </h1>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "rgba(255,255,255,0.6)", maxWidth: 420 }}
          >
            Acceso restringido. Solo personal autorizado.
            Cualquier intento de acceso indebido queda registrado.
          </p>
        </div>

        <p
          className="font-mono text-[10px] tracking-[0.12em] relative z-10"
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          v2.4.1 · Última actualización: abr 2026
        </p>

        {/* Decorative rings */}
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            right: -120, top: -120, width: 480, height: 480,
            border: "0.5px solid rgba(255,255,255,0.08)",
          }}
        />
        <div
          className="absolute rounded-full pointer-events-none"
          style={{
            right: -60, top: -60, width: 360, height: 360,
            border: "0.5px solid rgba(255,255,255,0.08)",
          }}
        />
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center p-8 lg:p-14">
        <form onSubmit={handleSubmit} className="w-full" style={{ maxWidth: 420 }}>
          <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-brand-muted mb-3">
            ● Bienvenido de vuelta
          </p>
          <h2
            className="font-display font-medium text-brand-text mb-8"
            style={{ fontSize: 36, letterSpacing: "-0.01em" }}
          >
            Iniciar sesión
          </h2>

          <label className="block mb-4">
            <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-brand-muted block mb-2">
              Correo electrónico
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              autoComplete="email"
              className="w-full px-4 py-3.5 text-sm border border-brand-border rounded bg-white outline-none focus:border-brand-primary transition-colors"
            />
          </label>

          <label className="block mb-4">
            <span className="font-mono text-[9px] tracking-[0.18em] uppercase text-brand-muted block mb-2">
              Contraseña
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
              className="w-full px-4 py-3.5 text-sm border border-brand-border rounded bg-white outline-none focus:border-brand-primary transition-colors"
            />
          </label>

          {error && (
            <div className="flex items-center gap-2 text-xs text-red-600 bg-red-50 px-3 py-2.5 rounded mb-4">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2.5 py-3.5 font-mono text-xs tracking-[0.14em] uppercase text-white rounded transition-opacity mt-2"
            style={{ background: "#2C4A3E", opacity: loading ? 0.7 : 1 }}
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeOpacity="0.3" />
                  <path d="M12 3a9 9 0 019 9" />
                </svg>
                Verificando...
              </>
            ) : (
              "Acceder al panel →"
            )}
          </button>

          <div className="flex justify-between items-center mt-6 pt-6 border-t border-brand-border">
            <span className="text-xs text-brand-muted">¿Olvidaste tu contraseña?</span>
            <Link href="/" className="text-xs text-brand-primary hover:underline">
              ← Volver al portal
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
