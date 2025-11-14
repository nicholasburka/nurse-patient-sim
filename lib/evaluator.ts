import {
  PatientScenario,
  StudentAction,
  CriticalAction,
  EvaluationResult,
  SimulationPhase
} from './types';

interface ActionMatchResult {
  actionId: string;
  matched: boolean;
  points: number;
}

/**
 * Evaluates student performance based on completed actions
 */
export function evaluatePerformance(
  scenario: PatientScenario,
  actionHistory: StudentAction[]
): EvaluationResult {
  const criticalActions = scenario.criticalActions;
  const maxScore = criticalActions.reduce((sum, action) => sum + action.points, 0);

  // Track which critical actions were completed
  const actionMatches = criticalActions.map(criticalAction =>
    evaluateAction(criticalAction, actionHistory)
  );

  const completedActions = actionMatches
    .filter(match => match.matched)
    .map(match => match.actionId);

  const missedActions = actionMatches
    .filter(match => !match.matched)
    .map(match => match.actionId);

  const totalScore = actionMatches
    .filter(match => match.matched)
    .reduce((sum, match) => sum + match.points, 0);

  const percentage = Math.round((totalScore / maxScore) * 100);

  // Generate feedback
  const feedback = generateFeedback(percentage, scenario, completedActions, missedActions);
  const strengths = identifyStrengths(actionMatches, criticalActions);
  const areasForImprovement = identifyImprovements(actionMatches, criticalActions);

  return {
    totalScore,
    maxScore,
    percentage,
    completedActions,
    missedActions,
    feedback,
    strengths,
    areasForImprovement
  };
}

/**
 * Check if a critical action was performed
 */
function evaluateAction(
  criticalAction: CriticalAction,
  actionHistory: StudentAction[]
): ActionMatchResult {
  const matched = checkActionCompleted(criticalAction, actionHistory);

  return {
    actionId: criticalAction.id,
    matched,
    points: matched ? criticalAction.points : 0
  };
}

/**
 * Determine if a specific critical action was completed
 */
function checkActionCompleted(
  criticalAction: CriticalAction,
  actionHistory: StudentAction[]
): boolean {
  // Match based on action ID keywords in student actions
  const keywords = getKeywordsForAction(criticalAction.id);

  return actionHistory.some(action => {
    const actionText = action.content.toLowerCase();
    return keywords.some(keyword => actionText.includes(keyword));
  });
}

/**
 * Get search keywords for each critical action
 */
function getKeywordsForAction(actionId: string): string[] {
  const keywordMap: Record<string, string[]> = {
    'assess-chief-complaint': ['chief complaint', 'why are you here', 'what brings you', 'main concern'],
    'assess-cough-characteristics': ['cough', 'sputum', 'phlegm', 'mucus'],
    'assess-fever': ['fever', 'temperature', 'chills', 'hot'],
    'assess-sob': ['shortness of breath', 'breathing', 'sob', 'dyspnea', 'air'],
    'assess-pain': ['pain', 'hurt', 'discomfort', 'chest pain'],
    'medical-history': ['medical history', 'medications', 'past medical', 'health history'],
    'allergies': ['allergies', 'allergic', 'allergy'],
    'vital-signs': ['vitals', 'vital signs', 'blood pressure', 'heart rate', 'temperature', 'oxygen'],
    'general-inspection': ['general appearance', 'look at', 'observe', 'inspect'],
    'respiratory-inspection': ['chest', 'breathing', 'accessory muscle', 'work of breathing', 'respiratory'],
    'lung-auscultation-right': ['listen', 'auscultate', 'right lung', 'right chest'],
    'lung-auscultation-left': ['listen', 'auscultate', 'left lung', 'left chest'],
    'lung-auscultation-posterior': ['listen', 'auscultate', 'back', 'posterior'],
    'chest-percussion': ['percuss', 'percussion', 'tap'],
    'tactile-fremitus': ['fremitus', 'vibration', 'palpate chest'],
    'assess-sputum': ['sputum', 'cough', 'mucus', 'phlegm'],
    'identify-respiratory-distress': ['respiratory distress', 'trouble breathing', 'labored breathing'],
    'identify-infection': ['infection', 'infected', 'fever', 'bacterial'],
    'localize-problem': ['right lower lobe', 'rll', 'right lung base', 'location'],
    'differential-diagnosis': ['diagnosis', 'think', 'could be', 'pneumonia', 'differential'],
    'oxygen-therapy': ['oxygen', 'o2', 'supplemental oxygen'],
    'notify-provider': ['notify', 'call', 'provider', 'doctor', 'physician']
  };

  return keywordMap[actionId] || [];
}

/**
 * Generate overall feedback message
 */
function generateFeedback(
  percentage: number,
  scenario: PatientScenario,
  completedActions: string[],
  missedActions: string[]
): string {
  if (percentage >= 90) {
    return `Excellent work! You demonstrated a comprehensive and systematic approach to assessing this patient with ${scenario.diagnosis}. Your assessment was thorough and you identified the critical findings.`;
  } else if (percentage >= 75) {
    return `Good job! You completed most of the essential components of the assessment. Your approach to this ${scenario.diagnosis} case was generally systematic, though there are some areas for improvement.`;
  } else if (percentage >= 60) {
    return `Fair performance. You identified some key findings in this ${scenario.diagnosis} case, but missed several important assessment components. Review your systematic approach to respiratory assessments.`;
  } else {
    return `This case requires more thorough assessment. You missed many critical components needed to properly evaluate a patient with ${scenario.diagnosis}. Focus on developing a systematic approach to patient assessment.`;
  }
}

/**
 * Identify areas where student performed well
 */
function identifyStrengths(
  matches: ActionMatchResult[],
  criticalActions: CriticalAction[]
): string[] {
  const strengths: string[] = [];

  // Check for complete history taking
  const historyActions = criticalActions.filter(a => a.category === 'history');
  const completedHistory = matches.filter(m =>
    historyActions.some(h => h.id === m.actionId && m.matched)
  );

  if (completedHistory.length >= historyActions.length * 0.8) {
    strengths.push('Thorough history taking');
  }

  // Check for complete physical exam
  const physicalActions = criticalActions.filter(a => a.category === 'physical');
  const completedPhysical = matches.filter(m =>
    physicalActions.some(p => p.id === m.actionId && m.matched)
  );

  if (completedPhysical.length >= physicalActions.length * 0.8) {
    strengths.push('Comprehensive physical examination');
  }

  // Check for systematic lung auscultation
  const auscultationActions = matches.filter(m =>
    m.actionId.includes('auscultation') && m.matched
  );

  if (auscultationActions.length >= 3) {
    strengths.push('Systematic lung auscultation technique');
  }

  // Check for appropriate interventions
  const interventionActions = criticalActions.filter(a => a.category === 'intervention');
  const completedInterventions = matches.filter(m =>
    interventionActions.some(i => i.id === m.actionId && m.matched)
  );

  if (completedInterventions.length >= interventionActions.length * 0.75) {
    strengths.push('Appropriate intervention priorities');
  }

  return strengths.length > 0 ? strengths : ['You demonstrated effort in patient assessment'];
}

/**
 * Identify areas needing improvement
 */
function identifyImprovements(
  matches: ActionMatchResult[],
  criticalActions: CriticalAction[]
): string[] {
  const improvements: string[] = [];

  // Check missed required actions
  const missedRequired = matches.filter(m => {
    const action = criticalActions.find(a => a.id === m.actionId);
    return action?.required && !m.matched;
  });

  if (missedRequired.some(m => m.actionId.includes('vital-signs'))) {
    improvements.push('Always obtain complete vital signs early in assessment');
  }

  if (missedRequired.some(m => m.actionId.includes('auscultation'))) {
    improvements.push('Perform systematic lung auscultation across all zones');
  }

  if (missedRequired.some(m => m.actionId.includes('respiratory-inspection'))) {
    improvements.push('Inspect for signs of respiratory distress (accessory muscles, work of breathing)');
  }

  const assessmentActions = criticalActions.filter(a => a.category === 'assessment');
  const completedAssessment = matches.filter(m =>
    assessmentActions.some(a => a.id === m.actionId && m.matched)
  );

  if (completedAssessment.length < assessmentActions.length * 0.5) {
    improvements.push('Improve clinical reasoning and differential diagnosis skills');
  }

  if (missedRequired.some(m => m.actionId.includes('oxygen'))) {
    improvements.push('Recognize and respond to hypoxemia with oxygen therapy');
  }

  return improvements.length > 0
    ? improvements
    : ['Continue developing systematic assessment skills'];
}

/**
 * Calculate phase-specific scores
 */
export function getPhaseScore(
  phase: SimulationPhase,
  scenario: PatientScenario,
  actionHistory: StudentAction[]
): number {
  const phaseActions = scenario.criticalActions.filter(a => {
    if (phase === 'history') return a.category === 'history';
    if (phase === 'physical') return a.category === 'physical';
    if (phase === 'assessment') return a.category === 'assessment' || a.category === 'intervention';
    return false;
  });

  const maxPhaseScore = phaseActions.reduce((sum, action) => sum + action.points, 0);

  const matches = phaseActions.map(action => evaluateAction(action, actionHistory));
  const phaseScore = matches
    .filter(match => match.matched)
    .reduce((sum, match) => sum + match.points, 0);

  return maxPhaseScore > 0 ? Math.round((phaseScore / maxPhaseScore) * 100) : 0;
}
