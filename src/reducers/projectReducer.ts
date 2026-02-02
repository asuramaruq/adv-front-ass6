'use client';

import type { ProjectState, Project, Task } from '@/types/project';
import { ACTIONS, type ProjectAction } from '@/context/projectContexts';

// Initial state structure - used for SSR
export const initialState: ProjectState = {
  projects: [
    {
      id: 'p1',
      name: 'To Do',
      tasks: [
        { id: 't1', title: 'Learn React Context', description: 'Study Context API' },
        { id: 't2', title: 'Build Project Board', description: 'Complete the assignment' },
      ],
    },
    {
      id: 'p2',
      name: 'In Progress',
      tasks: [
        { id: 't3', title: 'Setup Project', description: 'Initialize React app' },
      ],
    },
    {
      id: 'p3',
      name: 'Done',
      tasks: [],
    },
  ],
  isHydrated: false, // Will be set to true after client-side hydration
};

// Reducer function - handles all state mutations immutably
export function projectReducer(state: ProjectState, action: ProjectAction): ProjectState {
  switch (action.type) {
    case ACTIONS.HYDRATE: {
      // Handle hydration - merge localStorage data with initial state
      const payload = action.payload as ProjectState | null;
      if (payload && Array.isArray(payload.projects)) {
        return {
          ...payload,
          isHydrated: true,
        };
      }
      return { ...state, isHydrated: true };
    }

    case ACTIONS.LOAD_STATE:
      return action.payload as ProjectState;

    case ACTIONS.ADD_TASK: {
      const { projectId, title, description } = action.payload as {
        projectId: string;
        title: string;
        description: string;
      };
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === projectId
            ? {
                ...project,
                tasks: [
                  ...project.tasks,
                  {
                    id: `t${Date.now()}`,
                    title,
                    description: description || '',
                  },
                ],
              }
            : project
        ),
      };
    }

    case ACTIONS.DELETE_TASK: {
      const { projectId, taskId } = action.payload as {
        projectId: string;
        taskId: string;
      };
      return {
        ...state,
        projects: state.projects.map((project) =>
          project.id === projectId
            ? {
                ...project,
                tasks: project.tasks.filter((task) => task.id !== taskId),
              }
            : project
        ),
      };
    }

    case ACTIONS.MOVE_TASK: {
      const { taskId, fromProjectId, toProjectId } = action.payload as {
        taskId: string;
        fromProjectId: string;
        toProjectId: string;
      };

      // Find the task to move
      const sourceProject = state.projects.find((p) => p.id === fromProjectId);
      const taskToMove = sourceProject?.tasks.find((t) => t.id === taskId);

      if (!taskToMove) return state;

      return {
        ...state,
        projects: state.projects.map((project) => {
          if (project.id === fromProjectId) {
            return {
              ...project,
              tasks: project.tasks.filter((t) => t.id !== taskId),
            };
          }
          if (project.id === toProjectId) {
            return {
              ...project,
              tasks: [...project.tasks, taskToMove],
            };
          }
          return project;
        }),
      };
    }

    case ACTIONS.ADD_PROJECT: {
      const name = action.payload as string;
      return {
        ...state,
        projects: [
          ...state.projects,
          {
            id: `p${Date.now()}`,
            name,
            tasks: [],
          },
        ],
      };
    }

    case ACTIONS.DELETE_PROJECT: {
      const projectId = action.payload as string;
      return {
        ...state,
        projects: state.projects.filter((project) => project.id !== projectId),
      };
    }

    default:
      return state;
  }
}
