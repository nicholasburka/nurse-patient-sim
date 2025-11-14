'use client';

import { SimulationPhase } from '@/lib/types';

interface PhaseIndicatorProps {
  currentPhase: SimulationPhase;
}

export default function PhaseIndicator({ currentPhase }: PhaseIndicatorProps) {
  const phases: { id: SimulationPhase; label: string }[] = [
    { id: 'history', label: 'History Taking' },
    { id: 'physical', label: 'Physical Exam' },
    { id: 'assessment', label: 'Assessment' }
  ];

  const getCurrentPhaseIndex = () => {
    return phases.findIndex(p => p.id === currentPhase);
  };

  const currentIndex = getCurrentPhaseIndex();

  return (
    <div className="w-full bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {phases.map((phase, index) => (
            <div key={phase.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    index < currentIndex
                      ? 'bg-green-500 text-white'
                      : index === currentIndex
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {index < currentIndex ? '✓' : index + 1}
                </div>
                <span
                  className={`mt-2 text-sm font-medium ${
                    index === currentIndex
                      ? 'text-blue-600'
                      : index < currentIndex
                      ? 'text-green-600'
                      : 'text-gray-400'
                  }`}
                >
                  {phase.label}
                </span>
              </div>
              {index < phases.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 transition-colors ${
                    index < currentIndex ? 'bg-green-500' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
