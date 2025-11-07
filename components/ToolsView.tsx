
import React from 'react';
import { Cog6ToothIcon, CalculatorIcon, DocumentTextIcon, QuestionMarkCircleIcon } from './icons';

const ToolsView: React.FC = () => {
  const tools = [
    { name: 'Risk Calculator', icon: CalculatorIcon, status: 'Coming Soon' },
    { name: 'Fee Reports', icon: DocumentTextIcon, status: 'Coming Soon' },
    { name: 'Settings', icon: Cog6ToothIcon, status: 'Available' },
    { name: 'Help Center', icon: QuestionMarkCircleIcon, status: 'Available' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-white">Tools & Settings</h2>
      <p className="text-gray-400">Utilities to enhance your trading workflow.</p>

      <div className="space-y-4">
        {tools.map((tool) => (
          <div key={tool.name} className="bg-card-dark p-4 rounded-xl flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <tool.icon className="w-7 h-7 text-neon-green" />
              <p className="text-lg font-medium text-white">{tool.name}</p>
            </div>
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                tool.status === 'Available' ? 'bg-neon-green/20 text-neon-green' : 'bg-gray-600/50 text-gray-400'
            }`}>
              {tool.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ToolsView;
