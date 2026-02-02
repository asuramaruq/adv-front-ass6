/**
 * Stepper Component Library
 * 
 * A flexible, accessible multi-step form component using:
 * - Compound Components pattern
 * - Render Props for customization
 * - Context for state synchronization (no prop drilling)
 * - Full keyboard navigation and ARIA support
 */

import Stepper from './Stepper';
import Step from './Step';
import Steps from './Steps';
import Progress from './Progress';
import Navigation from './Navigation';
import { useStepper, useStep } from './useStepperContext';

// Create compound component
const StepperCompound = Object.assign(Stepper, {
  Step,
  Steps,
  Progress,
  Navigation,
});

// Named exports
export {
  StepperCompound as Stepper,
  Step,
  Steps,
  Progress,
  Navigation,
  useStepper,
  useStep,
};

export default StepperCompound;
