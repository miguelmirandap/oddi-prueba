import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ProjectForm } from "@/components/ProjectForm";
import { AnimatedPage } from "@/components/AnimatedPage";

export default async function NewProjectPage(props: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await props.params;
  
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
        <Link
          href={`/${locale}/dashboard/projects`}
          className="flex items-center gap-2 w-fit text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
        >
          ← Volver a proyectos
        </Link>
        
        <ProjectForm userId={user.id} locale={locale} />
      </div>
    </AnimatedPage>
  );
}
