import React from 'react';
import { AdvisorMessage, DecisionLog, EconomicMetrics } from '../types';
import { Bot, ArrowLeft, RotateCcw, BookOpen } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { AdvisorConversation } from './AdvisorConversation';

interface AIAdvisorChatProps {
  logs: DecisionLog[];
  metrics: EconomicMetrics;
  title: string;
  onBackToReport: () => void;
  onRestart: () => void;
  onOpenGlossary: () => void;
  messages: AdvisorMessage[];
  setMessages: React.Dispatch<React.SetStateAction<AdvisorMessage[]>>;
}

export const AIAdvisorChat: React.FC<AIAdvisorChatProps> = ({
  logs,
  metrics,
  title,
  onBackToReport,
  onRestart,
  onOpenGlossary,
  messages,
  setMessages,
}) => {
  return (
    <div id="ai-advisor-chat-container" className="max-w-4xl mx-auto py-6 px-4 space-y-4">
      {/* Top Header Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#151515] border border-[#D4AF37]/30 p-4 shadow-lg">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              soundFx.playClickSound();
              onBackToReport();
            }}
            id="back-to-report-btn"
            className="p-2 border border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#D4AF37] transition-colors cursor-pointer"
            title="Quay lại Báo cáo Cuối Nhiệm Kỳ"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5 text-[#D4AF37]" />
              <h2 className="text-lg font-serif uppercase tracking-wider text-gray-100">
                Cố Vấn Kinh Tế Hoàng Gia AI
              </h2>
            </div>
            <p className="text-xs font-sans text-gray-400">
              Chế độ suy ngẫm tương tác cho thời kỳ trị vì của Vua Midas
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              soundFx.playClickSound();
              onOpenGlossary();
            }}
            className="px-3 py-1.5 border border-gray-600 hover:border-[#D4AF37] text-gray-300 hover:text-[#D4AF37] text-xs font-sans uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-all"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="hidden sm:inline">Thuật ngữ</span>
          </button>

          <button
            onClick={() => {
              soundFx.playClickSound();
              onRestart();
            }}
            className="px-3 py-1.5 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-sans uppercase tracking-wider flex items-center space-x-1 cursor-pointer transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="hidden sm:inline">Chơi mới</span>
          </button>
        </div>
      </div>

      <AdvisorConversation 
        logs={logs} 
        metrics={metrics} 
        title={title} 
        welcomeVariant="completed" 
        messages={messages} 
        setMessages={setMessages} 
      />
    </div>
  );
};
