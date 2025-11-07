
import React from 'react';
import { TrendingUpIcon, NewspaperIcon } from './icons';

const AiInsightsView: React.FC = () => {
  const mockInsights = [
    {
      pair: 'EUR/USD',
      forecast: 'Likely to remain range-bound between 1.0750 and 1.0850 before the ECB announcement.',
      confidence: 68,
      sentiment: 'Neutral'
    },
    {
      pair: 'GBP/JPY',
      forecast: 'Strong bullish momentum expected to continue, targeting the 201.50 resistance level.',
      confidence: 82,
      sentiment: 'Positive'
    },
    {
      pair: 'XAU/USD (Gold)',
      forecast: 'Potential for a short-term pullback to the $2300 support zone due to a strengthening dollar.',
      confidence: 75,
      sentiment: 'Slightly Negative'
    }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-white">AI Market Insights</h2>
      <p className="text-gray-400">Daily forecasts powered by our machine learning models.</p>

      {mockInsights.map((insight, index) => (
        <div key={index} className="bg-card-dark rounded-2xl p-5 border border-neon-green/10">
          <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-neon-green">{insight.pair}</h3>
            <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
              insight.sentiment === 'Positive' ? 'bg-green-500/20 text-green-300' :
              insight.sentiment === 'Neutral' ? 'bg-yellow-500/20 text-yellow-300' :
              'bg-red-500/20 text-red-300'
            }`}>
              {insight.sentiment}
            </span>
          </div>
          <p className="text-gray-300 mt-3 mb-4">{insight.forecast}</p>
          <div className="flex items-center space-x-2 text-gray-400">
            <TrendingUpIcon className="w-5 h-5" />
            <span>Confidence: <span className="font-bold text-white">{insight.confidence}%</span></span>
          </div>
        </div>
      ))}

      <div className="bg-card-dark rounded-2xl p-5 border border-neon-green/10">
        <div className="flex items-center space-x-3">
          <NewspaperIcon className="w-8 h-8 text-neon-green" />
          <div>
            <h3 className="text-xl font-bold text-white">News Sentiment Analyzer</h3>
            <p className="text-gray-400">Feature coming soon...</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AiInsightsView;
