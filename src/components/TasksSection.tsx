"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { createTask, updateTask, deleteTask } from "@/lib/tasks";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { toast } from "react-hot-toast";
import type { Task } from "@/types";

interface TasksSectionProps {
  projectId: string;
  initialTasks: Task[];
}

export function TasksSection({ projectId, initialTasks }: TasksSectionProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAddTask(e: React.FormEvent) {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    setLoading(true);
    const supabase = createClient();
    
    // Get current user
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      toast.error("Usuario no autenticado");
      setLoading(false);
      return;
    }

    const { data, error } = await createTask(supabase, {
      project_id: projectId,
      user_id: user.id,
      title: newTaskTitle.trim(),
      description: "",
      completed: false,
    });

    if (error) {
      const msg = error instanceof Error ? error.message : String(error);
      toast.error("Error al crear tarea: " + msg);
    } else if (data) {
      setTasks([data, ...tasks]);
      setNewTaskTitle("");
      toast.success("Tarea creada");
    }
    setLoading(false);
  }

  async function handleToggleComplete(task: Task) {
    const supabase = createClient();
    const { data, error } = await updateTask(supabase, task.id, {
      completed: !task.completed,
    });

    if (error) {
      const msg = error instanceof Error ? error.message : String(error);
      toast.error("Error al actualizar: " + msg);
    } else if (data) {
      setTasks(tasks.map(t => t.id === task.id ? data : t));
    }
  }

  async function handleDeleteTask(id: string) {
    if (!confirm("¿Eliminar esta tarea?")) return;

    const supabase = createClient();
    const { error } = await deleteTask(supabase, id);

    if (error) {
      const msg = error instanceof Error ? error.message : String(error);
      toast.error("Error al eliminar: " + msg);
    } else {
      setTasks(tasks.filter(t => t.id !== id));
      toast.success("Tarea eliminada");
    }
  }

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold text-zinc-900 mb-4">Tareas</h3>

      {/* Add new task */}
      <form onSubmit={handleAddTask} className="mb-6 flex gap-2">
        <input
          type="text"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          placeholder="Nueva tarea..."
          className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !newTaskTitle.trim()}
          className="rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-700 disabled:opacity-50"
        >
          {loading ? <LoadingSpinner className="h-4 w-4" /> : "Agregar"}
        </button>
      </form>

      {/* Tasks list */}
      <div className="space-y-2">
        {tasks.length === 0 ? (
          <p className="text-zinc-500 text-sm">No hay tareas aún. Agrega una arriba.</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-3"
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleComplete(task)}
                className="h-4 w-4 text-purple-600 focus:ring-purple-500"
              />
              <span
                className={`flex-1 text-sm ${
                  task.completed ? "line-through text-zinc-500" : "text-zinc-900"
                }`}
              >
                {task.title}
              </span>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="text-red-600 hover:text-red-800"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}