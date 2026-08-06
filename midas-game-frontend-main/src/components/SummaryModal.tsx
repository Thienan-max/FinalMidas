import React, { useEffect, useRef } from 'react';
import { X, BookOpen } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { knowledgeSummary } from '../data/knowledgeData';
import { FormattedText } from './FormattedText';

interface SummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SummaryModal: React.FC<SummaryModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      soundFx.playClickSound();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6 backdrop-blur-sm">
      <div 
        ref={modalRef}
        className="relative flex w-full max-w-3xl flex-col border border-[#D4AF37]/50 bg-[#121212] shadow-2xl shadow-black max-h-full"
        style={{
          boxShadow: '0 0 40px rgba(212, 175, 55, 0.1), inset 0 0 20px rgba(0, 0, 0, 0.8)'
        }}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#D4AF37]/30 bg-[#1a1a1a] p-4 sm:p-5">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#D4AF37]/40 bg-[#D4AF37]/10">
              <BookOpen className="h-5 w-5 text-[#D4AF37]" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-widest text-[#D4AF37] uppercase sm:text-2xl">
                Tóm Tắt Báo Cáo
              </h2>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]/60 mt-0.5">
                Nghịch Lý Midas
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              soundFx.playClickSound();
              onClose();
            }}
            className="group p-2 transition-colors hover:bg-white/10"
          >
            <X className="h-6 w-6 text-stone-400 group-hover:text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8">
          <div className="prose prose-invert max-w-none">
            <div className="bg-[#181818] border-l-4 border-[#D4AF37] p-5 sm:p-8 leading-relaxed text-lg text-gray-200">
              <FormattedText text={knowledgeSummary} />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#D4AF37]/30 bg-[#1a1a1a] p-4 sm:p-5 flex justify-end">
          <button
            onClick={() => {
              soundFx.playClickSound();
              onClose();
            }}
            className="border border-[#D4AF37] bg-[#D4AF37]/10 px-8 py-2.5 text-sm font-bold tracking-[0.2em] text-[#D4AF37] uppercase transition-all hover:bg-[#D4AF37] hover:text-black"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
