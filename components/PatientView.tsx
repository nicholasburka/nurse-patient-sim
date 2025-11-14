'use client';

import { PatientInfo, VitalSigns } from '@/lib/types';

interface PatientViewProps {
  patientInfo: PatientInfo;
  vitalSigns: VitalSigns;
  showVitals: boolean;
}

export default function PatientView({
  patientInfo,
  vitalSigns,
  showVitals
}: PatientViewProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex items-start space-x-6">
        {/* Patient Avatar */}
        <div className="flex-shrink-0">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white text-3xl font-bold">
            {patientInfo.name.split(' ').map(n => n[0]).join('')}
          </div>
        </div>

        {/* Patient Info */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-800 mb-1">
            {patientInfo.name}
          </h2>
          <p className="text-gray-600 mb-4">
            {patientInfo.age} year old {patientInfo.gender}
          </p>

          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
            <p className="text-sm font-semibold text-yellow-800">Chief Complaint:</p>
            <p className="text-yellow-900">{patientInfo.chiefComplaint}</p>
          </div>

          {showVitals && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-4">
              <VitalSignCard
                label="HR"
                value={`${vitalSigns.heartRate} bpm`}
                alert={vitalSigns.heartRate > 100}
              />
              <VitalSignCard
                label="BP"
                value={vitalSigns.bloodPressure}
                alert={false}
              />
              <VitalSignCard
                label="RR"
                value={`${vitalSigns.respiratoryRate} /min`}
                alert={vitalSigns.respiratoryRate > 20}
              />
              <VitalSignCard
                label="Temp"
                value={`${vitalSigns.temperature}°C`}
                alert={vitalSigns.temperature > 38}
              />
              <VitalSignCard
                label="SpO2"
                value={`${vitalSigns.oxygenSaturation}%`}
                alert={vitalSigns.oxygenSaturation < 95}
              />
              {vitalSigns.pain && (
                <VitalSignCard
                  label="Pain"
                  value={vitalSigns.pain}
                  alert={false}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function VitalSignCard({
  label,
  value,
  alert
}: {
  label: string;
  value: string;
  alert: boolean;
}) {
  return (
    <div
      className={`p-3 rounded-lg border ${
        alert
          ? 'bg-red-50 border-red-300'
          : 'bg-gray-50 border-gray-200'
      }`}
    >
      <p className={`text-xs font-semibold ${alert ? 'text-red-600' : 'text-gray-500'}`}>
        {label}
      </p>
      <p className={`text-lg font-bold ${alert ? 'text-red-700' : 'text-gray-800'}`}>
        {value}
      </p>
    </div>
  );
}
