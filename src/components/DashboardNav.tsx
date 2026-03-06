"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

interface DashboardNavProps {
  userEmail: string;
}

export function DashboardNav({ userEmail }: DashboardNavProps) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname?.startsWith("/en") ? "en" : "es";

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.refresh();
    router.push(`/${locale}/login`);
  }

  return (
    <header className="border-b border-zinc-200 bg-white transition-colors">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-6">
          <Link
            href={`/${locale}/dashboard`}
            className="text-lg font-semibold text-zinc-900"
          >
            Dashboard
          </Link>
          <Link
            href={`/${locale}/dashboard/projects`}
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            Proyectos
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-zinc-500" title={userEmail}>
            {userEmail.length > 28 ? `${userEmail.slice(0, 25)}…` : userEmail}
          </span>

          <LanguageSwitcher />

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            Cerrar sesion
          </button>
        </div>
      </nav>
    </header>
  );
}
