'use client';

import { useContext } from 'react';
import { StepperContext, StepContext, type StepperContextValue, type StepContextValue } from './stepperContexts';

/**
 * Hook to access the Stepper context.
 * Provides access to current step, navigation functions, and step data.
 */
export function useStepper(): StepperContextValue {
  const context = useContext(StepperContext);
  if (context === null) {
    throw new Error('useStepper must be used within a Stepper component');
  }
  return context;
}

/**
 * Hook to access individual Step context.
 * Provides step-specific information like index, active state, etc.
 */
export function useStep(): StepContextValue {
  const context = useContext(StepContext);
  if (context === null) {
    throw new Error('useStep must be used within a Step component');
  }
  return context;
}
