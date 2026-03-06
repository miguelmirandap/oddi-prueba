
export interface Project {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  user_id: string;
  created_at: string;
  due_date?: string | null;
}

export type ProjectInsert = Omit<Project, "id" | "created_at"> & {
  id?: string;
  created_at?: string;
};

export type ProjectUpdate = Partial<Omit<Project, "id" | "user_id" | "created_at">>;

export interface ProjectRow {
  id: string;
  title: string;
  description: string | null;
  image_url: string | null;
  user_id: string;
  created_at: string;
  due_date?: string | null;
}

export interface Task {
  id: string;
  title: string;
  description: string | null;
  completed: boolean;
  project_id: string;
  user_id: string;
  created_at: string;
}

export type TaskInsert = Omit<Task, "id" | "created_at"> & {
  id?: string;
  created_at?: string;
};

export type TaskUpdate = Partial<Omit<Task, "id" | "project_id" | "user_id" | "created_at">>;
