"use client";

import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";

export function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const locale = pathname?.startsWith("/en") ? "en" : "es";

  const changeLanguage = (newLocale: string) => {
    const currentPath = pathname || "/es";
    const newPathname = currentPath.replace(/^\/(en|es)/, `/${newLocale}`);
    router.push(newPathname);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 transition-colors"
      >
        🌐 {locale === "es" ? "Espanol" : "English"}
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-48 rounded-lg border border-zinc-200 bg-white shadow-lg">
          <button
            onClick={() => changeLanguage("es")}
            className={`block w-full px-4 py-2 text-left text-sm ${
              locale === "es"
                ? "bg-purple-600 text-white"
                : "text-zinc-700 hover:bg-zinc-100"
            } transition-colors`}
          >
            ES Espanol
          </button>
          <button
            onClick={() => changeLanguage("en")}
            className={`block w-full border-t border-zinc-200 px-4 py-2 text-left text-sm ${
              locale === "en"
                ? "bg-purple-600 text-white"
                : "text-zinc-700 hover:bg-zinc-100"
            } transition-colors`}
          >
            EN English
          </button>
        </div>
      )}
    </div>
  );
}
