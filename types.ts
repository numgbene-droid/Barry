// Fix: Import React to make the JSX namespace available for JSX.Element.
import React from 'react';

export type Tab = 'market' | 'ai-insights' | 'portfolio' | 'learn' | 'tools';

export interface NavItem {
  id: Tab;
  label: string;
  icon: (props: { className?: string }) => JSX.Element;
}

export interface AnalysisResult {
  pattern: {
    name: string;
    description: string;
  };
  prediction: {
    direction: 'Bullish' | 'Bearish' | 'Neutral';
    confidence: number; // Percentage
    summary: string;
  };
  levels: {
    entry: string;
    stopLoss: string;
    takeProfit: string;
  };
}
