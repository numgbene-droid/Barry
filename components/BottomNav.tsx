
import React from 'react';
import { Tab } from '../types';
import { TABS } from '../constants';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card-dark border-t border-neon-green/20 shadow-lg z-50">
      <div className="flex justify-around max-w-2xl mx-auto">
        {TABS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center w-full pt-3 pb-2 transition-colors duration-200 ${
              activeTab === item.id ? 'text-neon-green' : 'text-gray-400 hover:text-white'
            }`}
          >
            <item.icon className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{item.label}</span>
            {activeTab === item.id && (
              <div className="w-8 h-1 bg-neon-green rounded-full mt-1"></div>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
