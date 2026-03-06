"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import type { Project } from "@/types";

interface AnalyticsChartsProps {
  projects: Project[];
}

const COLORS = ["#8b5cf6", "#06b6d4", "#10b981", "#f59e0b"];

export function AnalyticsCharts({ projects }: AnalyticsChartsProps) {
  const projectsByMonth = projects.reduce((acc, project) => {
    const month = new Date(project.created_at).toLocaleDateString("es-ES", { month: "short", year: "numeric" });
    acc[month] = (acc[month] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const monthlyData = Object.entries(projectsByMonth).map(([month, count]) => ({
    month,
    projects: count,
  }));

  const withImages = projects.filter(p => p.image_url).length;
  const withoutImages = projects.length - withImages;
  const imageData = [
    { name: "Con imagen", value: withImages },
    { name: "Sin imagen", value: withoutImages },
  ];

  return (
    <div className="space-y-8">
      <h3 className="text-lg font-semibold text-black">Analytics de Proyectos</h3>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Monthly chart */}
        <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow">
          <h4 className="mb-4 font-medium text-black">Proyectos por mes</h4>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="projects" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Image distribution */}
        <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow">
          <h4 className="mb-4 font-medium text-black">Distribución de imágenes</h4>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={imageData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
              >
                {imageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow text-center">
          <div className="text-2xl font-bold text-purple-600">{projects.length}</div>
          <div className="text-sm text-zinc-600">Total proyectos</div>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow text-center">
          <div className="text-2xl font-bold text-blue-600">{withImages}</div>
          <div className="text-sm text-zinc-600">Con imagen</div>
        </div>
        <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow text-center">
          <div className="text-2xl font-bold text-green-600">{withoutImages}</div>
          <div className="text-sm text-zinc-600">Sin imagen</div>
        </div>
      </div>
    </div>
  );
}