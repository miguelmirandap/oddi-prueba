"use client";

import { useState } from "react";
import { TaskItem } from "@/components/TaskItem";
import type { Task } from "@/types";

interface TasksListProps {
  tasks: Task[];
  onTasksChange?: (tasks: Task[]) => void;
}

export function TasksList({ tasks: initialTasks, onTasksChange }: TasksListProps) {
  const [tasks, setTasks] = useState(initialTasks);

  const handleTaskUpdate = (updatedTask: Task) => {
    const newTasks = tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t));
    setTasks(newTasks);
    onTasksChange?.(newTasks);
  };

  const handleTaskDelete = (taskId: string) => {
    const newTasks = tasks.filter((t) => t.id !== taskId);
    setTasks(newTasks);
    onTasksChange?.(newTasks);
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const progressClass =
    tasks.length === 0
      ? "w-0"
      : completedCount / tasks.length >= 1
        ? "w-full"
        : completedCount / tasks.length >= 0.75
          ? "w-3/4"
          : completedCount / tasks.length >= 0.5
            ? "w-1/2"
            : completedCount / tasks.length >= 0.25
              ? "w-1/4"
              : "w-0";

  return (
    <div className="space-y-4">
      {tasks.length > 0 && (
        <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-4 py-3">
          <span className="text-sm font-medium text-zinc-700">
            {completedCount} de {tasks.length} completadas
          </span>
          <div className="h-2 w-32 overflow-hidden rounded-full bg-zinc-200">
            <div className={`h-full bg-purple-600 transition-all ${progressClass}`} />
          </div>
        </div>
      )}

      {tasks.length === 0 ? (
        <p className="text-center text-zinc-600 py-8">
          No hay tareas aún. ¡Crea una para comenzar!
        </p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task.id}>
              <TaskItem
                task={task}
                onTaskUpdate={handleTaskUpdate}
                onTaskDelete={handleTaskDelete}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
