import React from "react";
import { Volume2, VolumeX, BookOpen, RotateCcw, Scroll, FileText, List } from "lucide-react";
import { soundFx } from "../utils/audio";

interface HeaderProps {
  currentPhase: string;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenGlossary: () => void;
  onOpenJourney: () => void;
  onOpenSummary: () => void;
  onOpenDetail: () => void;
  onRestart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPhase,
  soundEnabled,
  onToggleSound,
  onOpenGlossary,
  onOpenJourney,
  onOpenSummary,
  onOpenDetail,
  onRestart,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#D4AF37]/70 bg-[#121212]/95 px-3 py-3 shadow-xl backdrop-blur-md sm:px-4 lg:px-10">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between">
        {/* Logo & Title */}
        <div
          className="flex min-w-0 cursor-pointer items-center gap-2.5 sm:gap-3.5"
          onClick={onRestart}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#121212] text-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.25)] sm:h-10 sm:w-10">
            <span className="text-xl leading-none">♚</span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center space-x-2">
              <h1 className="truncate text-sm font-medium uppercase tracking-[0.13em] text-[#D4AF37] sm:text-base sm:tracking-[0.18em] lg:text-lg">
                <span className="sm:hidden">MIDAS</span>
                <span className="hidden sm:inline">NGHỊCH LÝ MIDAS</span>
              </h1>
            </div>
            <p className="hidden text-[10px] uppercase tracking-widest text-[#D4AF37]/70 lg:block">
              Mô phỏng Kinh tế & Tiền tệ Hoàng gia
            </p>
          </div>
        </div>

        {/* Status Indicator & Action Buttons */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          {currentPhase !== "title" && (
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
          {currentPhase !== "title" && (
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
          )}

          {/* Summary Button */}
          {currentPhase !== "title" && (
            <button
              onClick={() => {
                soundFx.playClickSound();
                onOpenSummary();
              }}
              id="open-summary-btn"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs tracking-wider uppercase font-sans border border-[#D4AF37] transition-all shadow-sm active:scale-95 cursor-pointer"
              title="Mở Tóm tắt Kiến thức"
            >
              <FileText className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden md:inline">Tóm tắt</span>
            </button>
          )}

          {/* Detail Button */}
          {currentPhase !== "title" && (
            <button
              onClick={() => {
                soundFx.playClickSound();
                onOpenDetail();
              }}
              id="open-detail-btn"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs tracking-wider uppercase font-sans border border-[#D4AF37] transition-all shadow-sm active:scale-95 cursor-pointer"
              title="Mở Chi tiết Báo cáo"
            >
              <List className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden md:inline">Chi tiết</span>
            </button>
          )}

          {/* Sound Toggle */}
          <button
            onClick={() => {
              onToggleSound();
            }}
            id="toggle-sound-btn"
            className="p-1.5 rounded bg-[#121212] hover:bg-[#252525] text-[#D4AF37] border border-[#D4AF37]/40 transition-all hover:border-[#D4AF37] shadow-sm active:scale-95 cursor-pointer"
            title={soundEnabled ? "Tắt âm thanh" : "Mở âm thanh"}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#D4AF37]" />
            ) : (
              <VolumeX className="w-4 h-4 text-stone-500" />
            )}
          </button>

          {/* Reset Button */}
          {currentPhase !== "title" && (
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
