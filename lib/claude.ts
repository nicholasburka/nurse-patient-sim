import Anthropic from '@anthropic-ai/sdk';
import {
  PatientScenario,
  SimulationPhase,
  StudentAction,
  ConversationMessage
} from './types';
import { getSystemPrompt, getUserPrompt } from './prompts';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || ''
});

export interface ClaudeResponse {
  content: string;
  error?: string;
}

/**
 * Generate patient response using Claude
 */
export async function generatePatientResponse(
  action: StudentAction,
  scenario: PatientScenario,
  phase: SimulationPhase,
  conversationHistory: ConversationMessage[]
): Promise<ClaudeResponse> {
  try {
    const systemPrompt = getSystemPrompt(phase, scenario);
    const userPrompt = getUserPrompt(action, scenario);

    // Build conversation context from history
    const messages = buildMessages(conversationHistory, userPrompt);

    const response = await anthropic.messages.create({
      model: 'claude-3-opus-20240229',
      max_tokens: 1024,
      system: systemPrompt,
      messages
    });

    const content = response.content[0];
    if (content.type === 'text') {
      return {
        content: content.text
      };
    }

    return {
      content: '',
      error: 'Unexpected response format'
    };
  } catch (error) {
    console.error('Claude API error:', error);
    return {
      content: '',
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

/**
 * Build messages array for Claude API
 */
function buildMessages(
  conversationHistory: ConversationMessage[],
  newUserPrompt: string
): Anthropic.MessageParam[] {
  const messages: Anthropic.MessageParam[] = [];

  // Add conversation history (limit to last 20 messages to manage context)
  const recentHistory = conversationHistory.slice(-20);

  recentHistory.forEach(msg => {
    if (msg.role === 'student') {
      messages.push({
        role: 'user',
        content: msg.content
      });
    } else if (msg.role === 'patient') {
      messages.push({
        role: 'assistant',
        content: msg.content
      });
    }
    // Skip system messages in API calls
  });

  // Add new user prompt
  messages.push({
    role: 'user',
    content: newUserPrompt
  });

  return messages;
}

/**
 * Generate hint for student
 */
export async function generateHint(
  scenario: PatientScenario,
  phase: SimulationPhase,
  actionHistory: StudentAction[]
): Promise<string> {
  try {
    const systemPrompt = `You are a helpful clinical instructor. The student is practicing with a simulated patient (${scenario.diagnosis}).

Review what they've done so far and provide a helpful hint about what they should do next. Be encouraging but directive.
Keep the hint to 1-2 sentences.`;

    const actionSummary = actionHistory
      .filter(a => a.phase === phase)
      .map(a => `- ${a.content}`)
      .join('\n');

    const userPrompt = `Current phase: ${phase}
Student actions so far:
${actionSummary || 'No actions yet'}

What hint should I give the student about what to do next?`;

    const response = await anthropic.messages.create({
      model: 'claude-3-opus-20240229',
      max_tokens: 150,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }]
    });

    const content = response.content[0];
    if (content.type === 'text') {
      return content.text;
    }

    return 'Try to think systematically about the patient assessment.';
  } catch (error) {
    console.error('Error generating hint:', error);
    return 'Continue with your systematic assessment.';
  }
}
