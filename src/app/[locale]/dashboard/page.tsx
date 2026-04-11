import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
export const dynamic = 'force-dynamic';
import { fetchUserProjects } from "@/lib/projects";
import { AnimatedPage } from "@/components/AnimatedPage";
import { ProjectsCalendar } from "@/components/ProjectsCalendar";
import { AnalyticsCharts } from "@/components/AnalyticsCharts";

export default async function DashboardPage(props: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await props.params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data: projects = [] } = await fetchUserProjects(supabase, user.id);
  const recent = (projects || []).slice(0, 3);

  return (
    <AnimatedPage>
      <div className="space-y-8">
        {/* header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black">
              Bienvenido, {user.email?.split("@")[0] || "Usuario"}
            </h1>
            <p className="text-zinc-600">
              Aquí tienes un resumen de tus proyectos más recientes.
            </p>
          </div>
          <Link
            href={`/${locale}/dashboard/projects/new`}
            className="rounded-full bg-purple-600 px-6 py-2 text-sm font-semibold text-white hover:bg-purple-700 transition-colors"
          >
            Nuevo proyecto
          </Link>
        </div>

        {/* stats cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow transition-colors">
            <h2 className="text-sm font-medium text-zinc-500">
              Total proyectos
            </h2>
            <p className="mt-1 text-2xl font-semibold text-black">
              {(projects || []).length}
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow transition-colors">
            <h2 className="text-sm font-medium text-zinc-500">
              Proyectos recientes
            </h2>
            <p className="mt-1 text-2xl font-semibold text-black">
              {recent.length}
            </p>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow transition-colors">
            <h2 className="text-sm font-medium text-zinc-500">
              Acción rápida
            </h2>
            <Link
              href={`/${locale}/dashboard/projects`}
              className="mt-1 inline-block text-purple-600 hover:underline"
            >
              Ver todos
            </Link>
          </div>
        </div>

        {/* recent list */}
        {recent.length > 0 && (
          <div>
            <h3 className="text-xl font-semibold text-black">
              Proyectos recientes
            </h3>
            <ul className="mt-2 space-y-2">
              {recent.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-2 shadow transition-colors"
                >
                  <span className="text-sm text-zinc-800">
                    {p.title}
                  </span>
                  <Link
                    href={`/${locale}/dashboard/projects/${p.id}/edit`}
                    className="text-sm text-purple-600 hover:underline"
                  >
                    Editar
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* calendar */}
        <ProjectsCalendar projects={projects || []} />

        {/* analytics */}
        <AnalyticsCharts projects={projects || []} />
      </div>
    </AnimatedPage>
  );
}
