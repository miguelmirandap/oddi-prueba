import { usePathname } from "next/navigation";
import { useMemo } from "react";

const messages: Record<string, Record<string, any>> = {
  en: {},
  es: {},
};

// Load translations
async function loadTranslations() {
  try {
    messages.en = await import("@/messages/en.json").then(m => m.default);
    messages.es = await import("@/messages/es.json").then(m => m.default);
  } catch (error) {
    console.warn("Failed to load translations", error);
  }
}

// Initialize translations
if (typeof window !== "undefined") {
  loadTranslations();
}

export function useTranslation() {
  const pathname = usePathname();
  
  const locale = useMemo(() => {
    return pathname?.startsWith("/en") ? "en" : "es";
  }, [pathname]);

  const t = useMemo(() => {
    const lang = messages[locale] || messages.es;

    return (key: string, defaultValue?: string): string => {
      const keys = key.split(".");
      let value: any = lang;

      for (const k of keys) {
        value = value?.[k];
      }

      return value || defaultValue || key;
    };
  }, [locale]);

  return { t, locale };
}
