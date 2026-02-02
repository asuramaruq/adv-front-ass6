'use client';

import { useEffect, useMemo, type ReactNode } from 'react';
import { StepContext, type StepContextValue } from './stepperContexts';
import { useStepper } from './useStepperContext';

interface StepRenderProps {
  isActive: boolean;
  isCompleted: boolean;
  isAccessible: boolean;
  stepIndex: number;
  stepData: Record<string, unknown>;
}

interface StepProps {
  children: ReactNode | ((props: StepRenderProps) => ReactNode);
  title: string;
  description?: string;
  icon?: ReactNode;
  disabled?: boolean;
  optional?: boolean;
  validationFn?: (stepIndex: number) => Promise<boolean> | boolean;
  onEnter?: () => void;
  onLeave?: () => void;
}

/**
 * Step - Individual step component within a Stepper.
 * 
 * Features:
 * - Automatic registration with parent Stepper
 * - Render Props support for custom content
 * - Access to step-specific state via context
 */
export default function Step({
  children,
  title,
  description,
  icon,
  disabled = false,
  optional = false,
  validationFn,
  onEnter,
  onLeave,
}: StepProps) {
  const {
    currentStep,
    steps,
    setSteps,
    isStepCompleted,
    isStepAccessible,
    stepData,
  } = useStepper();

  // Find this step's index
  const stepIndex = steps.findIndex((s) => s.title === title);
  const isActive = stepIndex === currentStep;
  const isCompleted = isStepCompleted(stepIndex);
  const isAccessible = isStepAccessible(stepIndex);

  // Register step on mount
  useEffect(() => {
    setSteps((prevSteps) => {
      // Check if step already exists
      const exists = prevSteps.some((s) => s.title === title);
      if (exists) return prevSteps;

      return [
        ...prevSteps,
        {
          title,
          description,
          icon,
          disabled,
          optional,
          validationFn,
        },
      ];
    });

    // Cleanup on unmount
    return () => {
      setSteps((prevSteps) => prevSteps.filter((s) => s.title !== title));
    };
  }, [title, description, icon, disabled, optional, validationFn, setSteps]);

  // Call lifecycle hooks
  useEffect(() => {
    if (isActive) {
      onEnter?.();
    }
    return () => {
      if (isActive) {
        onLeave?.();
      }
    };
  }, [isActive, onEnter, onLeave]);

  // Step context value
  const stepContextValue: StepContextValue = useMemo(
    () => ({
      stepIndex,
      isActive,
      isCompleted,
      isAccessible,
      stepData: stepData[stepIndex] || {},
    }),
    [stepIndex, isActive, isCompleted, isAccessible, stepData]
  );

  // Don't render if not active
  if (!isActive) return null;

  // Render prop pattern
  if (typeof children === 'function') {
    return (
      <StepContext.Provider value={stepContextValue}>
        <div
          className="stepper-step-content"
          role="tabpanel"
          aria-label={title}
        >
          {children({
            isActive,
            isCompleted,
            isAccessible,
            stepIndex,
            stepData: stepData[stepIndex] || {},
          })}
        </div>
      </StepContext.Provider>
    );
  }

  return (
    <StepContext.Provider value={stepContextValue}>
      <div
        className="stepper-step-content"
        role="tabpanel"
        aria-label={title}
      >
        {children}
      </div>
    </StepContext.Provider>
  );
}
