import React from 'react';
import { Bot } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface AdvisorFABProps {
  onClick: () => void;
}

export const AdvisorFAB: React.FC<AdvisorFABProps> = ({ onClick }) => {
  return (
    <button
      onClick={() => {
        soundFx.playClickSound();
        onClick();
      }}
      id="advisor-fab-btn"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full border-2 border-[#D4AF37] bg-[#121212] text-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
      title="Hỏi Cố Vấn Hoàng Gia"
    >
      <Bot className="w-6 h-6" />
    </button>
  );
};
