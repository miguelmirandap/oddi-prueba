"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { createProject, updateProject } from "@/lib/projects";
import { uploadProjectImage } from "@/lib/storage";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { toast } from "react-hot-toast";

interface ProjectFormProps {
  userId: string;
  locale?: string;
  initial?: {
    id: string;
    title: string;
    description: string;
    image_url: string;
    due_date?: string | null;
  };
}

export function ProjectForm({ userId, locale = "es", initial }: ProjectFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [dueDate, setDueDate] = useState(initial?.due_date ?? "");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(initial?.image_url ?? null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isEdit = Boolean(initial);

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (!title.trim()) {
        setError("El título es obligatorio");
        toast.error("El título es obligatorio");
        setLoading(false);
        return;
      }

      const supabase = createClient();

      if (isEdit && initial) {
        let imageUrl = initial.image_url;
        if (imageFile) {
          const { url, error: uploadError } = await uploadProjectImage(
            supabase,
            imageFile,
            initial.id
          );
          if (uploadError) {
            const msg = "Error al subir la imagen: " + uploadError.message;
            setError(msg);
            toast.error(msg);
            setLoading(false);
            return;
          }
          imageUrl = url ?? imageUrl;
        }
        const updateData: any = {
          title: title.trim(),
          description: description.trim() || null,
          image_url: imageUrl || null,
        };
        if (dueDate) updateData.due_date = dueDate;
        
        const { data, error: updateError } = await updateProject(supabase, initial.id, updateData);
        if (updateError) {
          setError(updateError.message);
          toast.error(updateError.message);
          setLoading(false);
          return;
        }
        toast.success("Proyecto actualizado");
        router.push(`/${locale}/dashboard/projects`);
        router.refresh();
      } else {
        const createData: any = {
          title: title.trim(),
          description: description.trim() || null,
          image_url: null,
          user_id: userId,
        };
        if (dueDate) createData.due_date = dueDate;
        
        const { data: newProject, error: createError } = await createProject(supabase, createData);
        if (createError || !newProject) {
          const msg = createError?.message ?? "Error al crear el proyecto";
          setError(msg);
          toast.error(msg);
          setLoading(false);
          return;
        }
        let imageUrl: string | null = null;
        if (imageFile) {
          const { url, error: uploadError } = await uploadProjectImage(
            supabase,
            imageFile,
            newProject.id
          );
          if (!uploadError && url) {
            imageUrl = url;
            await updateProject(supabase, newProject.id, { image_url: url });
          }
        }
        toast.success("Proyecto creado");
        router.push(`/${locale}/dashboard/projects`);
        router.refresh();
      }
    } catch (err) {
      setError("Error inesperado. Inténtalo de nuevo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-xl flex-col gap-4">
      <div>
        <label
          htmlFor="title"
          className="mb-1.5 block text-sm font-medium text-zinc-900"
        >
          Título *
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-base"
          disabled={loading}
        />
      </div>
      <div>
        <label
          htmlFor="description"
          className="mb-1.5 block text-sm font-medium text-zinc-900"
        >
          Descripción
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="input-base resize-y"
          disabled={loading}
        />
      </div>
      <div>
        <label
          htmlFor="dueDate"
          className="mb-1.5 block text-sm font-medium text-zinc-900"
        >
          Fecha del proyecto
        </label>
        <input
          id="dueDate"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="input-base"
          disabled={loading}
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-900">
          Imagen
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={onFileChange}
          className="block w-full text-sm text-zinc-600 file:mr-4 file:rounded-lg file:border-0 file:bg-zinc-100 file:px-4 file:py-2 file:text-sm file:font-medium"
          disabled={loading}
        />
        {imagePreview && (
          <div className="relative mt-2 aspect-video w-full max-w-sm overflow-hidden rounded-lg bg-zinc-100">
            <Image
              src={imagePreview}
              alt="Vista previa"
              fill
              className="object-cover"
              unoptimized={imagePreview.startsWith("blob:")}
            />
          </div>
        )}
      </div>
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      <div className="flex gap-3 mt-2">
        <button type="submit" disabled={loading} className="btn-primary flex flex-1 gap-2">
          {loading ? (
            <>
              <LoadingSpinner className="h-4 w-4" />
              {isEdit ? "Guardando…" : "Creando…"}
            </>
          ) : isEdit ? (
            "Guardar cambios"
          ) : (
            "Crear proyecto"
          )}
        </button>
        {isEdit && initial && (
          <a
            href={`/${locale}/dashboard/projects/${initial.id}/tasks`}
            className="px-4 py-2 rounded-lg border border-zinc-300 bg-white text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
          >
            Ver tareas →
          </a>
        )}
      </div>
    </form>
  );
}
