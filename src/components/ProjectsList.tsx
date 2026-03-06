"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useState, useMemo } from "react";
import type { Project } from "@/types";
import { createClient } from "@/lib/supabase/client";
import { deleteProject } from "@/lib/projects";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { toast } from "react-hot-toast";

interface ProjectsListProps {
  projects: Project[];
}

import { motion } from "framer-motion";
import { ProjectSkeleton } from "./ProjectSkeleton";

export function ProjectsList({ projects }: ProjectsListProps) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useMemo(() => {
    return pathname?.startsWith("/en") ? "en" : "es";
  }, [pathname]);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function handleDelete(id: string) {
    if (!confirm("¿Eliminar este proyecto?")) return;
    setDeletingId(id);
    const supabase = createClient();
    const { error } = await deleteProject(supabase, id);
    setDeletingId(null);
    if (error) {
      toast.error("Error al eliminar: " + error.message);
    } else {
      toast.success("Proyecto eliminado");
      router.refresh();
    }
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {projects.map((p) => (
        <motion.li
          key={p.id}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white"
        >
          <div className="relative aspect-video bg-zinc-100">
            {p.image_url ? (
              <Image
                src={p.image_url}
                alt={p.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 50vw"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-zinc-400">
                Sin imagen
              </div>
            )}
          </div>
          <div className="flex flex-1 flex-col gap-2 p-4">
            <h2 className="font-semibold text-zinc-900">
              {p.title}
            </h2>
            {p.description && (
              <p className="line-clamp-2 text-sm text-zinc-600">
                {p.description}
              </p>
            )}
            <div className="mt-auto flex gap-2 pt-2">
              <Link
                href={`/${locale}/dashboard/projects/${p.id}/edit`}
                className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
              >
                Editar
              </Link>
              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                disabled={deletingId === p.id}
                className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-50"
              >
                {deletingId === p.id ? (
                  <LoadingSpinner className="inline-block h-4 w-4" />
                ) : (
                  "Eliminar"
                )}
              </button>
            </div>
          </div>
        </motion.li>
      ))}
    </ul>
  );
}
