export interface Task {
  id: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  tasks: Task[];
}

export interface ProjectState {
  projects: Project[];
  isHydrated: boolean; // Track hydration status to prevent hydration mismatch
}
