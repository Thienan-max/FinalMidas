import React, { useState } from 'react';
import { GameRound, ChoiceOption } from '../types';
import { Sparkles, History, Scroll, CheckCircle2, ChevronRight } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { FormattedText } from './FormattedText';

interface RoundViewProps {
  round: GameRound;
  roundIndex: number;
  totalRounds: number;
  onSelectOption: (option: ChoiceOption) => void;
}

export const RoundView: React.FC<RoundViewProps> = ({
  round,
  roundIndex,
  totalRounds,
  onSelectOption,
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const handleChoose = (option: ChoiceOption) => {
    soundFx.playCoinSound();
    onSelectOption(option);
  };

  const activeOption = round.options.find((o) => o.id === selectedOptionId) || round.options[0];

  return (
    <div id={`round-view-${round.id}`} className="max-w-7xl mx-auto my-4 space-y-6">
      {/* Main Container Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#121212] border-2 border-[#D4AF37]/80 shadow-2xl relative overflow-hidden">
        
        {/* Left Column (8 cols): Phase, Title, Scenario, Options */}
        <div className="lg:col-span-8 p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#D4AF37]/30">
          <div>
            {/* Header Phase indicator */}
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[#D4AF37] text-xs font-sans tracking-[0.3em] uppercase font-semibold">
                Giai đoạn {roundIndex + 1} / {totalRounds}
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37] to-transparent" />
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl mb-4 font-light font-serif leading-tight text-gray-100">
              {round.title}
            </h2>

            <p className="text-lg font-serif italic text-[#D4AF37] mb-6">
              {round.subtitle}
            </p>

            {/* Narrative Intro (P0) */}
            {round.narrativeIntro && (
              <p className="text-sm font-serif italic text-gray-400 mb-6">
                {round.narrativeIntro}
              </p>
            )}

            {/* Scenario Description */}
            <div className="text-base sm:text-lg text-gray-300 leading-relaxed mb-8 font-sans">
              <FormattedText text={round.scenario} />
            </div>

            {/* Historical Parallel */}
            <div className="mb-8 p-4 bg-[#151515] border-l-2 border-[#D4AF37] text-xs sm:text-sm text-gray-300 flex items-start space-x-3 font-serif italic">
              <History className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
              <div className="flex-1">
                <FormattedText text={round.historicalNote} />
              </div>
            </div>
          </div>

          {/* Options Selection */}
          <div>
            <div className="flex items-center space-x-2 text-xs font-semibold text-[#D4AF37] uppercase tracking-[0.2em] mb-4">
              <Scroll className="w-4 h-4 text-[#D4AF37]" />
              <span>Sắc Lệnh Quyết Định Hoàng Gia:</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {round.options.map((option) => {
                const isSelected = selectedOptionId === option.id;

                return (
                  <div
                    key={option.id}
                    onClick={() => setSelectedOptionId(option.id)}
                    className={`p-4 border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_20px_rgba(212,175,55,0.2)]'
                        : 'border-[#D4AF37]/30 bg-[#151515] hover:border-[#D4AF37]/70 hover:bg-[#1a1a1a]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          {option.advisorRole && (
                            <span className="text-[10px] text-[#D4AF37] tracking-wider uppercase font-sans mb-1 block">
                              Phe Đề Xuất: {option.advisorRole}
                            </span>
                          )}
                          <h3 className="text-sm font-serif font-bold text-gray-100 pr-2">
                            {option.title}
                          </h3>
                        </div>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />}
                      </div>

                      <div className="text-xs text-gray-400 leading-relaxed mb-3 font-sans">
                        <FormattedText text={option.description} />
                      </div>

                      <div className="p-2 bg-black/40 border border-[#D4AF37]/20 text-[10px] text-gray-300 mb-3 font-sans">
                        <span className="text-[#D4AF37] font-semibold block mb-0.5">Tiền lệ:</span>
                        <FormattedText text={option.historicalContext} />
                      </div>
                    </div>

                    <div>
                      <div className="mb-3 text-[10px] uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 border border-[#D4AF37]/20 inline-block font-sans">
                        {option.economicConcept}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleChoose(option);
                        }}
                        className={`w-full py-2.5 px-3 border border-[#D4AF37] transition-all tracking-widest uppercase text-xs font-semibold flex items-center justify-center space-x-1 cursor-pointer ${
                          isSelected
                            ? 'bg-[#D4AF37] text-black hover:bg-yellow-400'
                            : 'bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37]'
                        }`}
                      >
                        <span>Ban Sắc Lệnh</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Advisor Counsel & Projections */}
        <aside className="lg:col-span-4 bg-[#1a1a1a] p-6 sm:p-8 flex flex-col justify-between relative">
          <div className="space-y-6">
            <div>
              <h3 className="text-[#D4AF37] text-xs tracking-[0.2em] uppercase mb-4 font-sans font-semibold">
                Lời Khuyên Của Cố Vấn
              </h3>
              <div className="p-6 border border-[#D4AF37]/30 bg-black/40 rounded-sm italic text-gray-300 leading-relaxed relative font-serif text-sm sm:text-base">
                "{activeOption.advisorQuote}"
                {activeOption.mythEcho && (
                  <p className="mt-4 text-xs text-gray-500 italic">
                    {activeOption.mythEcho}
                  </p>
                )}
                <span className="absolute -bottom-2 -right-2 text-3xl text-[#D4AF37] opacity-20 font-serif">"</span>
              </div>
            </div>

            <div className="space-y-3 p-4 bg-[#151515] border border-[#D4AF37]/20">
              <h3 className="text-[#D4AF37] text-xs tracking-widest uppercase font-sans font-semibold">
                Khái Niệm Kinh Tế Hiện Hành
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed font-sans">
                {activeOption.economicConcept}
              </p>
              <div className="h-1 bg-gray-800 w-full overflow-hidden mt-2">
                <div className="h-full bg-[#D4AF37] w-3/4 animate-pulse"></div>
              </div>
              <p className="text-[10px] text-gray-500 font-sans tracking-wider uppercase">
                Mức độ tác động chính sách mô phỏng: Cao
              </p>
            </div>
          </div>

          <div className="mt-8 p-4 border-t border-[#D4AF37]/20 text-center">
            <span className="text-[10px] text-[#D4AF37] tracking-[0.2em] uppercase font-sans">
              Vòng {roundIndex + 1} / {totalRounds} • Năm Vương Quốc {10 + roundIndex * 2}
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
