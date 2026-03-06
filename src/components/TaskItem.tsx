"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { updateTask, deleteTask } from "@/lib/projects";
import type { Task } from "@/types";

interface TaskItemProps {
  task: Task;
  onTaskUpdate?: (updatedTask: Task) => void;
  onTaskDelete?: (taskId: string) => void;
}

export function TaskItem({ task, onTaskUpdate, onTaskDelete }: TaskItemProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const supabase = createClient();

  const handleToggleComplete = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await updateTask(supabase, task.id, {
        completed: !task.completed,
      });
      if (!error && data) {
        onTaskUpdate?.(data);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("¿Eliminar esta tarea?")) return;
    setIsDeleting(true);
    try {
      const { error } = await deleteTask(supabase, task.id);
      if (!error) {
        onTaskDelete?.(task.id);
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className={`flex items-start gap-3 rounded-lg border border-zinc-200 bg-white p-4 transition-opacity ${
        task.completed ? "opacity-60" : ""
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleToggleComplete}
        disabled={isLoading}
        className="mt-1 h-4 w-4 cursor-pointer rounded border-zinc-300 accent-purple-600"
      />
      
      <div className="flex-1 min-w-0">
        <p
          className={`font-medium text-zinc-900 ${
            task.completed ? "line-through text-zinc-500" : ""
          }`}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="mt-1 text-sm text-zinc-600 line-clamp-2">
            {task.description}
          </p>
        )}
      </div>

      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="text-sm text-red-600 hover:text-red-700 transition-colors disabled:opacity-50"
      >
        Eliminar
      </button>
    </div>
  );
}
