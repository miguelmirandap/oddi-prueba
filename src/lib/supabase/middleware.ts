import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";


export async function updateSession(request: NextRequest | NextResponse) {
  if (request instanceof NextResponse) {
    return request;
  }

  const response = NextResponse.next({
    request: { headers: request.headers },
  });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return response;
  }

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options?: Record<string, unknown> }[]) {
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options as Record<string, unknown>)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Get pathname safely
  const pathname = request.nextUrl?.pathname || "";

  const isDashboard = pathname.includes("/dashboard");
  const isAuthPage = pathname.includes("/login") || pathname.includes("/register");

  if (isDashboard && !user) {
    const redirectUrl = new URL("/es/login", request.url);
    redirectUrl.searchParams.set("redirectTo", pathname);
    const redirectResponse = NextResponse.redirect(redirectUrl);
    response.headers.forEach((v, k) => {
      if (k.toLowerCase() === "set-cookie") redirectResponse.headers.append(k, v);
    });
    return redirectResponse;
  }

  if (isAuthPage && user) {
    const redirectResponse = NextResponse.redirect(new URL("/es/dashboard", request.url));
    response.headers.forEach((v, k) => {
      if (k.toLowerCase() === "set-cookie") redirectResponse.headers.append(k, v);
    });
    return redirectResponse;
  }

  return response;
}
