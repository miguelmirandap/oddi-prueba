import Link from "next/link";
import { redirect } from "next/navigation";
export const dynamic = 'force-dynamic';
import { createClient } from "@/lib/supabase/server";
import ParticlesBackground from "@/components/ParticlesBackground";
import { LandingContent } from "@/components/LandingContent";

export default async function LandingPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white to-gray-50">
      <ParticlesBackground />
      <div className="relative z-10 mx-auto max-w-5xl px-4 py-12 sm:py-20">
        <LandingContent />
      </div>
    </div>
  );
}
