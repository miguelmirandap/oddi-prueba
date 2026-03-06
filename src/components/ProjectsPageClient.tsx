"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatedPage } from "@/components/AnimatedPage";
import { ProjectsList } from "@/components/ProjectsList";
import { SearchAndFilters } from "@/components/SearchAndFilters";
import type { Project } from "@/types";

interface ProjectsPageClientProps {
  projects: Project[];
  locale?: string;
}

export function ProjectsPageClient({ projects, locale = "es" }: ProjectsPageClientProps) {
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);

  return (
    <AnimatedPage>
      <div className="flex flex-col gap-6">
        <Link
          href={`/${locale}/dashboard`}
          className="flex items-center gap-2 w-fit text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
        >
          ← Volver al dashboard
        </Link>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-black">
              Proyectos
            </h1>
            <p className="text-sm text-zinc-600">
              Tienes {filteredProjects.length} proyecto{filteredProjects.length !== 1 ? "s" : ""} {filteredProjects.length !== projects.length ? `(filtrado de ${projects.length})` : ""}.
            </p>
          </div>
          <Link
            href={`/${locale}/dashboard/projects/new`}
            className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700"
          >
            Nuevo proyecto
          </Link>
        </div>

        {projects.length > 0 && (
          <SearchAndFilters projects={projects} onFilteredProjects={setFilteredProjects} />
        )}

        {filteredProjects.length === 0 ? (
          <p className="text-zinc-600">
            {projects.length === 0
              ? "No tienes proyectos. Crea uno desde el botón superior."
              : "No hay proyectos que coincidan con tu búsqueda."}
          </p>
        ) : (
          <ProjectsList projects={filteredProjects} />
        )}
      </div>
    </AnimatedPage>
  );
}