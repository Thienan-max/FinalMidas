import React, { useState } from 'react';
import { DecisionLog } from '../types';
import { Sparkles, ArrowRight, ChevronDown, ChevronUp } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { FormattedText } from './FormattedText';
import { GLOSSARY_TERMS } from '../data/glossaryData';

interface RoundResultModalProps {
  log: DecisionLog;
  onNextRound: () => void;
  isLastRound: boolean;
}

export const RoundResultModal: React.FC<RoundResultModalProps> = ({
  log,
  onNextRound,
  isLastRound,
}) => {
  const [showFormula, setShowFormula] = useState(false);
  const glossaryTerm = log.glossaryTermId 
    ? GLOSSARY_TERMS.find(t => t.term === log.glossaryTermId)
    : GLOSSARY_TERMS.find(t => t.term === log.economicConcept);
  const metricItems = [
    {
      label: 'Dự Trữ Vàng',
      prev: log.previousMetrics.goldReserves,
      next: log.newMetrics.goldReserves,
      delta: log.deltas.goldReserves,
      unit: 'oz',
    },
    {
      label: 'Cung Tiền Tệ',
      prev: log.previousMetrics.moneySupply,
      next: log.newMetrics.moneySupply,
      delta: log.deltas.moneySupply,
      unit: 'florin',
    },
    {
      label: 'Sản Lượng Thực',
      prev: log.previousMetrics.realOutput,
      next: log.newMetrics.realOutput,
      delta: log.deltas.realOutput,
      unit: 'chỉ số',
    },
    {
      label: 'Mức Giá (CPI)',
      prev: log.previousMetrics.priceLevel,
      next: log.newMetrics.priceLevel,
      delta: log.deltas.priceLevel,
      unit: 'chỉ số',
      invertGood: true,
    },
    {
      label: 'Niềm Tin Công Chúng',
      prev: log.previousMetrics.publicTrust,
      next: log.newMetrics.publicTrust,
      delta: log.deltas.publicTrust,
      unit: '%',
    },
    {
      label: 'Mức Sống Dân Chúng',
      prev: log.previousMetrics.livingStandard,
      next: log.newMetrics.livingStandard,
      delta: log.deltas.livingStandard,
      unit: 'chỉ số',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative bg-[#121212] border-2 border-[#D4AF37] p-6 sm:p-8 max-w-3xl w-full shadow-[0_0_50px_rgba(212,175,55,0.2)] my-8">
        {/* Header */}
        <div className="flex items-center space-x-3.5 mb-5 pb-4 border-b border-[#D4AF37]/30">
          <div className="w-10 h-10 border-2 border-[#D4AF37] rounded-full flex items-center justify-center text-[#D4AF37] bg-[#1a1a1a] shrink-0">
            <span className="text-xl">♚</span>
          </div>
          <div>
            <div className="text-[10px] uppercase font-sans tracking-[0.2em] text-[#D4AF37]">
              Sắc Lệnh Đã Thực Thi • Tác Động Kinh Tế Trực Tiếp
            </div>
            <h3 className="text-xl sm:text-2xl font-serif font-light text-gray-100 uppercase tracking-wide">
              {log.chosenOptionTitle}
            </h3>
          </div>
        </div>

        {/* Advisor Commentary Box */}
        <div className="bg-[#151515] border border-[#D4AF37]/30 p-5 mb-6 relative">
          <div className="flex items-center space-x-2 text-[10px] font-sans text-[#D4AF37] uppercase tracking-[0.2em] mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Đánh Giá Của Cố Vấn Hoàng Gia</span>
          </div>
          <div className="text-sm sm:text-base font-serif italic text-gray-300 leading-relaxed">
            <FormattedText text={`"${log.advisorQuote}"`} />
          </div>
          {log.mythEcho && (
            <p className="mt-3 text-xs text-gray-500 italic">
              {log.mythEcho}
            </p>
          )}
          <div className="mt-4 flex flex-col space-y-2">
            <div className="inline-block px-2.5 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] uppercase font-sans tracking-wider border border-[#D4AF37]/30 self-start">
              Nguyên lý: {log.economicConcept}
            </div>
            
            {glossaryTerm && (
              <div className="pt-2">
                <button
                  onClick={() => setShowFormula(!showFormula)}
                  className="flex items-center space-x-1 text-xs text-gray-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  <span>Xem dưới lớp vỏ</span>
                  {showFormula ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                </button>
                
                {showFormula && (
                  <div className="mt-2 p-3 bg-black/50 border border-gray-800 text-xs font-sans text-gray-300">
                    <p className="mb-2"><strong className="text-[#D4AF37]">Khái niệm:</strong> {glossaryTerm.definition}</p>
                    {glossaryTerm.formula && (
                      <p className="mb-2"><strong className="text-[#D4AF37]">Công thức:</strong> <code className="text-emerald-400 bg-gray-900 px-1 py-0.5">{glossaryTerm.formula}</code></p>
                    )}
                    <p><strong className="text-[#D4AF37]">Tiền lệ:</strong> {glossaryTerm.historicalExample}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Metric Delta Grid */}
        <div className="mb-6">
          <h4 className="text-[10px] font-sans text-[#D4AF37] uppercase tracking-[0.2em] mb-3">
            Điều Chỉnh Sổ Sách Vương Quốc
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {metricItems.map((item) => {
              const hasDelta = item.delta !== 0;
              const isGood = item.invertGood ? item.delta < 0 : item.delta > 0;

              return (
                <div
                  key={item.label}
                  className="bg-[#181818] border border-[#D4AF37]/20 p-3 flex flex-col justify-between"
                >
                  <span className="text-[10px] font-sans uppercase tracking-wider text-gray-400">{item.label}</span>
                  <div className="flex items-baseline justify-between mt-1">
                    <span className="text-sm font-bold font-sans text-gray-100">
                      {item.next.toLocaleString()} {item.unit}
                    </span>
                    {hasDelta && (
                      <span
                        className={`text-[10px] font-sans font-semibold px-1.5 py-0.5 ${
                          isGood
                            ? 'text-emerald-400'
                            : 'text-rose-400'
                        }`}
                      >
                        {item.delta > 0 ? `↑ +${item.delta}` : `↓ ${item.delta}`}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            soundFx.playCoinSound();
            onNextRound();
          }}
          id="proceed-next-round-btn"
          className="w-full py-4 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] font-semibold text-xs tracking-[0.2em] uppercase transition-all flex items-center justify-center space-x-2 cursor-pointer"
        >
          <span>{isLastRound ? 'Chuyển Đến Báo Cáo Cuối Nhiệm Kỳ' : 'Chuyển Đến Vòng Tiếp Theo'}</span>
          <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
        </button>
      </div>
    </div>
  );
};
