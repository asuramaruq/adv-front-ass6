'use client';

import { createContext } from 'react';
import type { ProjectState } from '@/types/project';

// Create context objects in a separate file for Fast Refresh compatibility
export const ProjectContext = createContext<ProjectState | null>(null);
export const ProjectDispatchContext = createContext<React.Dispatch<ProjectAction> | null>(null);

// Storage key for LocalStorage
export const STORAGE_KEY = 'project-board-state';

// Action types
export const ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  DELETE_TASK: 'DELETE_TASK',
  MOVE_TASK: 'MOVE_TASK',
  ADD_PROJECT: 'ADD_PROJECT',
  DELETE_PROJECT: 'DELETE_PROJECT',
  LOAD_STATE: 'LOAD_STATE',
  HYDRATE: 'HYDRATE',
} as const;

export type ActionType = typeof ACTIONS[keyof typeof ACTIONS];

export interface ProjectAction {
  type: ActionType;
  payload?: unknown;
}
