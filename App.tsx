
import React, { useState } from 'react';
import { Tab } from './types';
import { TABS } from './constants';
import BottomNav from './components/BottomNav';
import MarketView from './components/MarketView';
import AiInsightsView from './components/AiInsightsView';
import PortfolioView from './components/PortfolioView';
import LearnView from './components/LearnView';
import ToolsView from './components/ToolsView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(TABS[0].id);

  const renderContent = () => {
    switch (activeTab) {
      case 'market':
        return <MarketView />;
      case 'ai-insights':
        return <AiInsightsView />;
      case 'portfolio':
        return <PortfolioView />;
      case 'learn':
        return <LearnView />;
      case 'tools':
        return <ToolsView />;
      default:
        return <MarketView />;
    }
  };

  return (
    <div className="min-h-screen bg-deep-blue flex flex-col">
      <header className="p-4 text-center">
        <h1 className="text-2xl font-bold text-neon-green tracking-wider">
          GospelTraderX
        </h1>
      </header>
      <main className="flex-grow p-4 md:p-6 overflow-auto pb-24">
        {renderContent()}
      </main>
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
