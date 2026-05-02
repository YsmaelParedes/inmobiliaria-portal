import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  // Redirigir /admin (sin subpath) a /admin/propiedades si está autenticado
  if (pathname === "/admin" && user) {
    return NextResponse.redirect(new URL("/admin/propiedades", request.url));
  }

  // Proteger todas las rutas /admin/* excepto /admin/login
  if (pathname.startsWith("/admin") && pathname !== "/admin/login" && !user) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  // Redirigir a /admin/propiedades si ya está autenticado e intenta ir a /admin/login
  if (pathname === "/admin/login" && user) {
    return NextResponse.redirect(new URL("/admin/propiedades", request.url));
  }

  // Webhooks siempre requieren el header secreto — sin importar si hay sesión activa
  if (pathname.startsWith("/api/webhook")) {
    const secret = request.headers.get("x-webhook-secret");
    if (!secret || secret !== process.env.N8N_WEBHOOK_SECRET) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: ["/admin/:path*", "/api/webhook/:path*"],
};
