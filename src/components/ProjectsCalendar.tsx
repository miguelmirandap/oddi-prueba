"use client";

import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import type { Project } from "@/types";

interface ProjectsCalendarProps {
  projects: Project[];
}

export function ProjectsCalendar({ projects }: ProjectsCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const projectsByDate = projects.reduce((acc, p) => {
    if (p.due_date) {
      const dateStr = new Date(p.due_date).toDateString();
      if (!acc[dateStr]) {
        acc[dateStr] = [];
      }
      acc[dateStr].push(p);
    }
    return acc;
  }, {} as Record<string, Project[]>);

  const hasProjects = (date: Date) => {
    return !!projectsByDate[date.toDateString()];
  };

  const projectsOnDate = selectedDate ? projectsByDate[selectedDate.toDateString()] ?? [] : [];

  const dateDisplay = selectedDate 
    ? selectedDate.toLocaleDateString("es-ES", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    : null;

  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-lg font-semibold text-black">Calendario de Proyectos</h3>

      <style>{`
        .calendar-red .react-calendar__tile--active {
          background-color: #dc2626 !important;
          color: white !important;
        }
        .calendar-red .react-calendar__tile--active:hover {
          background-color: #b91c1c !important;
        }
        .has-projects-indicator {
          background-color: #fecaca !important;
          color: #991b1b !important;
          font-weight: bold !important;
        }
      `}

      </style>

      <div className="flex flex-col gap-4 lg:flex-row">
        <div className="flex-1">
          <div className="calendar-red w-full rounded-lg border border-zinc-200 bg-white p-4 shadow">
            <Calendar
              onChange={(value) => setSelectedDate(value as Date)}
              value={selectedDate}
              tileClassName={({ date }) =>
                hasProjects(date) 
                  ? "has-projects-indicator" 
                  : ""
              }
            />
          </div>
        </div>

        <div className="flex-1">
          {selectedDate ? (
            <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow">
              <h4 className="font-medium text-black mb-3">
                📅 {dateDisplay}
              </h4>
              {projectsOnDate.length > 0 ? (
                <ul className="space-y-3">
                  {projectsOnDate.map(p => (
                    <li 
                      key={p.id} 
                      className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm"
                    >
                      <div className="font-semibold text-red-900">📌 {p.title}</div>
                      {p.description && (
                        <div className="text-red-700 mt-1 text-xs">{p.description}</div>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-zinc-500">No hay proyectos en esta fecha.</p>
              )}
            </div>
          ) : (
            <div className="rounded-lg border border-zinc-200 bg-white p-4 shadow">
              <p className="text-sm text-zinc-500">Selecciona una fecha para ver proyectos pendientes.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}