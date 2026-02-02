'use client';

import { useCallback } from 'react';
import { useProjectState, useProjectDispatch } from './useProjectContext';
import { ACTIONS } from '@/context/ProjectContext';
import type { Project, Task } from '@/types/project';

/**
 * Custom hook that encapsulates all business logic for project/task management.
 * This keeps presentational components "dumb" and declarative.
 */
export function useProjectManager() {
  const state = useProjectState();
  const dispatch = useProjectDispatch();

  // Get all projects
  const projects = state.projects;

  // Check if hydrated (for conditional rendering if needed)
  const isHydrated = state.isHydrated;

  // Get a specific project by ID
  const getProject = useCallback(
    (projectId: string): Project | undefined => {
      return projects.find((p) => p.id === projectId);
    },
    [projects]
  );

  // Get all tasks for a specific project
  const getTasksForProject = useCallback(
    (projectId: string): Task[] => {
      const project = getProject(projectId);
      return project ? project.tasks : [];
    },
    [getProject]
  );

  // Add a new task to a project
  const addTask = useCallback(
    (projectId: string, title: string, description: string = ''): boolean => {
      if (!title.trim()) {
        console.warn('Task title cannot be empty');
        return false;
      }

      dispatch({
        type: ACTIONS.ADD_TASK,
        payload: { projectId, title: title.trim(), description: description.trim() },
      });
      return true;
    },
    [dispatch]
  );

  // Delete a task from a project
  const deleteTask = useCallback(
    (projectId: string, taskId: string): void => {
      dispatch({
        type: ACTIONS.DELETE_TASK,
        payload: { projectId, taskId },
      });
    },
    [dispatch]
  );

  // Move a task between projects
  const moveTask = useCallback(
    (taskId: string, fromProjectId: string, toProjectId: string): boolean => {
      if (fromProjectId === toProjectId) {
        console.warn('Task is already in this project');
        return false;
      }

      dispatch({
        type: ACTIONS.MOVE_TASK,
        payload: { taskId, fromProjectId, toProjectId },
      });
      return true;
    },
    [dispatch]
  );

  // Add a new project
  const addProject = useCallback(
    (name: string): boolean => {
      if (!name.trim()) {
        console.warn('Project name cannot be empty');
        return false;
      }

      dispatch({
        type: ACTIONS.ADD_PROJECT,
        payload: name.trim(),
      });
      return true;
    },
    [dispatch]
  );

  // Delete a project
  const deleteProject = useCallback(
    (projectId: string): void => {
      dispatch({
        type: ACTIONS.DELETE_PROJECT,
        payload: projectId,
      });
    },
    [dispatch]
  );

  // Get total task count across all projects
  const getTotalTaskCount = useCallback((): number => {
    return projects.reduce((total, project) => total + project.tasks.length, 0);
  }, [projects]);

  return {
    projects,
    isHydrated,
    getProject,
    getTasksForProject,
    addTask,
    deleteTask,
    moveTask,
    addProject,
    deleteProject,
    getTotalTaskCount,
  };
}
