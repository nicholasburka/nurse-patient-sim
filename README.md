# Nursing Assessment Simulator

An AI-powered interactive patient simulation for nursing students to practice clinical assessment skills.

## Features

- **Multi-Phase Simulation**: Progress through History Taking → Physical Examination → Clinical Assessment
- **Interactive Patient Dialogue**: Ask questions and receive realistic responses powered by Claude AI
- **Comprehensive Physical Exam**: Perform systematic examinations with detailed findings
- **Real-Time Feedback**: Track your actions and receive performance evaluation
- **Medical Accuracy**: Based on realistic pneumonia case with proper clinical findings

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript** (Type safety)
- **Tailwind CSS** (Styling)
- **Anthropic Claude API** (AI patient simulation)
- **Zustand** (State management)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Anthropic API key

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
   - Open `.env.local`
   - Add your Anthropic API key:
```
ANTHROPIC_API_KEY=your_actual_api_key_here
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

### 1. Landing Page
- Review the current case (pneumonia patient)
- See learning objectives
- Click "Start Simulation"

### 2. History Taking Phase
- Ask the patient questions about symptoms
- Gather medical history, medications, allergies
- Use free-form text input to converse with the patient
- Look for clues about respiratory distress

### 3. Physical Examination Phase
- Use the Action Panel to perform physical exams:
  - **Vital Signs**: Get all vital signs
  - **Inspect**: Visual observations of different body areas
  - **Auscultate**: Listen to lung sounds (9 zones available)
  - **Percuss**: Percussion findings
  - **Palpate**: Tactile findings
- Be systematic - examine all relevant areas
- Pay attention to the chest and lungs for this respiratory case

### 4. Assessment Phase
- Synthesize your findings
- Formulate a differential diagnosis
- Identify intervention priorities
- Discuss clinical reasoning with the instructor

### 5. Results & Feedback
- Review your performance score
- See strengths and areas for improvement
- Learn about missed critical actions
- Try again to improve your skills

## Case Details

**Patient**: Margaret Chen, 68-year-old female

**Chief Complaint**: Cough and difficulty breathing

**Diagnosis**: Right Lower Lobe Pneumonia

**Key Learning Objectives**:
- Recognize respiratory distress signs
- Perform systematic respiratory assessment
- Proper auscultation technique
- Correlate findings with pathology
- Prioritize interventions

## Project Structure

```
nursing-sim/
├── app/
│   ├── page.tsx                 # Landing page
│   ├── simulation/page.tsx      # Main simulation interface
│   ├── results/page.tsx         # Performance evaluation
│   └── api/
│       ├── simulate/route.ts    # Claude interaction endpoint
│       └── evaluate/route.ts    # Scoring endpoint
├── components/
│   ├── PatientView.tsx          # Patient info & vitals display
│   ├── PhaseIndicator.tsx       # Progress indicator
│   ├── ActionPanel.tsx          # Physical exam menu
│   ├── ChatInterface.tsx        # Conversation interface
│   └── DecisionLog.tsx          # Action history
├── lib/
│   ├── types.ts                 # TypeScript definitions
│   ├── medicalData.ts           # Patient scenario data
│   ├── evaluator.ts             # Scoring logic
│   ├── store.ts                 # Zustand state management
│   ├── claude.ts                # Claude API wrapper
│   └── prompts.ts               # System prompts
└── .env.local                   # Environment variables
```

## Development

### Build for production:
```bash
npm run build
```

### Run production build:
```bash
npm start
```

### Lint code:
```bash
npm run lint
```

## Future Enhancements

- Multiple patient scenarios
- Video/image integration
- Multiplayer collaborative assessment
- Instructor dashboard
- Progress tracking across sessions
- Advanced diagnostic reasoning challenges
- Procedure simulations

## License

Built for educational purposes - nursing student training.
