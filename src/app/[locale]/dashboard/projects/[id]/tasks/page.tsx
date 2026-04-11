import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { fetchProjectTasks } from "@/lib/projects";
import { notFound } from "next/navigation";
import { AnimatedPage } from "@/components/AnimatedPage";
import { TaskForm } from "@/components/TaskForm";
import { TasksList } from "@/components/TasksList";

interface TasksPageProps {
  params: Promise<{ id: string; locale: string }>;
}

export default async function TasksPage({ params }: Readonly<TasksPageProps>) {
  const { id, locale } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  // Verify user owns this project
  const { data: project, error: projectError } = await supabase
    .from("projects")
    .select("id, title, user_id")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (projectError || !project) {
    notFound();
  }

  // Fetch tasks
  const { data: tasks, error: tasksError } = await fetchProjectTasks(supabase, id);

  return (
    <AnimatedPage>
      <div className="flex flex-col gap-6">
        <Link
          href={`/${locale}/dashboard/projects/${id}/edit`}
          className="flex items-center gap-2 w-fit text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
        >
          ← Volver al proyecto
        </Link>

        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-black">
            Tareas de &quot;{project.title}&quot;
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Organiza y controla las tareas de tu proyecto
          </p>
        </div>

        {tasksError && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-800">
            Error al cargar tareas: {tasksError.message}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <h2 className="mb-4 text-lg font-semibold text-black">
              Nueva tarea
            </h2>
            <TaskForm projectId={id} userId={user.id} />
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-4 text-lg font-semibold text-black">
              Tareas del proyecto
            </h2>
            <TasksList tasks={tasks || []} />
          </div>
        </div>
      </div>
    </AnimatedPage>
  );
}
