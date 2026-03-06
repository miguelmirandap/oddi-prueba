"use client";

import { Suspense } from "react";
import { LoginForm } from "@/components/LoginForm";
import { LoadingSpinner } from "@/components/LoadingSpinner";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zinc-50">
          <LoadingSpinner className="h-8 w-8" />
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
