import { NextResponse, type NextRequest } from "next/server";
import createIntlMiddleware from 'next-intl/middleware';
import { updateSession } from "@/lib/supabase/middleware";

const locales = ['en', 'es'];
const defaultLocale = 'es';

const intlMiddleware = createIntlMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
});

function buildCsp() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseOrigin = supabaseUrl ? new URL(supabaseUrl).origin : "";
  const supabaseWss = supabaseUrl ? supabaseUrl.replace("https://", "wss://") : "";

  const connectSrc = ["'self'", supabaseOrigin, supabaseWss]
    .filter(Boolean)
    .join(" ");
  const imgSrc = ["'self'", "data:", "blob:", supabaseOrigin]
    .filter(Boolean)
    .join(" ");

  return [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    `img-src ${imgSrc}`,
    "font-src 'self' data:",
    "style-src 'self'",
    "script-src 'self'",
    `connect-src ${connectSrc}`,
    "form-action 'self'",
    "upgrade-insecure-requests",
  ].join('; ');
}

function applySecurityHeaders(request: NextRequest, response: Response) {
  response.headers.set("Content-Security-Policy", buildCsp());
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.headers.set("Cross-Origin-Opener-Policy", "same-origin");
  response.headers.set("Cross-Origin-Resource-Policy", "same-site");
  response.headers.set("X-DNS-Prefetch-Control", "off");
  response.headers.set("X-Permitted-Cross-Domain-Policies", "none");

  if (request.nextUrl.protocol === "https:") {
    response.headers.set("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  }

  // Avoid caching auth/dashboard HTML pages.
  const pathname = request.nextUrl.pathname;
  const isSensitivePage =
    pathname.includes("/dashboard") ||
    pathname.includes("/login") ||
    pathname.includes("/register");

  if (isSensitivePage) {
    response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0");
    response.headers.set("Pragma", "no-cache");
    response.headers.set("Expires", "0");
  }

  return response;
}


export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const isPublicFile = /\.[^/]+$/.test(pathname);
  const skipLocaleFlow =
    pathname.startsWith("/_next") ||
    pathname.startsWith("/_vercel") ||
    pathname.startsWith("/api") ||
    isPublicFile;

  if (skipLocaleFlow) {
    return applySecurityHeaders(request, NextResponse.next());
  }

  const intlResponse = intlMiddleware(request);
  const sessionResponse = await updateSession(request, intlResponse);
  return applySecurityHeaders(request, sessionResponse);
}

export const config = {
  matcher: [
    '/:path*',
  ],
};

