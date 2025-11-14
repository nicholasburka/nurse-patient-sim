'use client';

import { useRouter } from 'next/navigation';
import { useSimulationStore } from '@/lib/store';

export default function Home() {
  const router = useRouter();
  const { scenario, reset } = useSimulationStore();

  const handleStartSimulation = () => {
    reset();
    router.push('/simulation');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Nursing Assessment Simulator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Practice your clinical assessment skills with AI-powered patient
            simulations. Build confidence in history taking, physical examination,
            and clinical reasoning.
          </p>
        </div>

        {/* Current Case Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Current Case
              </h2>
              <p className="text-gray-600">
                Interactive patient simulation for nursing students
              </p>
            </div>
            <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold">
              MVP Case
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Patient</h3>
                <p className="text-gray-600">
                  {scenario.patientInfo.name}, {scenario.patientInfo.age}yo{' '}
                  {scenario.patientInfo.gender}
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">
                  Chief Complaint
                </h3>
                <p className="text-gray-600">
                  {scenario.patientInfo.chiefComplaint}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-700 mb-2">
                Learning Objectives
              </h3>
              <ul className="space-y-2">
                {scenario.learningObjectives.slice(0, 4).map((objective, index) => (
                  <li key={index} className="flex items-start text-sm text-gray-600">
                    <span className="text-blue-500 mr-2">✓</span>
                    {objective}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <button
            onClick={handleStartSimulation}
            className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold shadow-lg hover:shadow-xl"
          >
            Start Simulation
          </button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <FeatureCard
            icon="💬"
            title="Interactive Dialogue"
            description="Ask questions and receive realistic patient responses powered by Claude AI"
          />
          <FeatureCard
            icon="🩺"
            title="Physical Examination"
            description="Perform systematic physical exams with detailed findings for each body area"
          />
          <FeatureCard
            icon="📊"
            title="Performance Feedback"
            description="Receive detailed evaluation on your clinical assessment and reasoning"
          />
        </div>

        {/* How it Works */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Step
              number={1}
              title="History Taking"
              description="Start by asking the patient about their symptoms, medical history, and concerns"
            />
            <Step
              number={2}
              title="Physical Exam"
              description="Perform a systematic physical examination using inspection, auscultation, percussion, and palpation"
            />
            <Step
              number={3}
              title="Assessment"
              description="Synthesize your findings, formulate a differential diagnosis, and prioritize interventions"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-600">
          <p className="text-sm">
            Built for nursing students to practice clinical skills in a safe,
            interactive environment
          </p>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}

function Step({
  number,
  title,
  description
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
        {number}
      </div>
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
