'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSimulationStore } from '@/lib/store';
import {
  StudentAction,
  ConversationMessage,
  PhysicalExamType,
  BodyArea,
  LungZone
} from '@/lib/types';
import PhaseIndicator from '@/components/PhaseIndicator';
import PatientView from '@/components/PatientView';
import ActionPanel from '@/components/ActionPanel';
import ChatInterface from '@/components/ChatInterface';
import DecisionLog from '@/components/DecisionLog';

export default function SimulationPage() {
  const router = useRouter();
  const {
    scenario,
    currentPhase,
    actionHistory,
    conversationHistory,
    isLoading,
    addAction,
    addMessage,
    setLoading,
    advancePhase
  } = useSimulationStore();

  const [showVitals, setShowVitals] = useState(false);

  const handleChatMessage = async (message: string) => {
    const action: StudentAction = {
      id: `action-${Date.now()}`,
      timestamp: Date.now(),
      phase: currentPhase,
      actionType: 'chat',
      content: message
    };

    // Add student message to conversation
    const studentMessage: ConversationMessage = {
      role: 'student',
      content: message,
      timestamp: Date.now(),
      physicalFinding: false
    };

    addAction(action);
    addMessage(studentMessage);

    // Send to API
    await processAction(action);
  };

  const handlePhysicalExam = async (
    examType: PhysicalExamType,
    bodyArea?: BodyArea,
    lungZone?: LungZone
  ) => {
    let content = '';

    if (examType === 'vitals') {
      content = 'Check vital signs';
      setShowVitals(true);
    } else if (lungZone) {
      content = `Auscultate ${lungZone.replace(/_/g, ' ')}`;
    } else if (bodyArea) {
      content = `${examType.charAt(0).toUpperCase() + examType.slice(1)} ${bodyArea.replace(
        /_/g,
        ' '
      )}`;
    } else {
      content = examType;
    }

    const action: StudentAction = {
      id: `action-${Date.now()}`,
      timestamp: Date.now(),
      phase: currentPhase,
      actionType: 'physical_exam',
      content,
      physicalExamType: examType,
      bodyArea,
      lungZone
    };

    addAction(action);

    // Send to API
    await processAction(action);
  };

  const processAction = async (action: StudentAction) => {
    setLoading(true);

    try {
      const response = await fetch('/api/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          currentState: {
            currentPhase,
            actionHistory,
            conversationHistory
          },
          scenario
        })
      });

      if (!response.ok) {
        throw new Error('Failed to process action');
      }

      const data = await response.json();

      // Add patient response to conversation
      const patientMessage: ConversationMessage = {
        role: action.actionType === 'physical_exam' ? 'patient' : 'patient',
        content: data.patientResponse,
        timestamp: Date.now(),
        physicalFinding: action.actionType === 'physical_exam'
      };

      addMessage(patientMessage);

      // Check for phase advancement
      if (data.phaseComplete && data.nextPhase) {
        // Show advancement notification after a short delay
        setTimeout(() => {
          const confirmAdvance = confirm(
            `You've completed the ${currentPhase} phase. Advance to ${data.nextPhase}?`
          );
          if (confirmAdvance) {
            advancePhase();
          }
        }, 1000);
      }
    } catch (error) {
      console.error('Error processing action:', error);
      const errorMessage: ConversationMessage = {
        role: 'system',
        content: 'Error: Failed to get response. Please try again.',
        timestamp: Date.now(),
        physicalFinding: false
      };
      addMessage(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleFinishSimulation = () => {
    router.push('/results');
  };

  const handleManualAdvance = () => {
    if (currentPhase === 'history') {
      advancePhase();
    } else if (currentPhase === 'physical') {
      advancePhase();
    }
  };

  const canAdvance = () => {
    const phaseActions = actionHistory.filter(a => a.phase === currentPhase);
    if (currentPhase === 'history') return phaseActions.length >= 3;
    if (currentPhase === 'physical') return phaseActions.length >= 5;
    return false;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <PhaseIndicator currentPhase={currentPhase} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Nursing Assessment Simulation
          </h1>
          <div className="flex gap-3">
            {currentPhase !== 'assessment' && (
              <button
                onClick={handleManualAdvance}
                disabled={!canAdvance()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {currentPhase === 'history' ? 'Begin Physical Exam' : 'Begin Assessment'}
              </button>
            )}
            <button
              onClick={handleFinishSimulation}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
            >
              Finish & Evaluate
            </button>
          </div>
        </div>

        {/* Phase Instructions */}
        <div className="mb-6">
          {currentPhase === 'history' && (
            <div className="bg-purple-50 border-l-4 border-purple-400 p-4 rounded">
              <h4 className="font-semibold text-purple-800 mb-2">
                📋 History Taking Phase ({actionHistory.filter(a => a.phase === 'history').length} actions taken)
              </h4>
              <p className="text-sm text-purple-700 mb-2">
                Ask the patient about their symptoms, medical history, medications, and allergies.
                Complete at least 3 questions to advance to physical examination.
              </p>
              <p className="text-xs text-purple-600 italic">
                Tip: Focus on their cough, breathing difficulty, and any associated symptoms.
              </p>
            </div>
          )}
          {currentPhase === 'physical' && (
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
              <h4 className="font-semibold text-blue-800 mb-2">
                🩺 Physical Examination Phase ({actionHistory.filter(a => a.phase === 'physical').length} exams performed)
              </h4>
              <p className="text-sm text-blue-700 mb-2">
                Use the Physical Examination panel below to inspect, auscultate, percuss, and palpate.
                Start with vital signs, then systematically examine the patient.
                Complete at least 5 exams to advance to assessment.
              </p>
              <p className="text-xs text-blue-600 italic">
                Tip: Pay special attention to the respiratory system - check lung sounds in all zones.
              </p>
            </div>
          )}
          {currentPhase === 'assessment' && (
            <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded">
              <h4 className="font-semibold text-green-800 mb-2">
                🎯 Assessment Phase
              </h4>
              <p className="text-sm text-green-700">
                Synthesize your findings, formulate a differential diagnosis, and discuss
                intervention priorities. When ready, click "Finish & Evaluate" to see your results.
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Patient Info & Actions */}
          <div className="lg:col-span-1 space-y-6">
            <PatientView
              patientInfo={scenario.patientInfo}
              vitalSigns={scenario.vitalSigns}
              showVitals={showVitals}
            />

            {currentPhase === 'physical' && (
              <ActionPanel onAction={handlePhysicalExam} disabled={isLoading} />
            )}

            <DecisionLog actions={actionHistory} />
          </div>

          {/* Right Column - Chat */}
          <div className="lg:col-span-2">
            <ChatInterface
              messages={conversationHistory}
              onSendMessage={handleChatMessage}
              disabled={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
