
import React from 'react';
import { BriefcaseIcon, PlusCircleIcon, TrendingUpIcon } from './icons';

const PortfolioView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-white">Portfolio</h2>
        <button className="flex items-center space-x-2 bg-neon-green/20 text-neon-green font-semibold py-2 px-4 rounded-full hover:bg-neon-green/30 transition">
          <PlusCircleIcon className="w-5 h-5" />
          <span>Connect Broker</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card-dark p-5 rounded-2xl">
          <p className="text-gray-400">Total Balance</p>
          <p className="text-4xl font-bold text-white">$15,482.70</p>
          <div className="flex items-center space-x-2 mt-2 text-green-400">
            <TrendingUpIcon className="w-5 h-5" />
            <span>+2.5% Today</span>
          </div>
        </div>
        <div className="bg-card-dark p-5 rounded-2xl">
          <p className="text-gray-400">Unrealized P/L</p>
          <p className="text-4xl font-bold text-green-400">+$378.15</p>
           <p className="text-gray-400 mt-2">Across 3 open positions</p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold text-white mb-4">Connected Accounts</h3>
        <div className="space-y-4">
          <div className="bg-card-dark p-4 rounded-xl flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <img src="https://picsum.photos/seed/oanda/40" alt="OANDA" className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-bold text-white">OANDA Account</p>
                <p className="text-sm text-gray-400">MT4 - 1029384</p>
              </div>
            </div>
            <p className="font-mono text-lg text-white">$10,120.45</p>
          </div>
          <div className="bg-card-dark p-4 rounded-xl flex justify-between items-center">
             <div className="flex items-center space-x-4">
              <img src="https://picsum.photos/seed/exness/40" alt="Exness" className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-bold text-white">Exness Pro</p>
                <p className="text-sm text-gray-400">MT5 - 5548321</p>
              </div>
            </div>
            <p className="font-mono text-lg text-white">$5,362.25</p>
          </div>
        </div>
      </div>
      
      <div>
        <h3 className="text-xl font-semibold text-white mb-4">Open Positions</h3>
        <p className="text-gray-400 text-center py-8 bg-card-dark rounded-2xl">No open positions to display.</p>
      </div>
    </div>
  );
};

export default PortfolioView;
