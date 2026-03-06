import { createBrowserClient } from "@supabase/ssr";


export function createClient() {
  const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!rawUrl || !key) {
    throw new Error(
      "Faltan variables de entorno. En .env.local deben estar NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY. Reinicia el servidor (npm run dev) después de cambiar .env.local."
    );
  }

  const url = rawUrl.trim().replace(/\/$/, "");

  if (!url.startsWith("https://") || !url.includes(".supabase.co")) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL debe ser la URL de tu proyecto, por ejemplo: https://xxxxx.supabase.co (sin barra al final)."
    );
  }

  return createBrowserClient(url, key);
}
