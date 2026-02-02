'use client';

import { createContext } from 'react';

/**
 * Context for Stepper component state synchronization.
 * Eliminates prop drilling by providing state to all child components.
 */
export interface StepInfo {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  optional?: boolean;
  validationFn?: (stepIndex: number) => Promise<boolean> | boolean;
}

export interface StepperContextValue {
  currentStep: number;
  steps: StepInfo[];
  setSteps: React.Dispatch<React.SetStateAction<StepInfo[]>>;
  goToStep: (stepIndex: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  completeStep: (stepIndex: number) => void;
  uncompleteStep: (stepIndex: number) => void;
  isStepCompleted: (stepIndex: number) => boolean;
  isStepAccessible: (stepIndex: number) => boolean;
  isFirstStep: boolean;
  isLastStep: boolean;
  stepData: Record<number, Record<string, unknown>>;
  setStepFormData: (stepIndex: number, data: Record<string, unknown>) => void;
  handleKeyDown: (event: React.KeyboardEvent) => void;
}

export interface StepContextValue {
  stepIndex: number;
  isActive: boolean;
  isCompleted: boolean;
  isAccessible: boolean;
  stepData: Record<string, unknown>;
}

export const StepperContext = createContext<StepperContextValue | null>(null);

/**
 * Context for individual Step registration and management.
 */
export const StepContext = createContext<StepContextValue | null>(null);
