'use client';

import { useReducer, useEffect, useCallback, type ReactNode } from 'react';
import { projectReducer, initialState } from '@/reducers/projectReducer';
import {
  ProjectContext,
  ProjectDispatchContext,
  STORAGE_KEY,
  ACTIONS,
} from './projectContexts';
import type { ProjectState } from '@/types/project';

/**
 * SSR-safe localStorage helper
 * Returns null during SSR (window is undefined)
 */
function loadFromStorage(): ProjectState | null {
  // Check if we're on the client side
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      // Validate the structure
      if (parsed && Array.isArray(parsed.projects)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Error loading from LocalStorage:', error);
  }
  return null;
}

/**
 * SSR-safe localStorage save
 */
function saveToStorage(state: ProjectState): void {
  // Only save on client side
  if (typeof window === 'undefined') {
    return;
  }

  try {
    // Don't include isHydrated in storage
    const { isHydrated, ...stateToSave } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  } catch (error) {
    console.error('Error saving to LocalStorage:', error);
  }
}

interface ProjectProviderProps {
  children: ReactNode;
}

/**
 * ProjectProvider - Provides project state to the app
 * 
 * HYDRATION STRATEGY:
 * 1. Server renders with initialState (deterministic)
 * 2. Client hydrates with same initialState (matches server HTML)
 * 3. After hydration, useEffect loads localStorage and updates state
 * 4. This prevents hydration mismatch errors
 */
export function ProjectProvider({ children }: ProjectProviderProps) {
  // Always initialize with the same state for SSR/hydration consistency
  const [state, dispatch] = useReducer(projectReducer, initialState);

  // Hydrate from localStorage after mount (client-side only)
  useEffect(() => {
    const storedState = loadFromStorage();
    dispatch({ type: ACTIONS.HYDRATE, payload: storedState });
  }, []);

  // Save to localStorage whenever state changes (after hydration)
  useEffect(() => {
    if (state.isHydrated) {
      saveToStorage(state);
    }
  }, [state]);

  return (
    <ProjectContext.Provider value={state}>
      <ProjectDispatchContext.Provider value={dispatch}>
        {children}
      </ProjectDispatchContext.Provider>
    </ProjectContext.Provider>
  );
}

// Re-export for convenience
export { ACTIONS };
