import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProjectForm } from "@/components/ProjectForm";
import { AnimatedPage } from "@/components/AnimatedPage";

interface EditProjectPageProps {
  params: Promise<{ id: string; locale: string }>;
}

export default async function EditProjectPage({ params }: Readonly<EditProjectPageProps>) {
  const { id, locale } = await params;
  
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: project, error } = await supabase
    .from("projects")
    .select("id, title, description, image_url, user_id, created_at, due_date")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error || !project) {
    notFound();
  }

  return (
    <AnimatedPage>
      <div className="flex flex-col gap-6">
        <Link
          href={`/${locale}/dashboard/projects`}
          className="flex items-center gap-2 w-fit text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
        >
          ← Volver a proyectos
        </Link>
        
        <ProjectForm
          userId={user.id}
          locale={locale}
          initial={{
            id: project.id,
            title: project.title,
            description: project.description ?? "",
            image_url: project.image_url ?? "",
            due_date: (project as { due_date: string }).due_date,
          }}
        />
      </div>
    </AnimatedPage>
  );
}
