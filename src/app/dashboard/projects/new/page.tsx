import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ProjectForm } from "@/components/ProjectForm";

import { AnimatedPage } from "@/components/AnimatedPage";

export default async function NewProjectPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  return (
    <AnimatedPage>
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard/projects"
            className="text-sm font-medium text-zinc-600 hover:text-zinc-900"
          >
            ← Volver a proyectos
          </Link>
        </div>
        
        <ProjectForm userId={user.id} />
      </div>
    </AnimatedPage>
  );
}
