import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import OpenerGenerator from './components/OpenerGenerator';
import ReplyAssistant from './components/ReplyAssistant';
import ChatCoach from './components/ChatCoach';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.OPENERS);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.OPENERS:
        return <OpenerGenerator />;
      case Tab.REPLY:
        return <ReplyAssistant />;
      case Tab.COACH:
        return <ChatCoach />;
      default:
        return <OpenerGenerator />;
    }
  };

  return (
    <div className="min-h-screen w-full bg-dark-bg text-slate-200 font-sans overflow-hidden">
      {/* Background Effects */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] rounded-full bg-primary-900/20 blur-[80px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[250px] h-[250px] rounded-full bg-blue-900/10 blur-[60px]"></div>
      </div>

      <main className="w-full h-full max-w-md mx-auto relative">
        {renderContent()}
      </main>

      <BottomNav currentTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default App;