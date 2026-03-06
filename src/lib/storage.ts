import type { SupabaseClient } from "@supabase/supabase-js";

const BUCKET = "project-images";

export async function uploadProjectImage(
  supabase: SupabaseClient,
  file: File,
  projectId: string
): Promise<{ url: string | null; error: Error | null }> {
  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `${projectId}/${Date.now()}.${ext}`;

  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    cacheControl: "3600",
    upsert: true,
  });

  if (error) {
    return { url: null, error: error as Error };
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(BUCKET).getPublicUrl(path);
  return { url: publicUrl, error: null };
}
