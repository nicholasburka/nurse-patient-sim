import { create } from 'zustand';
import {
  SimulationPhase,
  StudentAction,
  ConversationMessage,
  PatientScenario
} from './types';
import { pneumoniaScenario } from './medicalData';

interface SimulationStore {
  // Current state
  scenario: PatientScenario;
  currentPhase: SimulationPhase;
  actionHistory: StudentAction[];
  conversationHistory: ConversationMessage[];
  completedActionIDs: Set<string>;
  score: number;
  hintsUsed: number;
  isLoading: boolean;

  // Actions
  addAction: (action: StudentAction) => void;
  addMessage: (message: ConversationMessage) => void;
  completeAction: (actionId: string) => void;
  advancePhase: () => void;
  setPhase: (phase: SimulationPhase) => void;
  incrementScore: (points: number) => void;
  incrementHints: () => void;
  setLoading: (loading: boolean) => void;
  reset: () => void;
}

const initialState = {
  scenario: pneumoniaScenario,
  currentPhase: 'history' as SimulationPhase,
  actionHistory: [],
  conversationHistory: [],
  completedActionIDs: new Set<string>(),
  score: 0,
  hintsUsed: 0,
  isLoading: false
};

export const useSimulationStore = create<SimulationStore>((set, get) => ({
  ...initialState,

  addAction: (action: StudentAction) => {
    set(state => ({
      actionHistory: [...state.actionHistory, action]
    }));
  },

  addMessage: (message: ConversationMessage) => {
    set(state => ({
      conversationHistory: [...state.conversationHistory, message]
    }));
  },

  completeAction: (actionId: string) => {
    set(state => {
      const newCompleted = new Set(state.completedActionIDs);
      newCompleted.add(actionId);
      return { completedActionIDs: newCompleted };
    });
  },

  advancePhase: () => {
    const currentPhase = get().currentPhase;
    let nextPhase: SimulationPhase;

    if (currentPhase === 'history') {
      nextPhase = 'physical';
    } else if (currentPhase === 'physical') {
      nextPhase = 'assessment';
    } else {
      return; // Already at final phase
    }

    set({ currentPhase: nextPhase });

    // Add system message about phase change
    const message: ConversationMessage = {
      role: 'system',
      content: `Phase advanced to: ${nextPhase.toUpperCase()}`,
      timestamp: Date.now(),
      physicalFinding: false
    };

    get().addMessage(message);
  },

  setPhase: (phase: SimulationPhase) => {
    set({ currentPhase: phase });
  },

  incrementScore: (points: number) => {
    set(state => ({
      score: state.score + points
    }));
  },

  incrementHints: () => {
    set(state => ({
      hintsUsed: state.hintsUsed + 1
    }));
  },

  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },

  reset: () => {
    set({
      ...initialState,
      completedActionIDs: new Set<string>()
    });
  }
}));
