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


export async function middleware(request: NextRequest) {

  const intlResponse = intlMiddleware(request);
  

  return updateSession(intlResponse);
}

export const config = {
  matcher: [
    '/((?!_next|_vercel|.*\\..*|api).*)',
  ],
};

