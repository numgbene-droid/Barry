
import React from 'react';
import { BookOpenIcon, ChatBubbleLeftRightIcon, AcademicCapIcon } from './icons';

const LearnView: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold text-white">AI Forex Tutor</h2>
      <p className="text-gray-400">Your personalized trading coach. Ask anything!</p>

      {/* Chat interface mock */}
      <div className="bg-card-dark rounded-2xl p-4 min-h-[400px] flex flex-col">
        <div className="flex-grow space-y-4">
            <div className="flex items-start space-x-3">
              <div className="bg-neon-green/20 text-neon-green rounded-full w-10 h-10 flex-shrink-0 flex items-center justify-center font-bold">AI</div>
              <div>
                  <div className="bg-deep-blue/60 p-3 rounded-lg rounded-tl-none">
                      <p className="text-white">
                          Welcome! I'm here to help you learn. What forex concept would you like to understand today?
                      </p>
                  </div>
              </div>
            </div>
             <div className="flex items-start space-x-3">
              <div className="bg-neon-green/20 text-neon-green rounded-full w-10 h-10 flex-shrink-0 flex items-center justify-center font-bold">AI</div>
              <div>
                  <div className="bg-deep-blue/60 p-3 rounded-lg rounded-tl-none">
                      <p className="text-white">
                          Based on your last trade, we could review the risk-reward ratio. Would you like me to explain why it was risky?
                      </p>
                  </div>
              </div>
            </div>
        </div>
        <div className="mt-4">
            <div className="relative">
                <input 
                  type="text"
                  placeholder="Ask your AI Tutor..."
                  className="w-full bg-deep-blue border border-gray-600 rounded-full py-3 px-5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-neon-green"
                  disabled
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-neon-green p-2 rounded-full text-deep-blue" disabled>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </button>
            </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card-dark p-4 rounded-xl flex items-center space-x-3">
          <BookOpenIcon className="w-8 h-8 text-neon-green" />
          <div>
            <p className="font-bold text-white">Lessons</p>
            <p className="text-sm text-gray-400">Interactive modules</p>
          </div>
        </div>
        <div className="bg-card-dark p-4 rounded-xl flex items-center space-x-3">
          <AcademicCapIcon className="w-8 h-8 text-neon-green" />
          <div>
            <p className="font-bold text-white">Quizzes</p>
            <p className="text-sm text-gray-400">Test your knowledge</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearnView;
