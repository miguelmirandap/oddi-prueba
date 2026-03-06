import type { SupabaseClient } from "@supabase/supabase-js";
import type { Project, ProjectInsert, ProjectUpdate, Task, TaskInsert, TaskUpdate } from "@/types";

const PROJECTS_TABLE = "projects";

const COLUMNS = "id, title, description, image_url, user_id, created_at";

export async function fetchUserProjects(
  supabase: SupabaseClient,
  userId: string
): Promise<{ data: Project[] | null; error: Error | null }> {
  const { data, error } = await supabase
    .from(PROJECTS_TABLE)
    .select(COLUMNS)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  return { data: data as Project[] | null, error: error as Error | null };
}

export async function createProject(
  supabase: SupabaseClient,
  row: ProjectInsert
): Promise<{ data: Project | null; error: Error | null }> {
  const { data, error } = await supabase.from(PROJECTS_TABLE).insert(row).select(COLUMNS).single();
  return { data: data as Project | null, error: error as Error | null };
}


export async function updateProject(
  supabase: SupabaseClient,
  id: string,
  row: ProjectUpdate
): Promise<{ data: Project | null; error: Error | null }> {
  const { data, error } = await supabase
    .from(PROJECTS_TABLE)
    .update(row)
    .eq("id", id)
    .select(COLUMNS)
    .single();
  return { data: data as Project | null, error: error as Error | null };
}


export async function deleteProject(
  supabase: SupabaseClient,
  id: string
): Promise<{ error: Error | null }> {
  const { error } = await supabase.from(PROJECTS_TABLE).delete().eq("id", id);
  return { error: error as Error | null };
}

// ========== TASKS FUNCTIONS ==========

const TASKS_TABLE = "tasks";
const TASK_COLUMNS = "id, title, description, completed, project_id, user_id, created_at";

export async function fetchProjectTasks(
  supabase: SupabaseClient,
  projectId: string
): Promise<{ data: Task[] | null; error: Error | null }> {
  const { data, error } = await supabase
    .from(TASKS_TABLE)
    .select(TASK_COLUMNS)
    .eq("project_id", projectId)
    .order("created_at", { ascending: false });
  return { data: data as Task[] | null, error: error as Error | null };
}

export async function createTask(
  supabase: SupabaseClient,
  row: TaskInsert
): Promise<{ data: Task | null; error: Error | null }> {
  const { data, error } = await supabase.from(TASKS_TABLE).insert(row).select(TASK_COLUMNS).single();
  return { data: data as Task | null, error: error as Error | null };
}

export async function updateTask(
  supabase: SupabaseClient,
  id: string,
  row: TaskUpdate
): Promise<{ data: Task | null; error: Error | null }> {
  const { data, error } = await supabase
    .from(TASKS_TABLE)
    .update(row)
    .eq("id", id)
    .select(TASK_COLUMNS)
    .single();
  return { data: data as Task | null, error: error as Error | null };
}

export async function deleteTask(
  supabase: SupabaseClient,
  id: string
): Promise<{ error: Error | null }> {
  const { error } = await supabase.from(TASKS_TABLE).delete().eq("id", id);
  return { error: error as Error | null };
}
