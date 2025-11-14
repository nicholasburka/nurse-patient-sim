import { NextRequest, NextResponse } from 'next/server';
import { generatePatientResponse } from '@/lib/claude';
import { SimulateRequest, SimulateResponse } from '@/lib/types';
import { shouldAdvancePhase } from '@/lib/prompts';

export async function POST(request: NextRequest) {
  try {
    const body: SimulateRequest = await request.json();
    const { action, currentState, scenario } = body;

    // Generate response from Claude
    const claudeResponse = await generatePatientResponse(
      action,
      scenario,
      currentState.currentPhase,
      currentState.conversationHistory
    );

    if (claudeResponse.error) {
      return NextResponse.json(
        { error: claudeResponse.error },
        { status: 500 }
      );
    }

    // Check if phase should advance
    const phaseComplete = shouldAdvancePhase(
      currentState.currentPhase,
      currentState.actionHistory
    );

    let nextPhase = currentState.currentPhase;
    if (phaseComplete) {
      if (currentState.currentPhase === 'history') {
        nextPhase = 'physical';
      } else if (currentState.currentPhase === 'physical') {
        nextPhase = 'assessment';
      }
    }

    const response: SimulateResponse = {
      patientResponse: claudeResponse.content,
      phaseComplete,
      nextPhase: phaseComplete ? nextPhase : undefined
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Simulation API error:', error);
    return NextResponse.json(
      { error: 'Failed to process simulation request' },
      { status: 500 }
    );
  }
}
