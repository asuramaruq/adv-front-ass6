'use client';

import type { ReactNode } from 'react';
import { useStepper } from './useStepperContext';

interface NavigationRenderProps {
  currentStep: number;
  totalSteps: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  prevStep: () => void;
  nextStep: () => Promise<void>;
  isStepCompleted: (stepIndex: number) => boolean;
}

interface NavigationProps {
  className?: string;
  prevLabel?: string;
  nextLabel?: string;
  completeLabel?: string;
  showPrev?: boolean;
  showNext?: boolean;
  onBeforeNext?: (currentStep: number) => Promise<boolean> | boolean;
  children?: ((props: NavigationRenderProps) => ReactNode) | ReactNode;
  render?: (props: NavigationRenderProps) => ReactNode;
}

/**
 * Navigation - Navigation buttons for the Stepper.
 */
export default function Navigation({
  className = '',
  prevLabel = 'Previous',
  nextLabel = 'Next',
  completeLabel = 'Complete',
  showPrev = true,
  showNext = true,
  onBeforeNext,
  children,
  render,
}: NavigationProps) {
  const {
    currentStep,
    steps,
    isFirstStep,
    isLastStep,
    prevStep,
    nextStep,
    completeStep,
    isStepCompleted,
  } = useStepper();

  const handleNext = async () => {
    // Run validation if provided
    if (onBeforeNext) {
      const canProceed = await onBeforeNext(currentStep);
      if (!canProceed) return;
    }

    // Mark current step as completed
    completeStep(currentStep);
    nextStep();
  };

  const handlePrev = () => {
    prevStep();
  };

  // Render prop patterns
  const renderProps: NavigationRenderProps = {
    currentStep,
    totalSteps: steps.length,
    isFirstStep,
    isLastStep,
    prevStep: handlePrev,
    nextStep: handleNext,
    isStepCompleted,
  };

  if (children && typeof children === 'function') {
    return (
      <div className={`stepper-navigation ${className}`}>
        {children(renderProps)}
      </div>
    );
  }

  if (render) {
    return (
      <div className={`stepper-navigation ${className}`}>
        {render(renderProps)}
      </div>
    );
  }

  return (
    <div className={`stepper-navigation ${className}`}>
      {showPrev && (
        <button
          type="button"
          className="stepper-nav-btn stepper-nav-btn--prev"
          onClick={handlePrev}
          disabled={isFirstStep}
          aria-label="Go to previous step"
        >
          <svg
            className="stepper-nav-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
          {prevLabel}
        </button>
      )}

      {showNext && (
        <button
          type="button"
          className="stepper-nav-btn stepper-nav-btn--next"
          onClick={handleNext}
          aria-label={isLastStep ? 'Complete form' : 'Go to next step'}
        >
          {isLastStep ? completeLabel : nextLabel}
          <svg
            className="stepper-nav-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      )}
    </div>
  );
}
