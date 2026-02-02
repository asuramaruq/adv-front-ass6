'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Board from './Board/Board';

// Dynamically import StepperDemo to reduce initial bundle size
// This is loaded only when the user clicks on Stepper tab
const StepperDemo = dynamic(() => import('./Stepper/StepperDemo'), {
  loading: () => (
    <div className="stepper-container stepper-placeholder">
      <div className="loading-skeleton" style={{ width: '100%', height: '400px', borderRadius: '8px' }} />
    </div>
  ),
  ssr: false, // Stepper has complex state, disable SSR to avoid hydration issues
});

/**
 * MainApp component - Client component that handles navigation
 * Uses 'use client' directive for interactivity while parent page is server-rendered
 */
export default function MainApp() {
  const [currentView, setCurrentView] = useState<'board' | 'stepper'>('board');

  return (
    <>
      {/* Navigation tabs */}
      <nav className="app-nav" role="navigation" aria-label="Main navigation">
        <button
          className={`app-nav-btn ${currentView === 'board' ? 'app-nav-btn--active' : ''}`}
          onClick={() => setCurrentView('board')}
          aria-pressed={currentView === 'board'}
          aria-label="View Project Board"
        >
          📋 Project Board
          <span className="app-nav-badge">Assignment 1</span>
        </button>
        <button
          className={`app-nav-btn ${currentView === 'stepper' ? 'app-nav-btn--active' : ''}`}
          onClick={() => setCurrentView('stepper')}
          aria-pressed={currentView === 'stepper'}
          aria-label="View Multi-Step Form"
        >
          🚀 Multi-Step Form
          <span className="app-nav-badge">Assignment 2</span>
        </button>
      </nav>

      {/* Content */}
      {currentView === 'board' ? (
        <Board />
      ) : (
        <div className="stepper-container">
          <StepperDemo />
        </div>
      )}
    </>
  );
}
