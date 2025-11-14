'use client';

import { StudentAction } from '@/lib/types';

interface DecisionLogProps {
  actions: StudentAction[];
}

export default function DecisionLog({ actions }: DecisionLogProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Action Log
      </h3>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {actions.length === 0 && (
          <p className="text-gray-500 text-sm italic">No actions yet</p>
        )}

        {actions.map((action, index) => (
          <div
            key={action.id}
            className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200"
          >
            <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-semibold">
              {index + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded ${
                    action.phase === 'history'
                      ? 'bg-purple-100 text-purple-700'
                      : action.phase === 'physical'
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {action.phase.toUpperCase()}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(action.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <p className="text-sm text-gray-700">{action.content}</p>
              {action.physicalExamType && (
                <p className="text-xs text-gray-500 mt-1">
                  Type: {action.physicalExamType}
                  {action.bodyArea && ` • Area: ${action.bodyArea.replace(/_/g, ' ')}`}
                  {action.lungZone && ` • Zone: ${action.lungZone.replace(/_/g, ' ')}`}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
