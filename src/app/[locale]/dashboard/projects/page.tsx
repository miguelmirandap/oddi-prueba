import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { fetchUserProjects } from "@/lib/projects";
import { ProjectsPageClient } from "@/components/ProjectsPageClient";

export default async function ProjectsPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data: projects, error } = await fetchUserProjects(supabase, user.id);

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
        Error al cargar proyectos: {error.message}
      </div>
    );
  }

  // Simulate loading for demo (remove in production)
  await new Promise(resolve => setTimeout(resolve, 1000));

  return (
    <ProjectsPageClient projects={projects || []} locale={locale} />
  );
}
