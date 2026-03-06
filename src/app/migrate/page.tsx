/* eslint-disable @next/next/no-html-link-for-pages */
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { toast } from "react-hot-toast";

export default function MigratePage() {
  const [results, setResults] = useState<{ step: string; status: string; message?: string; error?: string; sql?: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const runMigration = async () => {
    setLoading(true);
    setResults([]);
    const supabase = createClient();

    const migrationResults = [];

    try {
      // Test connection
      const { error } = await supabase.from("projects").select("count").limit(1);
      if (error) {
        migrationResults.push({
          step: "Connection Test",
          status: "error",
          error: error.message
        });
      } else {
        migrationResults.push({
          step: "Connection Test",
          status: "success",
          message: "Connected to Supabase successfully"
        });
      }

      // Check if due_date column exists
      try {
        const { error: testError } = await supabase
          .from("projects")
          .select("due_date")
          .limit(1);

        if (testError && testError.message.includes("column")) {
          migrationResults.push({
            step: "Check due_date column",
            status: "warning",
            message: "due_date column does not exist. Please run this SQL in Supabase SQL Editor:",
            sql: "ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS due_date DATE;"
          });
        } else {
          migrationResults.push({
            step: "Check due_date column",
            status: "success",
            message: "due_date column exists"
          });
        }
      } catch (err) {
        migrationResults.push({
          step: "Check due_date column",
          status: "error",
          error: String(err)
        });
      }

      // Check if tasks table exists
      try {
        const { error: tasksError } = await supabase
          .from("tasks")
          .select("count")
          .limit(1);

        if (tasksError && tasksError.message.includes("relation")) {
          migrationResults.push({
            step: "Check tasks table",
            status: "warning",
            message: "tasks table does not exist. Please run this SQL in Supabase SQL Editor:",
            sql: `CREATE TABLE IF NOT EXISTS public.tasks (
              id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
              title TEXT NOT NULL,
              description TEXT,
              completed BOOLEAN NOT NULL DEFAULT false,
              project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
              user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
              created_at TIMESTAMPTZ NOT NULL DEFAULT now()
            );`
          });
        } else {
          migrationResults.push({
            step: "Check tasks table",
            status: "success",
            message: "tasks table exists"
          });
        }
      } catch (err) {
        migrationResults.push({
          step: "Check tasks table",
          status: "error",
          error: String(err)
        });
      }

      // Check RLS policies
      try {
        const { error: policiesError } = await supabase
          .from("projects")
          .select("*")
          .limit(1);

        if (policiesError) {
          migrationResults.push({
            step: "Check RLS policies",
            status: "warning",
            message: "RLS policies might need to be configured. Please ensure these policies exist:",
            sql: `-- Enable RLS
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;

-- Policy for projects
CREATE POLICY "Users can view own projects" ON public.projects
  FOR ALL USING (auth.uid() = user_id);

-- Policy for tasks (if table exists)
CREATE POLICY "Users can view own tasks" ON public.tasks
  FOR ALL USING (auth.uid() = user_id);`
          });
        } else {
          migrationResults.push({
            step: "Check RLS policies",
            status: "success",
            message: "RLS policies appear to be working"
          });
        }
      } catch (err) {
        migrationResults.push({
          step: "Check RLS policies",
          status: "error",
          error: String(err)
        });
      }

    } catch (err) {
      migrationResults.push({
        step: "General Error",
        status: "error",
        error: String(err)
      });
    }

    setResults(migrationResults);
    setLoading(false);

    // Show toast based on results
    const hasErrors = migrationResults.some(r => r.status === "error");
    const hasWarnings = migrationResults.some(r => r.status === "warning");

    if (hasErrors) {
      toast.error("Migration completed with errors");
    } else if (hasWarnings) {
      toast("⚠️ Migration completed with warnings - check SQL commands below");
    } else {
      toast.success("Migration check completed successfully");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold text-black">
          Database Migration Checker
        </h1>

        <div className="mb-6 rounded-lg border border-zinc-200 bg-white p-6 shadow">
          <p className="mb-4 text-zinc-600">
            This tool checks your Supabase database setup and provides SQL commands to run manually in the Supabase SQL Editor if needed.
          </p>

          <button
            onClick={runMigration}
            disabled={loading}
            className="rounded-lg bg-purple-600 px-4 py-2 text-white hover:bg-purple-700 disabled:opacity-50"
          >
            {loading ? "Checking..." : "Run Migration Check"}
          </button>
        </div>

        {results.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-black">Results:</h2>

            {results.map((result, index) => (
              <div
                key={index}
                className={`rounded-lg border p-4 ${
                  result.status === "success"
                    ? "border-green-200 bg-green-50"
                    : result.status === "warning"
                    ? "border-yellow-200 bg-yellow-50"
                    : "border-red-200 bg-red-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-block h-3 w-3 rounded-full ${
                      result.status === "success"
                        ? "bg-green-500"
                        : result.status === "warning"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  />
                  <strong className="text-black">{result.step}</strong>
                  <span className="text-sm text-zinc-600">
                    ({result.status})
                  </span>
                </div>

                {result.message && (
                  <p className="mt-2 text-zinc-700">{result.message}</p>
                )}

                {result.error && (
                  <p className="mt-2 text-red-600">Error: {result.error}</p>
                )}

                {result.sql && (
                  <div className="mt-3">
                    <p className="mb-2 text-sm font-medium text-zinc-700">
                      Run this SQL in Supabase SQL Editor:
                    </p>
                    <pre className="rounded bg-zinc-100 p-3 text-sm text-zinc-800">
                      {result.sql}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-8">
          <a
            href="/es/dashboard"
            className="text-purple-600 hover:underline"
          >
            ← Back to Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}