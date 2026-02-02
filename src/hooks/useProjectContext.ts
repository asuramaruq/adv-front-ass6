'use client';

import { useContext } from 'react';
import { ProjectContext, ProjectDispatchContext } from '@/context/projectContexts';

/**
 * Hook to access project state
 */
export function useProjectState() {
  const context = useContext(ProjectContext);
  if (context === null) {
    throw new Error('useProjectState must be used within a ProjectProvider');
  }
  return context;
}

/**
 * Hook to access project dispatch
 */
export function useProjectDispatch() {
  const context = useContext(ProjectDispatchContext);
  if (context === null) {
    throw new Error('useProjectDispatch must be used within a ProjectProvider');
  }
  return context;
}
