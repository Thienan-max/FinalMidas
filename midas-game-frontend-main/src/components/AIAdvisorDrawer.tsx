import React from 'react';
import { AdvisorMessage, DecisionLog, EconomicMetrics } from '../types';
import { Bot, X } from 'lucide-react';
import { AdvisorConversation } from './AdvisorConversation';

interface AIAdvisorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  logs: DecisionLog[];
  metrics: EconomicMetrics;
  title: string;
  welcomeVariant: 'fresh' | 'mid-game' | 'completed';
  messages: AdvisorMessage[];
  setMessages: React.Dispatch<React.SetStateAction<AdvisorMessage[]>>;
}

export const AIAdvisorDrawer: React.FC<AIAdvisorDrawerProps> = ({
  isOpen,
  onClose,
  logs,
  metrics,
  title,
  welcomeVariant,
  messages,
  setMessages,
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Drawer Panel */}
      <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[420px] bg-[#121212] border-t-2 sm:border-t-0 sm:border-l-2 border-[#D4AF37] shadow-[0_0_50px_rgba(212,175,55,0.15)] flex flex-col mt-auto sm:mt-0 h-[85vh] sm:h-full animate-in slide-in-from-bottom sm:slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-[#D4AF37]/30 shrink-0 bg-[#151515]">
          <div className="flex items-center space-x-2">
            <Bot className="w-5 h-5 text-[#D4AF37]" />
            <h3 className="text-sm font-serif font-semibold text-gray-100 uppercase tracking-wider">
              CỐ VẤN HOÀNG GIA
            </h3>
          </div>
          
          <button
            onClick={onClose}
            className="p-1.5 border border-gray-600 hover:border-[#D4AF37] text-gray-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Conversation Content */}
        <div className="flex-1 overflow-hidden p-2 sm:p-4">
          <AdvisorConversation 
            logs={logs} 
            metrics={metrics} 
            title={title} 
            welcomeVariant={welcomeVariant} 
            messages={messages} 
            setMessages={setMessages} 
          />
        </div>
      </div>
    </>
  );
};
