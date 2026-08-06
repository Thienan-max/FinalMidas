import React, { useEffect, useRef, useState } from 'react';
import { X, ListTree, ChevronDown, ChevronRight } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { knowledgeData, KnowledgeSection } from '../data/knowledgeData';
import { FormattedText } from './FormattedText';

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AccordionSection: React.FC<{ section: KnowledgeSection; defaultOpen?: boolean }> = ({ section, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const toggleOpen = () => {
    soundFx.playClickSound();
    setIsOpen(!isOpen);
  };

  const isTopLevel = section.id.match(/^[IVX]+$/);

  return (
    <div className={`border border-[#D4AF37]/20 ${isTopLevel ? 'mb-4 bg-[#1a1a1a]' : 'mb-2 bg-[#151515]'} overflow-hidden`}>
      <button
        onClick={toggleOpen}
        className={`flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-white/5 ${
          isOpen ? (isTopLevel ? 'border-b border-[#D4AF37]/30 bg-[#222]' : 'border-b border-[#D4AF37]/20') : ''
        }`}
      >
        <span className={`font-semibold ${isTopLevel ? 'text-lg text-[#D4AF37]' : 'text-base text-gray-200'}`}>
          {section.title}
        </span>
        <span className="ml-4 shrink-0 text-[#D4AF37]">
          {isOpen ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
        </span>
      </button>

      {isOpen && (
        <div className={`p-4 ${isTopLevel ? 'space-y-4' : 'space-y-2'}`}>
          {section.content && (
            <div className="prose prose-invert max-w-none text-gray-300 leading-relaxed text-sm sm:text-base">
              <FormattedText text={section.content} />
            </div>
          )}
          {section.subsections && section.subsections.length > 0 && (
            <div className="mt-3 flex flex-col pl-2 sm:pl-4 border-l border-[#D4AF37]/20 space-y-3">
              {section.subsections.map((sub) => (
                <AccordionSection key={sub.id} section={sub} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const DetailModal: React.FC<DetailModalProps> = ({ isOpen, onClose }) => {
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
        className="relative flex w-full max-w-4xl flex-col border border-[#D4AF37]/50 bg-[#121212] shadow-2xl shadow-black max-h-full"
        style={{
          boxShadow: '0 0 40px rgba(212, 175, 55, 0.1), inset 0 0 20px rgba(0, 0, 0, 0.8)'
        }}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#D4AF37]/30 bg-[#1a1a1a] p-4 sm:p-5">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center border border-[#D4AF37]/40 bg-[#D4AF37]/10">
              <ListTree className="h-5 w-5 text-[#D4AF37]" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-widest text-[#D4AF37] uppercase sm:text-2xl">
                Chi Tiết Báo Cáo
              </h2>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37]/60 mt-0.5">
                Tiểu luận Nghịch Lý Midas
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
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0a0a0a]">
          {knowledgeData.map((section) => (
            <AccordionSection key={section.id} section={section} />
          ))}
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
