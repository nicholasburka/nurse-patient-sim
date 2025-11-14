// Simulation phases
export type SimulationPhase = 'history' | 'physical' | 'assessment';

// Physical exam action types
export type PhysicalExamType = 'inspect' | 'auscultate' | 'percuss' | 'palpate' | 'vitals';

// Auscultation zones (9 standard lung zones)
export type LungZone =
  | 'right_upper_anterior'
  | 'right_middle_anterior'
  | 'right_lower_anterior'
  | 'left_upper_anterior'
  | 'left_middle_anterior'
  | 'left_lower_anterior'
  | 'right_posterior'
  | 'left_posterior'
  | 'right_lower_posterior';

// Body areas for physical exam
export type BodyArea =
  | 'general_appearance'
  | 'head_neck'
  | 'chest'
  | 'lungs'
  | 'heart'
  | 'abdomen'
  | 'extremities'
  | 'skin';

// Vital signs
export interface VitalSigns {
  heartRate: number;
  bloodPressure: string;
  respiratoryRate: number;
  temperature: number;
  oxygenSaturation: number;
  pain?: string;
}

// Physical findings for each body area
export interface PhysicalFindings {
  area: BodyArea;
  inspection?: string;
  auscultation?: Record<string, string>; // For lung zones
  percussion?: string;
  palpation?: string;
}

// Patient information
export interface PatientInfo {
  name: string;
  age: number;
  gender: string;
  chiefComplaint: string;
  history: string;
  allergies: string[];
  medications: string[];
}

// Patient scenario (the full medical case)
export interface PatientScenario {
  id: string;
  patientInfo: PatientInfo;
  vitalSigns: VitalSigns;
  physicalFindings: PhysicalFindings[];
  diagnosis: string;
  learningObjectives: string[];
  criticalActions: CriticalAction[];
}

// Critical actions for scoring
export interface CriticalAction {
  id: string;
  description: string;
  category: 'history' | 'physical' | 'assessment' | 'intervention';
  required: boolean;
  points: number;
}

// Student action (what they do during simulation)
export interface StudentAction {
  id: string;
  timestamp: number;
  phase: SimulationPhase;
  actionType: 'chat' | 'physical_exam';
  content: string;
  physicalExamType?: PhysicalExamType;
  bodyArea?: BodyArea;
  lungZone?: LungZone;
}

// Simulation state
export interface SimulationState {
  currentPhase: SimulationPhase;
  actionHistory: StudentAction[];
  completedActions: Set<string>;
  conversationHistory: ConversationMessage[];
  score: number;
  hintsUsed: number;
}

// Conversation message
export interface ConversationMessage {
  role: 'student' | 'patient' | 'system';
  content: string;
  timestamp: number;
  physicalFinding?: boolean;
}

// API request/response types
export interface SimulateRequest {
  action: StudentAction;
  currentState: SimulationState;
  scenario: PatientScenario;
}

export interface SimulateResponse {
  patientResponse: string;
  physicalFinding?: string;
  hint?: string;
  phaseComplete?: boolean;
  nextPhase?: SimulationPhase;
}

export interface EvaluationResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  completedActions: string[];
  missedActions: string[];
  feedback: string;
  strengths: string[];
  areasForImprovement: string[];
}
