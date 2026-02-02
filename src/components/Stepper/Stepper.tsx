'use client';

import { useState, useCallback, useMemo, useRef, type ReactNode, type KeyboardEvent } from 'react';
import { StepperContext, type StepInfo, type StepperContextValue } from './stepperContexts';
import './Stepper.css';

interface StepperProps {
  children: ReactNode;
  initialStep?: number;
  onStepChange?: (step: number, stepInfo: StepInfo) => void;
  onComplete?: (stepData: Record<number, Record<string, unknown>>) => void;
  linear?: boolean;
  className?: string;
  render?: (context: StepperContextValue) => ReactNode;
}

/**
 * Stepper - Main compound component container.
 * 
 * Features:
 * - Compound Components pattern for flexible composition
 * - Internal state synchronization via Context (no prop drilling)
 * - Keyboard navigation support (Arrow keys, Home, End)
 * - Full ARIA accessibility attributes
 * - Render Props support for custom rendering
 */
export default function Stepper({
  children,
  initialStep = 0,
  onStepChange,
  onComplete,
  linear = false,
  className = '',
  render,
}: StepperProps) {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [stepData, setStepData] = useState<Record<number, Record<string, unknown>>>({});
  const stepperRef = useRef<HTMLDivElement>(null);

  // Register steps from children
  const [steps, setSteps] = useState<StepInfo[]>([]);

  // Navigate to a specific step
  const goToStep = useCallback((stepIndex: number) => {
    if (stepIndex < 0 || stepIndex >= steps.length) return;

    // In linear mode, can only go to completed steps or the next uncompleted step
    if (linear) {
      const maxAllowedStep = Math.max(...Array.from(completedSteps), -1) + 1;
      if (stepIndex > maxAllowedStep) return;
    }

    setCurrentStep(stepIndex);
    onStepChange?.(stepIndex, steps[stepIndex]);
  }, [steps, linear, completedSteps, onStepChange]);

  // Navigate to next step
  const nextStep = useCallback(() => {
    if (currentStep < steps.length - 1) {
      goToStep(currentStep + 1);
    } else {
      onComplete?.(stepData);
    }
  }, [currentStep, steps.length, goToStep, onComplete, stepData]);

  // Navigate to previous step
  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      goToStep(currentStep - 1);
    }
  }, [currentStep, goToStep]);

  // Mark a step as completed
  const completeStep = useCallback((stepIndex: number) => {
    setCompletedSteps((prev) => new Set([...prev, stepIndex]));
  }, []);

  // Mark a step as incomplete
  const uncompleteStep = useCallback((stepIndex: number) => {
    setCompletedSteps((prev) => {
      const newSet = new Set(prev);
      newSet.delete(stepIndex);
      return newSet;
    });
  }, []);

  // Store data for a step
  const setStepFormData = useCallback((stepIndex: number, data: Record<string, unknown>) => {
    setStepData((prev) => ({
      ...prev,
      [stepIndex]: { ...prev[stepIndex], ...data },
    }));
  }, []);

  // Check if a step is completed
  const isStepCompleted = useCallback((stepIndex: number) => {
    return completedSteps.has(stepIndex);
  }, [completedSteps]);

  // Check if a step is accessible (for linear mode)
  const isStepAccessible = useCallback((stepIndex: number) => {
    if (!linear) return true;
    const maxAllowedStep = Math.max(...Array.from(completedSteps), -1) + 1;
    return stepIndex <= maxAllowedStep;
  }, [linear, completedSteps]);

  // Keyboard navigation handler
  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    const { key } = event;

    switch (key) {
      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        if (currentStep < steps.length - 1) {
          const nextIndex = currentStep + 1;
          if (isStepAccessible(nextIndex)) {
            goToStep(nextIndex);
          }
        }
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        if (currentStep > 0) {
          goToStep(currentStep - 1);
        }
        break;
      case 'Home':
        event.preventDefault();
        goToStep(0);
        break;
      case 'End': {
        event.preventDefault();
        const lastAccessible = linear
          ? Math.min(Math.max(...Array.from(completedSteps), -1) + 1, steps.length - 1)
          : steps.length - 1;
        goToStep(lastAccessible);
        break;
      }
      default:
        break;
    }
  }, [currentStep, steps.length, goToStep, isStepAccessible, linear, completedSteps]);

  // Context value
  const contextValue: StepperContextValue = useMemo(
    () => ({
      currentStep,
      steps,
      setSteps,
      goToStep,
      nextStep,
      prevStep,
      completeStep,
      uncompleteStep,
      isStepCompleted,
      isStepAccessible,
      isFirstStep: currentStep === 0,
      isLastStep: currentStep === steps.length - 1,
      stepData,
      setStepFormData,
      handleKeyDown,
    }),
    [
      currentStep,
      steps,
      goToStep,
      nextStep,
      prevStep,
      completeStep,
      uncompleteStep,
      isStepCompleted,
      isStepAccessible,
      stepData,
      setStepFormData,
      handleKeyDown,
    ]
  );

  // Render prop pattern
  if (render) {
    return (
      <StepperContext.Provider value={contextValue}>
        <div
          ref={stepperRef}
          className={`stepper ${className}`}
          role="group"
          aria-label="Multi-step form"
        >
          {render(contextValue)}
        </div>
      </StepperContext.Provider>
    );
  }

  return (
    <StepperContext.Provider value={contextValue}>
      <div
        ref={stepperRef}
        className={`stepper ${className}`}
        role="group"
        aria-label="Multi-step form"
      >
        {children}
      </div>
    </StepperContext.Provider>
  );
}
