"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { toast } from "react-hot-toast";

interface AuthMessages {
  auth: {
    signup: string;
    email: string;
    password: string;
    minChars: string;
    submitRegister: string;
    noAccount: string;
    registerSuccess: string;
    emailRequired: string;
    passwordRequired: string;
  };
}

export function RegisterForm() {
  const router = useRouter();
  const pathname = usePathname();
  const locale = pathname?.startsWith("/en") ? "en" : "es";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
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

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setLoading(true);

    try {
      if (!email.trim()) {
        const msg = messages?.auth.emailRequired || "Email required";
        setError(msg);
        toast.error(msg);
        setLoading(false);
        return;
      }
      if (password.length < 6) {
        const msg = messages?.auth.minChars || "Password must be at least 6 characters";
        setError(msg);
        toast.error(msg);
        setLoading(false);
        return;
      }

      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });

      if (authError) {
        const msg = authError.message ?? "Error registering";
        setError(msg);
        toast.error(msg);
        setLoading(false);
        return;
      }

      if (data.user) {
        setSuccess(true);
        router.refresh();
        router.push(`/${locale}/dashboard`);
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
          {t.signup}
        </h1>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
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
              {t.password} ({t.minChars})
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
              className="input-base"
              disabled={loading}
            />
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}
          {success && (
            <p className="text-sm text-green-600">
              {locale === "es" ? "Cuenta creada. Redirigiendo..." : "Account created. Redirecting..."}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary mt-2 flex h-12 w-full items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <LoadingSpinner className="h-4 w-4" />
                {t.registerSuccess}
              </>
            ) : (
              t.submitRegister
            )}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600">
          {t.noAccount === "¿No tienes cuenta?" ? "¿Ya tienes cuenta? " : "Already have an account? "}
          <Link
            href={`/${locale}/login`}
            className="font-medium text-zinc-950 hover:underline"
          >
            {locale === "es" ? "Iniciar sesión" : "Sign In"}
          </Link>
        </p>
      </main>
    </div>
  );
}
