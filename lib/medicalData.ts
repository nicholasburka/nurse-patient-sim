import { PatientScenario, CriticalAction } from './types';

export const pneumoniaScenario: PatientScenario = {
  id: 'pneumonia-001',

  patientInfo: {
    name: 'Margaret Chen',
    age: 68,
    gender: 'Female',
    chiefComplaint: 'Cough and difficulty breathing',
    history: `Patient is a 68-year-old female presenting with a 3-day history of productive cough with yellow-green sputum, fever, and progressive shortness of breath. She reports feeling weak and has decreased appetite. She denies chest pain but notes discomfort with deep breathing. She has a history of hypertension controlled with medication.`,
    allergies: ['Penicillin (rash)'],
    medications: ['Lisinopril 10mg daily', 'Atorvastatin 20mg daily']
  },

  vitalSigns: {
    heartRate: 102,
    bloodPressure: '138/86',
    respiratoryRate: 28,
    temperature: 38.9, // 102°F
    oxygenSaturation: 91,
    pain: '4/10 with deep breathing'
  },

  physicalFindings: [
    {
      area: 'general_appearance',
      inspection: 'Patient appears acutely ill and in mild respiratory distress. She is sitting upright, leaning forward slightly. Skin is flushed. Patient is alert and oriented but appears fatigued.'
    },
    {
      area: 'head_neck',
      inspection: 'No jugular venous distension. Mucous membranes are dry. No lymphadenopathy.',
      palpation: 'No cervical lymphadenopathy. Trachea midline.'
    },
    {
      area: 'chest',
      inspection: 'Increased work of breathing noted. Visible use of accessory muscles (sternocleidomastoid and intercostal muscles). Respiratory rate 28 breaths/min. Slight asymmetry with decreased expansion on the right lower chest.',
      palpation: 'Increased tactile fremitus over right lower lobe. Chest wall tender to palpation over right lower ribs.',
      percussion: 'Dullness to percussion over right lower lobe posteriorly. Resonant elsewhere.'
    },
    {
      area: 'lungs',
      inspection: 'Shallow, rapid respirations. Patient occasionally coughs - productive with thick yellow-green sputum.',
      auscultation: {
        right_upper_anterior: 'Clear breath sounds, equal bilaterally',
        right_middle_anterior: 'Diminished breath sounds with scattered rhonchi',
        right_lower_anterior: 'Crackles (rales) heard, decreased breath sounds',
        left_upper_anterior: 'Clear breath sounds',
        left_middle_anterior: 'Clear breath sounds',
        left_lower_anterior: 'Clear breath sounds',
        right_posterior: 'Bronchial breath sounds over lower lobe',
        left_posterior: 'Clear vesicular breath sounds',
        right_lower_posterior: 'Coarse crackles and bronchial breathing. Egophony present (E to A changes).'
      },
      percussion: 'Dull over right lower posterior chest. Resonant elsewhere.',
      palpation: 'Increased fremitus right lower lobe'
    },
    {
      area: 'heart',
      auscultation: { general: 'Tachycardic but regular rhythm. S1 and S2 normal. No murmurs, rubs, or gallops.' },
      inspection: 'No visible abnormalities'
    },
    {
      area: 'abdomen',
      inspection: 'Soft, non-distended',
      auscultation: { general: 'Normal bowel sounds' },
      palpation: 'Non-tender, no organomegaly'
    },
    {
      area: 'extremities',
      inspection: 'No clubbing or cyanosis. No peripheral edema.',
      palpation: 'Pulses 2+ bilaterally. Capillary refill < 2 seconds. Skin warm to touch.'
    },
    {
      area: 'skin',
      inspection: 'Warm and dry. Flushed appearance. No rashes or lesions.'
    }
  ],

  diagnosis: 'Right Lower Lobe Pneumonia',

  learningObjectives: [
    'Recognize signs of respiratory distress (accessory muscle use, tachypnea, low SpO2)',
    'Perform systematic respiratory assessment',
    'Demonstrate proper auscultation technique across all lung zones',
    'Identify abnormal breath sounds (crackles, bronchial breathing, egophony)',
    'Correlate physical findings with underlying pathology',
    'Prioritize interventions for respiratory compromise',
    'Recognize infection indicators (fever, productive cough, abnormal sputum)'
  ],

  criticalActions: [
    // History phase
    {
      id: 'assess-chief-complaint',
      description: 'Ask about chief complaint and onset',
      category: 'history',
      required: true,
      points: 5
    },
    {
      id: 'assess-cough-characteristics',
      description: 'Ask about cough characteristics (productive, sputum color)',
      category: 'history',
      required: true,
      points: 5
    },
    {
      id: 'assess-fever',
      description: 'Ask about fever or chills',
      category: 'history',
      required: true,
      points: 3
    },
    {
      id: 'assess-sob',
      description: 'Ask about shortness of breath severity and progression',
      category: 'history',
      required: true,
      points: 5
    },
    {
      id: 'assess-pain',
      description: 'Ask about chest pain or discomfort',
      category: 'history',
      required: true,
      points: 3
    },
    {
      id: 'medical-history',
      description: 'Obtain medical history and current medications',
      category: 'history',
      required: true,
      points: 3
    },
    {
      id: 'allergies',
      description: 'Ask about allergies',
      category: 'history',
      required: true,
      points: 2
    },

    // Physical exam phase
    {
      id: 'vital-signs',
      description: 'Obtain complete vital signs',
      category: 'physical',
      required: true,
      points: 10
    },
    {
      id: 'general-inspection',
      description: 'Assess general appearance and level of distress',
      category: 'physical',
      required: true,
      points: 5
    },
    {
      id: 'respiratory-inspection',
      description: 'Inspect chest for accessory muscle use and breathing pattern',
      category: 'physical',
      required: true,
      points: 10
    },
    {
      id: 'lung-auscultation-right',
      description: 'Auscultate right lung fields (multiple zones)',
      category: 'physical',
      required: true,
      points: 10
    },
    {
      id: 'lung-auscultation-left',
      description: 'Auscultate left lung fields for comparison',
      category: 'physical',
      required: true,
      points: 5
    },
    {
      id: 'lung-auscultation-posterior',
      description: 'Auscultate posterior lung fields',
      category: 'physical',
      required: true,
      points: 10
    },
    {
      id: 'chest-percussion',
      description: 'Percuss chest to identify consolidation',
      category: 'physical',
      required: false,
      points: 5
    },
    {
      id: 'tactile-fremitus',
      description: 'Assess tactile fremitus',
      category: 'physical',
      required: false,
      points: 5
    },
    {
      id: 'assess-sputum',
      description: 'Observe or ask about sputum characteristics',
      category: 'physical',
      required: true,
      points: 3
    },

    // Assessment phase
    {
      id: 'identify-respiratory-distress',
      description: 'Identify and articulate respiratory distress',
      category: 'assessment',
      required: true,
      points: 10
    },
    {
      id: 'identify-infection',
      description: 'Recognize signs of infection (fever, productive cough)',
      category: 'assessment',
      required: true,
      points: 5
    },
    {
      id: 'localize-problem',
      description: 'Localize pathology to right lower lobe',
      category: 'assessment',
      required: true,
      points: 10
    },
    {
      id: 'differential-diagnosis',
      description: 'Formulate differential diagnosis including pneumonia',
      category: 'assessment',
      required: true,
      points: 10
    },

    // Intervention priorities
    {
      id: 'oxygen-therapy',
      description: 'Recommend oxygen therapy for hypoxemia',
      category: 'intervention',
      required: true,
      points: 10
    },
    {
      id: 'notify-provider',
      description: 'Recognize need to notify provider urgently',
      category: 'intervention',
      required: true,
      points: 5
    }
  ]
};

// Helper function to get findings by body area
export function getFindingByArea(scenario: PatientScenario, area: string) {
  return scenario.physicalFindings.find(f => f.area === area);
}

// Helper function to get lung auscultation finding by zone
export function getLungFinding(scenario: PatientScenario, zone: string) {
  const lungFindings = scenario.physicalFindings.find(f => f.area === 'lungs');
  return lungFindings?.auscultation?.[zone] || 'Normal breath sounds';
}
