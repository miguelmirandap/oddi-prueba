"use client";

import { Suspense } from "react";
import { RegisterForm } from "@/components/RegisterForm";
import { LoadingSpinner } from "@/components/LoadingSpinner";

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-zinc-50">
          <LoadingSpinner className="h-8 w-8" />
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
