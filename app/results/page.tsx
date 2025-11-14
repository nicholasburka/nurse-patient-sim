'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSimulationStore } from '@/lib/store';
import { EvaluationResult } from '@/lib/types';

export default function ResultsPage() {
  const router = useRouter();
  const { scenario, actionHistory, reset } = useSimulationStore();
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    evaluatePerformance();
  }, []);

  const evaluatePerformance = async () => {
    try {
      const response = await fetch('/api/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario,
          actionHistory
        })
      });

      if (!response.ok) {
        throw new Error('Failed to evaluate');
      }

      const data: EvaluationResult = await response.json();
      setEvaluation(data);
    } catch (error) {
      console.error('Evaluation error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTryAgain = () => {
    reset();
    router.push('/simulation');
  };

  const handleGoHome = () => {
    reset();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Evaluating your performance...</p>
        </div>
      </div>
    );
  }

  if (!evaluation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 text-lg">Failed to evaluate performance</p>
          <button
            onClick={handleGoHome}
            className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const getScoreColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 75) return 'text-blue-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreLabel = (percentage: number) => {
    if (percentage >= 90) return 'Excellent';
    if (percentage >= 75) return 'Good';
    if (percentage >= 60) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Simulation Complete!
          </h1>
          <p className="text-gray-600">
            Review your performance and areas for improvement
          </p>
        </div>

        {/* Score Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="text-center mb-6">
            <div className={`text-7xl font-bold ${getScoreColor(evaluation.percentage)} mb-2`}>
              {evaluation.percentage}%
            </div>
            <div className="text-2xl font-semibold text-gray-700 mb-1">
              {getScoreLabel(evaluation.percentage)}
            </div>
            <div className="text-gray-500">
              {evaluation.totalScore} / {evaluation.maxScore} points
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <p className="text-gray-700 text-center">{evaluation.feedback}</p>
          </div>
        </div>

        {/* Strengths */}
        {evaluation.strengths.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-green-600 mb-4 flex items-center">
              <span className="text-2xl mr-2">✓</span>
              Strengths
            </h2>
            <ul className="space-y-2">
              {evaluation.strengths.map((strength, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-green-500 mr-2">•</span>
                  <span className="text-gray-700">{strength}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Areas for Improvement */}
        {evaluation.areasForImprovement.length > 0 && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-orange-600 mb-4 flex items-center">
              <span className="text-2xl mr-2">⚠</span>
              Areas for Improvement
            </h2>
            <ul className="space-y-2">
              {evaluation.areasForImprovement.map((area, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-orange-500 mr-2">•</span>
                  <span className="text-gray-700">{area}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Critical Actions Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-700 mb-2">
                Completed ({evaluation.completedActions.length})
              </h3>
              <p className="text-sm text-green-600">
                {evaluation.completedActions.length > 0
                  ? `Great job completing ${evaluation.completedActions.length} critical actions!`
                  : 'No critical actions completed'}
              </p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-semibold text-red-700 mb-2">
                Missed ({evaluation.missedActions.length})
              </h3>
              <p className="text-sm text-red-600">
                {evaluation.missedActions.length > 0
                  ? `Review the missed actions to improve your assessment`
                  : 'You completed all critical actions!'}
              </p>
            </div>
          </div>
        </div>

        {/* Case Information */}
        <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded mb-6">
          <h3 className="font-semibold text-blue-800 mb-2">Case Diagnosis</h3>
          <p className="text-blue-900">{scenario.diagnosis}</p>
          <h3 className="font-semibold text-blue-800 mt-4 mb-2">
            Learning Objectives
          </h3>
          <ul className="space-y-1">
            {scenario.learningObjectives.map((objective, index) => (
              <li key={index} className="text-sm text-blue-800">
                • {objective}
              </li>
            ))}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={handleTryAgain}
            className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
          >
            Try Again
          </button>
          <button
            onClick={handleGoHome}
            className="px-8 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium text-lg"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
