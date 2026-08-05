import React from 'react';
import { Crown, Volume2, VolumeX, BookOpen, RotateCcw, Sparkles, Scroll } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface HeaderProps {
  currentPhase: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenGlossary: () => void;
  onOpenJourney: () => void;
  onRestart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPhase,
  soundEnabled,
  onToggleSound,
  onOpenGlossary,
  onOpenJourney,
  onRestart,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#1a1a1a]/95 backdrop-blur-md border-b border-[#D4AF37] px-4 lg:px-10 py-3.5 shadow-xl">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center space-x-3.5 cursor-pointer" onClick={onRestart}>
          <div className="w-10 h-10 border-2 border-[#D4AF37] rounded-full flex items-center justify-center text-[#D4AF37] bg-[#121212] shadow-[0_0_12px_rgba(212,175,55,0.25)] shrink-0">
            <span className="text-xl leading-none">♚</span>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-lg font-light tracking-[0.2em] text-[#D4AF37] font-serif uppercase">
                NGHỊCH LÝ MIDAS
              </h1>
            </div>
            <p className="text-[10px] tracking-widest text-[#D4AF37]/70 uppercase font-sans hidden sm:block">
              Mô phỏng Kinh tế & Tiền tệ Hoàng gia
            </p>
          </div>
        </div>

        {/* Status Indicator & Action Buttons */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          <div className="text-right hidden md:block border-r border-[#D4AF37]/30 pr-4">
            <p className="text-[10px] uppercase tracking-widest text-[#D4AF37] opacity-80">
              Trạng thái Mô phỏng
            </p>
            <p className="text-xs font-sans font-bold text-emerald-400 tracking-wider">
              ĐỘNG CƠ HOẠT ĐỘNG
            </p>
          </div>

          {currentPhase !== 'title' && (
            <button
              onClick={() => {
                soundFx.playClickSound();
                onOpenJourney();
              }}
              id="open-journey-btn"
              className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 bg-[#151515] hover:bg-[#1f1f1f] rounded border border-[#D4AF37]/40 hover:border-[#D4AF37] text-[10px] uppercase tracking-widest text-[#D4AF37] transition-all cursor-pointer"
              title="Xem lại các sắc lệnh đã ban hành"
            >
              <Scroll className="w-3 h-3 text-[#D4AF37]" />
              <span>Hành Trình</span>
            </button>
          )}

          {/* Glossary Button */}
          <button
            onClick={() => {
              soundFx.playClickSound();
              onOpenGlossary();
            }}
            id="open-glossary-btn"
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs tracking-wider uppercase font-sans border border-[#D4AF37] transition-all shadow-sm active:scale-95 cursor-pointer"
            title="Mở Thuật ngữ Kinh tế"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="hidden md:inline">Thuật ngữ</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={() => {
              onToggleSound();
            }}
            id="toggle-sound-btn"
            className="p-1.5 rounded bg-[#121212] hover:bg-[#252525] text-[#D4AF37] border border-[#D4AF37]/40 transition-all hover:border-[#D4AF37] shadow-sm active:scale-95 cursor-pointer"
            title={soundEnabled ? 'Tắt âm thanh' : 'Mở âm thanh'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#D4AF37]" />
            ) : (
              <VolumeX className="w-4 h-4 text-stone-500" />
            )}
          </button>

          {/* Reset Button */}
          {currentPhase !== 'title' && (
            <button
              onClick={() => {
                soundFx.playClickSound();
                onRestart();
              }}
              id="restart-game-btn"
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded bg-[#121212] hover:bg-[#222] text-amber-300 text-xs tracking-wider uppercase font-sans border border-[#D4AF37]/40 transition-all active:scale-95 cursor-pointer"
              title="Khởi động lại mô phỏng"
            >
              <RotateCcw className="w-3 h-3 text-[#D4AF37]" />
              <span className="hidden sm:inline">Chơi lại</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
