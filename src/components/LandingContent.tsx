"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface Messages {
  landing: {
    title: string;
    subtitle: string;
    login: string;
    register: string;
    projects: string;
    projectsDesc: string;
    tasks: string;
    tasksDesc: string;
    calendar: string;
    calendarDesc: string;
    analytics: string;
    analyticsDesc: string;
    security: string;
    securityDesc: string;
    multilang: string;
    multilingDesc: string;
    unlimited: string;
    infTasks: string;
    available24: string;
  };
}

export function LandingContent() {
  const pathname = usePathname();
  const locale = pathname?.startsWith("/en") ? "en" : "es";
  const [messages, setMessages] = useState<Messages | null>(null);

  useEffect(() => {
    const loadMessages = async () => {
      try {
        const msg = await import(`@/messages/${locale}.json`);
        setMessages(msg.default);
      } catch (error) {
        console.error("Failed to load messages:", error);
      }
    };

    loadMessages();
  }, [locale]);

  if (!messages) {
    return <div>Loading...</div>;
  }

  const t = messages.landing;

  return (
    <>
      <div className="mb-16 text-center">
        <h1 className="mb-4 text-4xl font-bold text-zinc-900 sm:text-5xl lg:text-6xl">
          {t.title}
        </h1>
        <p className="text-lg text-zinc-600">
          {t.subtitle}
        </p>
      </div>

      {/* Auth Buttons */}
      <div className="mb-16 flex flex-col gap-4 sm:flex-row sm:justify-center sm:gap-4">
        <Link
          href={`/${locale}/login`}
          className="rounded-full bg-purple-600 px-8 py-3 text-lg font-semibold text-white hover:bg-purple-700 transition-colors text-center"
        >
          {t.login}
        </Link>
        <Link
          href={`/${locale}/register`}
          className="rounded-full border-2 border-purple-600 px-8 py-3 text-lg font-semibold text-purple-600 hover:bg-purple-50 transition-colors text-center"
        >
          {t.register}
        </Link>
      </div>

      {/* Features Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mb-16">
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-3xl mb-2">📋</div>
          <h3 className="font-semibold text-zinc-900 mb-2">{t.projects}</h3>
          <p className="text-sm text-zinc-600">
            {t.projectsDesc}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-3xl mb-2">✅</div>
          <h3 className="font-semibold text-zinc-900 mb-2">{t.tasks}</h3>
          <p className="text-sm text-zinc-600">
            {t.tasksDesc}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-3xl mb-2">📅</div>
          <h3 className="font-semibold text-zinc-900 mb-2">{t.calendar}</h3>
          <p className="text-sm text-zinc-600">
            {t.calendarDesc}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-3xl mb-2">📊</div>
          <h3 className="font-semibold text-zinc-900 mb-2">{t.analytics}</h3>
          <p className="text-sm text-zinc-600">
            {t.analyticsDesc}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-3xl mb-2">🔒</div>
          <h3 className="font-semibold text-zinc-900 mb-2">{t.security}</h3>
          <p className="text-sm text-zinc-600">
            {t.securityDesc}
          </p>
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="text-3xl mb-2">🌐</div>
          <h3 className="font-semibold text-zinc-900 mb-2">{t.multilang}</h3>
          <p className="text-sm text-zinc-600">
            {t.multilingDesc}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-8 sm:grid-cols-3 text-center mb-16">
        <div>
          <div className="text-3xl font-bold text-purple-600">∞</div>
          <p className="mt-2 text-zinc-600">{t.unlimited}</p>
        </div>
        <div>
          <div className="text-3xl font-bold text-purple-600">∞</div>
          <p className="mt-2 text-zinc-600">{t.infTasks}</p>
        </div>
        <div>
          <div className="text-3xl font-bold text-purple-600">24/7</div>
          <p className="mt-2 text-zinc-600">{t.available24}</p>
        </div>
      </div>
    </>
  );
}
