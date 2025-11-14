'use client';

import { useState } from 'react';
import { PhysicalExamType, BodyArea, LungZone } from '@/lib/types';

interface ActionPanelProps {
  onAction: (examType: PhysicalExamType, bodyArea?: BodyArea, lungZone?: LungZone) => void;
  disabled: boolean;
}

export default function ActionPanel({ onAction, disabled }: ActionPanelProps) {
  const [selectedExam, setSelectedExam] = useState<PhysicalExamType | null>(null);
  const [selectedArea, setSelectedArea] = useState<BodyArea | null>(null);

  const examTypes: { id: PhysicalExamType; label: string; icon: string }[] = [
    { id: 'vitals', label: 'Vital Signs', icon: '📊' },
    { id: 'inspect', label: 'Inspect', icon: '👁️' },
    { id: 'auscultate', label: 'Auscultate', icon: '🩺' },
    { id: 'percuss', label: 'Percuss', icon: '🥁' },
    { id: 'palpate', label: 'Palpate', icon: '✋' }
  ];

  const bodyAreas: { id: BodyArea; label: string }[] = [
    { id: 'general_appearance', label: 'General Appearance' },
    { id: 'head_neck', label: 'Head & Neck' },
    { id: 'chest', label: 'Chest' },
    { id: 'lungs', label: 'Lungs' },
    { id: 'heart', label: 'Heart' },
    { id: 'abdomen', label: 'Abdomen' },
    { id: 'extremities', label: 'Extremities' },
    { id: 'skin', label: 'Skin' }
  ];

  const lungZones: { id: LungZone; label: string }[] = [
    { id: 'right_upper_anterior', label: 'Right Upper (Anterior)' },
    { id: 'right_middle_anterior', label: 'Right Middle (Anterior)' },
    { id: 'right_lower_anterior', label: 'Right Lower (Anterior)' },
    { id: 'left_upper_anterior', label: 'Left Upper (Anterior)' },
    { id: 'left_middle_anterior', label: 'Left Middle (Anterior)' },
    { id: 'left_lower_anterior', label: 'Left Lower (Anterior)' },
    { id: 'right_posterior', label: 'Right Upper (Posterior)' },
    { id: 'left_posterior', label: 'Left Upper (Posterior)' },
    { id: 'right_lower_posterior', label: 'Right Lower (Posterior)' }
  ];

  const handleExamTypeClick = (examType: PhysicalExamType) => {
    if (examType === 'vitals') {
      onAction(examType);
      return;
    }
    setSelectedExam(examType);
    setSelectedArea(null);
  };

  const handleAreaClick = (area: BodyArea) => {
    if (selectedExam === 'auscultate' && area === 'lungs') {
      setSelectedArea(area);
      return;
    }

    if (selectedExam) {
      onAction(selectedExam, area);
      setSelectedExam(null);
      setSelectedArea(null);
    }
  };

  const handleLungZoneClick = (zone: LungZone) => {
    if (selectedExam) {
      onAction(selectedExam, 'lungs', zone);
      setSelectedExam(null);
      setSelectedArea(null);
    }
  };

  const handleBack = () => {
    if (selectedArea) {
      setSelectedArea(null);
    } else {
      setSelectedExam(null);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Physical Examination
      </h3>

      {!selectedExam && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {examTypes.map(exam => (
            <button
              key={exam.id}
              onClick={() => handleExamTypeClick(exam.id)}
              disabled={disabled}
              className="p-4 rounded-lg border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="text-3xl mb-2">{exam.icon}</div>
              <div className="text-sm font-medium text-gray-700">{exam.label}</div>
            </button>
          ))}
        </div>
      )}

      {selectedExam && !selectedArea && (
        <div>
          <button
            onClick={handleBack}
            className="mb-4 text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            ← Back to exam types
          </button>
          <p className="text-sm text-gray-600 mb-3">
            Select body area to {selectedExam}:
          </p>
          <div className="grid grid-cols-2 gap-2">
            {bodyAreas.map(area => (
              <button
                key={area.id}
                onClick={() => handleAreaClick(area.id)}
                disabled={disabled}
                className="p-3 rounded-lg border border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-colors text-sm font-medium text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {area.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedExam === 'auscultate' && selectedArea === 'lungs' && (
        <div>
          <button
            onClick={handleBack}
            className="mb-4 text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            ← Back to body areas
          </button>
          <p className="text-sm text-gray-600 mb-3">
            Select lung zone to auscultate:
          </p>
          <div className="grid grid-cols-2 gap-2">
            {lungZones.map(zone => (
              <button
                key={zone.id}
                onClick={() => handleLungZoneClick(zone.id)}
                disabled={disabled}
                className="p-3 rounded-lg border border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-colors text-sm font-medium text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {zone.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
