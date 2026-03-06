import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DashboardNav } from "@/components/DashboardNav";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <DashboardNav userEmail={user.email || ""} />
      <main className="mx-auto max-w-4xl px-4 py-8">
        {/* animate page transitions */}
        {children}
      </main>
    </div>
  );
}
