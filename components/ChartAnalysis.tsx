
import React from 'react';
import { AnalysisResult } from '../types';
import { TrendingUpIcon, TrendingDownIcon, TargetIcon, ShieldCheckIcon, AlertTriangleIcon } from './icons';

interface ChartAnalysisProps {
  result: AnalysisResult;
}

const ChartAnalysis: React.FC<ChartAnalysisProps> = ({ result }) => {
  const isBullish = result.prediction.direction === 'Bullish';
  const confidenceColor = result.prediction.confidence > 70 ? 'text-green-400' : result.prediction.confidence > 50 ? 'text-yellow-400' : 'text-red-400';

  return (
    <div className="w-full max-w-lg bg-card-dark rounded-2xl p-6 space-y-6 animate-fade-in">
      <div>
        <h3 className="text-xl font-bold text-neon-green">AI Analysis Complete</h3>
      </div>

      {/* Prediction */}
      <div className="bg-deep-blue/50 p-4 rounded-xl">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-3">
            {isBullish ? <TrendingUpIcon className="w-8 h-8 text-green-400" /> : <TrendingDownIcon className="w-8 h-8 text-red-400" />}
            <div>
              <p className="text-lg font-bold">Prediction</p>
              <p className={`text-2xl font-bold ${isBullish ? 'text-green-400' : 'text-red-400'}`}>
                {result.prediction.direction}
              </p>
            </div>
          </div>
          <div className="text-right">
             <p className="text-lg font-bold">Confidence</p>
             <p className={`text-2xl font-bold ${confidenceColor}`}>{result.prediction.confidence}%</p>
          </div>
        </div>
        <p className="text-gray-300 mt-3 text-sm">{result.prediction.summary}</p>
      </div>
      
      {/* Pattern */}
      <div className="bg-deep-blue/50 p-4 rounded-xl">
        <h4 className="font-semibold text-lg text-white mb-2">Identified Pattern: <span className="text-neon-green">{result.pattern.name}</span></h4>
        <p className="text-gray-400 text-sm">{result.pattern.description}</p>
      </div>

      {/* Levels */}
      <div>
        <h4 className="font-semibold text-lg text-white mb-3">Suggested Levels</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between bg-deep-blue/50 p-3 rounded-lg">
            <div className="flex items-center">
              <TargetIcon className="w-5 h-5 mr-3 text-neon-green" />
              <span className="font-medium text-gray-300">Entry</span>
            </div>
            <span className="font-mono text-white tracking-wider">{result.levels.entry}</span>
          </div>
          <div className="flex items-center justify-between bg-deep-blue/50 p-3 rounded-lg">
            <div className="flex items-center">
              <AlertTriangleIcon className="w-5 h-5 mr-3 text-red-400" />
              <span className="font-medium text-gray-300">Stop-Loss</span>
            </div>
            <span className="font-mono text-red-400 tracking-wider">{result.levels.stopLoss}</span>
          </div>
          <div className="flex items-center justify-between bg-deep-blue/50 p-3 rounded-lg">
            <div className="flex items-center">
              <ShieldCheckIcon className="w-5 h-5 mr-3 text-green-400" />
              <span className="font-medium text-gray-300">Take-Profit</span>
            </div>
            <span className="font-mono text-green-400 tracking-wider">{result.levels.takeProfit}</span>
          </div>
        </div>
      </div>
       <p className="text-xs text-gray-500 text-center pt-2">Disclaimer: This AI analysis is for informational purposes only and not financial advice. Trade responsibly.</p>
    </div>
  );
};

export default ChartAnalysis;
