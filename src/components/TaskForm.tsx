"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { createTask, updateTask } from "@/lib/projects";
import type { Task, TaskInsert } from "@/types";

interface TaskFormProps {
  projectId: string;
  userId: string;
  initial?: Task;
  onTaskSaved?: (task: Task) => void;
}

export function TaskForm({ projectId, userId, initial, onTaskSaved }: TaskFormProps) {
  const [title, setTitle] = useState(initial?.title || "");
  const [description, setDescription] = useState(initial?.description || "");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError("El título es obligatorio");
      return;
    }

    setIsLoading(true);
    try {
      if (initial?.id) {
        // Update
        const { data, error: updateError } = await updateTask(supabase, initial.id, {
          title: title.trim(),
          description: description.trim() || null,
        });
        if (updateError) {
          setError(updateError.message);
        } else if (data) {
          onTaskSaved?.(data);
          setTitle("");
          setDescription("");
        }
      } else {
        // Create
        const newTask: TaskInsert = {
          title: title.trim(),
          description: description.trim() || null,
          completed: false,
          project_id: projectId,
          user_id: userId,
        };
        const { data, error: createError } = await createTask(supabase, newTask);
        if (createError) {
          setError(createError.message);
        } else if (data) {
          onTaskSaved?.(data);
          setTitle("");
          setDescription("");
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-lg border border-zinc-200 bg-white p-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-zinc-700">
          Título de la tarea
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Revisar diseño"
          className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          disabled={isLoading}
        />
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-zinc-700">
          Descripción (opcional)
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe los detalles de la tarea..."
          rows={3}
          className="mt-1 block w-full rounded-lg border border-zinc-300 px-3 py-2 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
          disabled={isLoading}
        />
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:opacity-50 transition-colors"
      >
        {isLoading
          ? initial?.id
            ? "Actualizando..."
            : "Creando..."
          : initial?.id
            ? "Actualizar tarea"
            : "Crear tarea"}
      </button>
    </form>
  );
}
