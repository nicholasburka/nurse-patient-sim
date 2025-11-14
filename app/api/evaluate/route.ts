import { NextRequest, NextResponse } from 'next/server';
import { evaluatePerformance } from '@/lib/evaluator';
import { PatientScenario, StudentAction, EvaluationResult } from '@/lib/types';

interface EvaluateRequest {
  scenario: PatientScenario;
  actionHistory: StudentAction[];
}

export async function POST(request: NextRequest) {
  try {
    const body: EvaluateRequest = await request.json();
    const { scenario, actionHistory } = body;

    const evaluation: EvaluationResult = evaluatePerformance(
      scenario,
      actionHistory
    );

    return NextResponse.json(evaluation);
  } catch (error) {
    console.error('Evaluation API error:', error);
    return NextResponse.json(
      { error: 'Failed to evaluate performance' },
      { status: 500 }
    );
  }
}
