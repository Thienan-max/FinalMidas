import React from 'react';
import { DecisionLog, GamePhase } from '../types';
import { Scroll, X } from 'lucide-react';
import { FormattedText } from './FormattedText';

interface JourneyModalProps {
  isOpen: boolean;
  onClose: () => void;
  logs: DecisionLog[];
  currentRoundIdx: number;
  totalRounds: number;
  phase: GamePhase;
}

export const JourneyModal: React.FC<JourneyModalProps> = ({
  isOpen,
  onClose,
  logs,
  currentRoundIdx,
  totalRounds,
  phase,
}) => {
  if (!isOpen) return null;

  // Calculate current progress for the progress bar
  const currentProgress = phase === 'simulation' ? currentRoundIdx + 1 : totalRounds;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative bg-[#121212] border-2 border-[#D4AF37] p-6 sm:p-8 max-w-3xl w-full max-h-[85vh] flex flex-col shadow-[0_0_50px_rgba(212,175,55,0.2)] my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/30">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 border border-[#D4AF37] bg-[#1a1a1a] flex items-center justify-center text-[#D4AF37]">
              <Scroll className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-light text-gray-100 uppercase tracking-wider">
                HÀNH TRÌNH TRỊ VÌ
              </h3>
              <p className="text-xs font-sans text-gray-400">
                Nhật ký các sắc lệnh đã ban hành đến thời điểm hiện tại
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 border border-gray-600 hover:border-[#D4AF37] text-gray-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="my-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
              Tiến trình
            </span>
            <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
              Giai đoạn {currentProgress} / {totalRounds}
            </span>
          </div>
          <div className="h-1 bg-gray-800 w-full overflow-hidden">
            <div
              className="h-full bg-[#D4AF37] transition-all duration-1000 ease-out"
              style={{ width: `${(currentProgress / totalRounds) * 100}%` }}
            />
          </div>
        </div>

        {/* Logs List */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4 my-2">
          {logs.length === 0 ? (
            <div className="text-center py-12 text-gray-400 text-sm font-sans italic border border-[#D4AF37]/10 bg-[#151515] p-6">
              Bệ hạ chưa ban sắc lệnh nào. Hành trình sẽ được ghi lại tại đây khi ngài đưa ra quyết định đầu tiên.
            </div>
          ) : (
            <>
              {logs.map((log, index) => (
                <div
                  key={index}
                  className="bg-[#151515] border border-[#D4AF37]/20 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-[#D4AF37]/10 pb-2">
                    <h4 className="text-[10px] font-sans uppercase tracking-widest text-[#D4AF37]">
                      {log.roundTitle}
                    </h4>
                    <span className="text-[9px] font-sans uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-0.5 border border-[#D4AF37]/30">
                      Giai đoạn {index + 1}
                    </span>
                  </div>
                  
                  <div>
                    <h3 className="text-base font-serif font-light text-amber-300 uppercase tracking-wide">
                      {log.chosenOptionTitle}
                    </h3>
                  </div>

                  <div className="text-xs text-gray-300 leading-relaxed font-serif italic border-l-2 border-[#D4AF37]/40 pl-3 line-clamp-2">
                    <FormattedText text={`"${log.advisorQuote}"`} />
                  </div>

                  {log.mythEcho && (
                    <div className="text-[11px] font-sans text-gray-500 pt-1">
                      {log.mythEcho}
                    </div>
                  )}
                </div>
              ))}

              {/* Placeholder for unplayed rounds */}
              {phase === 'simulation' && logs.length < totalRounds && (
                <div className="bg-[#121212] border border-dashed border-gray-700 p-4 opacity-50 flex items-center justify-center">
                  <span className="text-gray-500 text-xs font-sans uppercase tracking-widest">
                    Chưa ban sắc lệnh
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 mt-2 border-t border-[#D4AF37]/30 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer"
          >
            Đóng Hành Trình
          </button>
        </div>
      </div>
    </div>
  );
};
