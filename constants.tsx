
import { NavItem } from './types';
import { MarketIcon, AiIcon, PortfolioIcon, LearnIcon, ToolsIcon } from './components/icons';

export const TABS: NavItem[] = [
  { id: 'market', label: 'Market', icon: MarketIcon },
  { id: 'ai-insights', label: 'AI Insights', icon: AiIcon },
  { id: 'portfolio', label: 'Portfolio', icon: PortfolioIcon },
  { id: 'learn', label: 'Learn', icon: LearnIcon },
  { id: 'tools', label: 'Tools', icon: ToolsIcon },
];
