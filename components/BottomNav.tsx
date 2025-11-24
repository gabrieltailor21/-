import React from 'react';
import { MessageSquareHeart, Sparkles, Bot } from 'lucide-react';
import { Tab } from '../types';

interface BottomNavProps {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange }) => {
  const getTabClass = (tab: Tab) => {
    const isActive = currentTab === tab;
    return `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors duration-200 ${
      isActive ? 'text-primary-500' : 'text-slate-400 hover:text-slate-200'
    }`;
  };

  return (
    <div className="fixed bottom-0 left-0 w-full h-16 bg-dark-surface border-t border-slate-700/50 backdrop-blur-md z-50">
      <div className="flex justify-around items-center h-full max-w-md mx-auto px-4">
        <button onClick={() => onTabChange(Tab.OPENERS)} className={getTabClass(Tab.OPENERS)}>
          <Sparkles size={24} className={currentTab === Tab.OPENERS ? 'fill-current' : ''} />
          <span className="text-xs font-medium">开场白</span>
        </button>
        <button onClick={() => onTabChange(Tab.REPLY)} className={getTabClass(Tab.REPLY)}>
          <MessageSquareHeart size={24} className={currentTab === Tab.REPLY ? 'fill-current' : ''} />
          <span className="text-xs font-medium">回消息</span>
        </button>
        <button onClick={() => onTabChange(Tab.COACH)} className={getTabClass(Tab.COACH)}>
          <Bot size={24} className={currentTab === Tab.COACH ? 'fill-current' : ''} />
          <span className="text-xs font-medium">AI教练</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;