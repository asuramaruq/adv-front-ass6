'use client';

import type { ReactNode } from 'react';

interface StepsProps {
  children: ReactNode;
  className?: string;
}

/**
 * Steps - Container for Step components.
 * Handles step registration and rendering.
 */
export default function Steps({ children, className = '' }: StepsProps) {
  return (
    <div className={`stepper-steps ${className}`}>
      {children}
    </div>
  );
}
