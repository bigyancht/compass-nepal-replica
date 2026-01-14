'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TripPlan, WizardState } from '@/types/trip-planner';

interface TripPlannerContextValue {
  state: WizardState;
  updateData: <K extends keyof TripPlan>(step: K, data: TripPlan[K]) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  resetWizard: () => void;
  canGoNext: boolean;
  canGoPrev: boolean;
  isStepCompleted: (step: number) => boolean;
}

const TripPlannerContext = createContext<TripPlannerContextValue | undefined>(undefined);

const STORAGE_KEY = 'compass_nepal_trip_planner';
const TOTAL_STEPS = 4;

const initialState: WizardState = {
  currentStep: 0,
  data: {},
  completedSteps: new Set(),
};

export function TripPlannerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WizardState>(initialState);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setState({
          ...parsed,
          completedSteps: new Set(parsed.completedSteps || []),
        });
      } catch (error) {
        console.error('Failed to parse stored trip planner state:', error);
      }
    }
  }, []);

  // Save to localStorage on state change
  useEffect(() => {
    const toStore = {
      ...state,
      completedSteps: Array.from(state.completedSteps),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    
    // Also sync to sessionStorage
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
  }, [state]);

  const updateData = useCallback(<K extends keyof TripPlan>(step: K, data: TripPlan[K]) => {
    setState((prev) => ({
      ...prev,
      data: {
        ...prev.data,
        [step]: data,
      },
      completedSteps: new Set(prev.completedSteps).add(prev.currentStep),
    }));
  }, []);

  const nextStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.min(prev.currentStep + 1, TOTAL_STEPS - 1),
    }));
  }, []);

  const prevStep = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(prev.currentStep - 1, 0),
    }));
  }, []);

  const goToStep = useCallback((step: number) => {
    setState((prev) => ({
      ...prev,
      currentStep: Math.max(0, Math.min(step, TOTAL_STEPS - 1)),
    }));
  }, []);

  const resetWizard = useCallback(() => {
    setState(initialState);
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
  }, []);

  const isStepCompleted = useCallback((step: number) => {
    return state.completedSteps.has(step);
  }, [state.completedSteps]);

  const value: TripPlannerContextValue = {
    state,
    updateData,
    nextStep,
    prevStep,
    goToStep,
    resetWizard,
    canGoNext: state.currentStep < TOTAL_STEPS - 1,
    canGoPrev: state.currentStep > 0,
    isStepCompleted,
  };

  return (
    <TripPlannerContext.Provider value={value}>
      {children}
    </TripPlannerContext.Provider>
  );
}

export function useTripPlanner() {
  const context = useContext(TripPlannerContext);
  if (!context) {
    throw new Error('useTripPlanner must be used within TripPlannerProvider');
  }
  return context;
}
