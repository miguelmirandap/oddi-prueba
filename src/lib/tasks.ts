import { SupabaseClient } from "@supabase/supabase-js";
import type { Task } from "@/types";

export async function fetchProjectTasks(supabase: SupabaseClient, projectId: string): Promise<{ data: Task[] | null; error: unknown }> {
  const { data, error } = await supabase
    .from("tasks")
    .select("*")
    .eq("project_id", projectId)
    .order("created_at", { ascending: false });

  return { data, error };
}

export async function createTask(
  supabase: SupabaseClient,
  task: Omit<Task, "id" | "created_at" | "updated_at">
): Promise<{ data: Task | null; error: unknown }> {
  const { data, error } = await supabase
    .from("tasks")
    .insert(task)
    .select()
    .single();

  return { data, error };
}

export async function updateTask(
  supabase: SupabaseClient,
  id: string,
  updates: Partial<Pick<Task, "title" | "description" | "completed">>
): Promise<{ data: Task | null; error: unknown }> {
  const { data, error } = await supabase
    .from("tasks")
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  return { data, error };
}

export async function deleteTask(supabase: SupabaseClient, id: string): Promise<{ error: unknown }> {
  const { error } = await supabase.from("tasks").delete().eq("id", id);
  return { error };
}