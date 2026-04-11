import { type NextRequest } from "next/server";
import createIntlMiddleware from 'next-intl/middleware';
import { updateSession } from "@/lib/supabase/middleware";

const locales = ['en', 'es'];
const defaultLocale = 'es';

const intlMiddleware = createIntlMiddleware({
  locales,
  defaultLocale,
  localePrefix: 'always'
});

const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https:",
  "style-src 'self' 'unsafe-inline' https:",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https:",
  "connect-src 'self' https: wss:",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join('; ');

function applySecurityHeaders(request: NextRequest, response: Response) {
  response.headers.set("Content-Security-Policy", csp);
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

  const intlResponse = intlMiddleware(request);
  const sessionResponse = await updateSession(request, intlResponse);
  return applySecurityHeaders(request, sessionResponse);
}

export const config = {
  matcher: [
    '/((?!_next|_vercel|.*\\..*|api).*)',
  ],
};

