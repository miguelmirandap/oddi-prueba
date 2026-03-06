"use client";

import { useState, useMemo } from "react";
import type { Project } from "@/types";

interface SearchAndFiltersProps {
  projects: Project[];
  onFilteredProjects: (filtered: Project[]) => void;
}

export function SearchAndFilters({ projects, onFilteredProjects }: SearchAndFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "with-image" | "without-image">("all");

  const filteredProjects = useMemo(() => {
    let filtered = projects;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          (p.description && p.description.toLowerCase().includes(query))
      );
    }

    if (filter === "with-image") {
      filtered = filtered.filter((p) => p.image_url);
    } else if (filter === "without-image") {
      filtered = filtered.filter((p) => !p.image_url);
    }

    return filtered;
  }, [projects, searchQuery, filter]);

  useMemo(() => {
    onFilteredProjects(filteredProjects);
  }, [filteredProjects, onFilteredProjects]);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      {/* Search */}
      <div className="flex-1 max-w-md">
        <input
          type="text"
          placeholder="Buscar proyectos..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as typeof filter)}
          className="rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="all">Todos</option>
          <option value="with-image">Con imagen</option>
          <option value="without-image">Sin imagen</option>
        </select>
      </div>
    </div>
  );
}