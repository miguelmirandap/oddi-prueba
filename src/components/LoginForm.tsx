"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { toast } from "react-hot-toast";

interface AuthMessages {
  auth: {
    signin: string;
    email: string;
    password: string;
    submitSignIn: string;
    haveAccount: string;
    emailRequired: string;
    passwordRequired: string;
    signinSuccess: string;
  };
}

export function LoginForm() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname?.startsWith("/en") ? "en" : "es";
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? `/${locale}/dashboard`;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<AuthMessages | null>(null);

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

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!email.trim()) {
        const msg = messages?.auth.emailRequired || "Email required";
        setError(msg);
        toast.error(msg);
        setLoading(false);
        return;
      }
      if (!password) {
        const msg = messages?.auth.passwordRequired || "Password required";
        setError(msg);
        toast.error(msg);
        setLoading(false);
        return;
      }

      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        const msg = authError.message ?? "Error logging in";
        setError(msg);
        toast.error(msg);
        setLoading(false);
        return;
      }

      if (data.user) {
        router.push(redirectTo);
        router.refresh();
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unexpected error";
      setError(message);
      toast.error(message);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  if (!messages) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50">
        <LoadingSpinner className="h-8 w-8" />
      </div>
    );
  }

  const t = messages.auth;

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition-colors">
        <h1 className="mb-6 text-2xl font-semibold tracking-tight text-black">
          {t.signin}
        </h1>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-zinc-700"
            >
              {t.email}
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              autoComplete="email"
              className="input-base"
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-zinc-700"
            >
              {t.password}
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              className="input-base"
              disabled={loading}
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-2 flex h-12 w-full items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <LoadingSpinner className="h-4 w-4" />
                {t.signinSuccess}
              </>
            ) : (
              t.submitSignIn
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600">
          {t.haveAccount === "¿Ya tienes cuenta?" ? "¿No tienes cuenta? " : "Don't have an account? "}
          <Link
            href={`/${locale}/register`}
            className="font-medium text-zinc-950 hover:underline"
          >
            {locale === "es" ? "Regístrate" : "Sign Up"}
          </Link>
        </p>
      </main>
    </div>
  );
}
