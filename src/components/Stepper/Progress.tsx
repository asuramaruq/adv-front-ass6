'use client';

import type { ReactNode, KeyboardEvent } from 'react';
import { useStepper } from './useStepperContext';
import type { StepInfo } from './stepperContexts';

interface ProgressRenderProps {
  step: StepInfo;
  index: number;
  isActive: boolean;
  isCompleted: boolean;
  isAccessible: boolean;
  isPast: boolean;
  onClick: () => void;
  onKeyDown: (e: KeyboardEvent) => void;
}

interface ProgressProps {
  className?: string;
  showLabels?: boolean;
  showNumbers?: boolean;
  showDescription?: boolean;
  orientation?: 'horizontal' | 'vertical';
  render?: (props: ProgressRenderProps) => ReactNode;
}

/**
 * Progress - Visual progress indicator for the Stepper.
 */
export default function Progress({
  className = '',
  showLabels = true,
  showNumbers = true,
  showDescription = false,
  orientation = 'horizontal',
  render,
}: ProgressProps) {
  const {
    currentStep,
    steps,
    goToStep,
    isStepCompleted,
    isStepAccessible,
    handleKeyDown,
  } = useStepper();

  const handleStepClick = (index: number) => {
    if (isStepAccessible(index)) {
      goToStep(index);
    }
  };

  const handleStepKeyDown = (event: KeyboardEvent, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleStepClick(index);
    } else {
      handleKeyDown(event);
    }
  };

  return (
    <div
      className={`stepper-progress stepper-progress--${orientation} ${className}`}
      role="tablist"
      aria-label="Form steps"
    >
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = isStepCompleted(index);
        const isAccessible = isStepAccessible(index);
        const isPast = index < currentStep;

        // Custom render prop
        if (render) {
          return render({
            step,
            index,
            isActive,
            isCompleted,
            isAccessible,
            isPast,
            onClick: () => handleStepClick(index),
            onKeyDown: (e) => handleStepKeyDown(e, index),
          });
        }

        return (
          <div
            key={step.title}
            className={`stepper-progress-item ${isActive ? 'stepper-progress-item--active' : ''} ${isCompleted ? 'stepper-progress-item--completed' : ''} ${!isAccessible ? 'stepper-progress-item--disabled' : ''}`}
          >
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`step-${index}`}
              tabIndex={isActive ? 0 : -1}
              className="stepper-progress-button"
              onClick={() => handleStepClick(index)}
              onKeyDown={(e) => handleStepKeyDown(e, index)}
              disabled={!isAccessible}
            >
              <span className="stepper-progress-indicator">
                {isCompleted ? (
                  <svg
                    className="stepper-checkmark"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : showNumbers ? (
                  index + 1
                ) : null}
              </span>

              {showLabels && (
                <span className="stepper-progress-label">
                  <span className="stepper-progress-title">{step.title}</span>
                  {showDescription && step.description && (
                    <span className="stepper-progress-description">
                      {step.description}
                    </span>
                  )}
                </span>
              )}
            </button>

            {/* Connector line */}
            {index < steps.length - 1 && (
              <div
                className={`stepper-connector ${isPast || isCompleted ? 'stepper-connector--completed' : ''}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
