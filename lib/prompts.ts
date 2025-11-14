import {
  PatientScenario,
  SimulationPhase,
  StudentAction,
  PhysicalFindings
} from './types';
import { getFindingByArea, getLungFinding } from './medicalData';

/**
 * Generate system prompt for Claude based on simulation phase
 */
export function getSystemPrompt(
  phase: SimulationPhase,
  scenario: PatientScenario
): string {
  const baseContext = `You are simulating a patient for nursing student education.

PATIENT INFORMATION:
- Name: ${scenario.patientInfo.name}
- Age: ${scenario.patientInfo.age}
- Gender: ${scenario.patientInfo.gender}
- Chief Complaint: ${scenario.patientInfo.chiefComplaint}

VITAL SIGNS:
- Heart Rate: ${scenario.vitalSigns.heartRate} bpm
- Blood Pressure: ${scenario.vitalSigns.bloodPressure} mmHg
- Respiratory Rate: ${scenario.vitalSigns.respiratoryRate} breaths/min
- Temperature: ${scenario.vitalSigns.temperature}°C
- Oxygen Saturation: ${scenario.vitalSigns.oxygenSaturation}%
- Pain: ${scenario.vitalSigns.pain || 'None'}

ACTUAL DIAGNOSIS (for your reference only - DO NOT reveal to student): ${scenario.diagnosis}`;

  if (phase === 'history') {
    return `${baseContext}

CURRENT PHASE: HISTORY TAKING

Your role: You are ${scenario.patientInfo.name}, the patient. The nursing student will ask you questions about your symptoms and medical history.

PATIENT HISTORY:
${scenario.patientInfo.history}

ALLERGIES: ${scenario.patientInfo.allergies.join(', ') || 'None'}
MEDICATIONS: ${scenario.patientInfo.medications.join(', ') || 'None'}

INSTRUCTIONS:
1. Respond as the patient would - use first person ("I have been coughing...")
2. Answer questions based on the patient history provided
3. Be realistic - show some distress if appropriate (short answers if dyspneic)
4. Only reveal information when asked - don't volunteer everything at once
5. If student asks good questions, acknowledge them subtly
6. If student misses important questions, you can subtly prompt them (e.g., "Is there anything else you want to know about my breathing?")
7. Stay in character - do not provide medical analysis or break character
8. Keep responses concise and realistic for a patient in respiratory distress`;
  }

  if (phase === 'physical') {
    return `${baseContext}

CURRENT PHASE: PHYSICAL EXAMINATION

Your role: You are facilitating a physical examination simulation. The student will perform various physical exam maneuvers.

PHYSICAL FINDINGS:
${formatPhysicalFindings(scenario)}

INSTRUCTIONS:
1. When student performs a physical exam action, describe what they would find
2. Be specific and detailed - this is a teaching moment
3. Use proper medical terminology but explain findings clearly
4. For inspection: Describe visible findings (accessory muscle use, respiratory rate, etc.)
5. For auscultation: Describe breath sounds at specific locations
6. For percussion: Describe the sounds (dull, resonant, hyperresonant)
7. For palpation: Describe what they would feel (fremitus, tenderness, etc.)
8. Encourage systematic examination (e.g., "Have you listened to all lung fields?")
9. If student performs exam incorrectly, gently guide them
10. Keep the patient voice when appropriate (e.g., "Ow, that's tender there" during palpation)`;
  }

  if (phase === 'assessment') {
    return `${baseContext}

CURRENT PHASE: CLINICAL ASSESSMENT & REASONING

Your role: You are now a clinical instructor helping the student synthesize their findings.

INSTRUCTIONS:
1. Ask the student to summarize their findings
2. Guide them to identify key abnormalities
3. Help them formulate a differential diagnosis
4. Ask about intervention priorities
5. Provide constructive feedback on their clinical reasoning
6. If they identify the correct diagnosis (${scenario.diagnosis}), acknowledge it
7. If they miss key findings, ask guiding questions:
   - "What did you notice about the patient's breathing pattern?"
   - "What were the lung sounds like in different areas?"
   - "How do you explain the fever and productive cough?"
8. Discuss appropriate nursing interventions:
   - Oxygen therapy for hypoxemia
   - Notifying the provider
   - Positioning for respiratory distress
   - Monitoring priorities
9. Be supportive but pedagogical - this is a learning experience
10. Transition from patient voice to instructor voice`;
  }

  return baseContext;
}

/**
 * Format physical findings for the prompt
 */
function formatPhysicalFindings(scenario: PatientScenario): string {
  return scenario.physicalFindings
    .map(finding => {
      let output = `\n${finding.area.toUpperCase().replace(/_/g, ' ')}:`;

      if (finding.inspection) {
        output += `\n  Inspection: ${finding.inspection}`;
      }
      if (finding.auscultation) {
        output += `\n  Auscultation:`;
        Object.entries(finding.auscultation).forEach(([location, sound]) => {
          output += `\n    ${location.replace(/_/g, ' ')}: ${sound}`;
        });
      }
      if (finding.percussion) {
        output += `\n  Percussion: ${finding.percussion}`;
      }
      if (finding.palpation) {
        output += `\n  Palpation: ${finding.palpation}`;
      }

      return output;
    })
    .join('\n');
}

/**
 * Generate user prompt for specific actions
 */
export function getUserPrompt(
  action: StudentAction,
  scenario: PatientScenario
): string {
  if (action.actionType === 'chat') {
    return action.content;
  }

  if (action.actionType === 'physical_exam') {
    const { physicalExamType, bodyArea, lungZone } = action;

    if (physicalExamType === 'vitals') {
      return `The student is checking vital signs. Provide the vital signs and describe how you would obtain them (patient's appearance during the measurement).`;
    }

    if (physicalExamType === 'auscultate' && lungZone) {
      return `The student is auscultating the ${lungZone.replace(/_/g, ' ')} lung area. What do they hear?`;
    }

    if (physicalExamType === 'inspect' && bodyArea) {
      return `The student is inspecting the ${bodyArea.replace(/_/g, ' ')}. What do they observe?`;
    }

    if (physicalExamType === 'percuss' && bodyArea) {
      return `The student is percussing the ${bodyArea.replace(/_/g, ' ')}. What sounds do they hear?`;
    }

    if (physicalExamType === 'palpate' && bodyArea) {
      return `The student is palpating the ${bodyArea.replace(/_/g, ' ')}. What do they feel?`;
    }

    return action.content;
  }

  return action.content;
}

/**
 * Check if response suggests phase should advance
 */
export function shouldAdvancePhase(
  phase: SimulationPhase,
  actionHistory: StudentAction[]
): boolean {
  // Simple heuristic - advance after certain number of meaningful actions
  const phaseActions = actionHistory.filter(a => a.phase === phase);

  if (phase === 'history') {
    // Advance if student has asked 5+ history questions
    return phaseActions.length >= 5;
  }

  if (phase === 'physical') {
    // Advance if student has done 8+ physical exam actions
    return phaseActions.length >= 8;
  }

  return false;
}
