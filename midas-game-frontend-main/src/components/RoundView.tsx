import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  History,
  Sparkles,
} from "lucide-react";
import { ChoiceOption, GameRound } from "../types";
import { soundFx } from "../utils/audio";
import { FormattedText } from "./FormattedText";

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
  const [showContext, setShowContext] = useState(false);

  useEffect(() => {
    setSelectedOptionId(null);
    setShowContext(false);
  }, [round.id]);

  const activeOption = selectedOptionId
    ? (round.options.find((option) => option.id === selectedOptionId) ?? null)
    : null;

  const handleConfirm = () => {
    if (!activeOption) return;
    soundFx.playCoinSound();
    onSelectOption(activeOption);
  };

  return (
    <section
      id={`round-view-${round.id}`}
      className="overflow-hidden border border-[#D4AF37]/55 bg-[#101010] shadow-[0_24px_70px_rgba(0,0,0,0.35)]"
    >
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/20 bg-[#161616] px-5 py-3.5 sm:px-7">
        <div className="flex min-w-0 items-center gap-4">
          <span className="shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37] sm:text-sm">
            Vòng {roundIndex + 1} / {totalRounds}
          </span>
          <div className="hidden items-center gap-1.5 sm:flex">
            {Array.from({ length: totalRounds }).map((_, index) => (
              <span
                key={index}
                className={`h-1.5 w-8 ${
                  index <= roundIndex ? "bg-[#D4AF37]" : "bg-stone-700"
                }`}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowContext((value) => !value)}
          className="inline-flex items-center gap-2 border border-stone-700 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-stone-300 transition-colors hover:border-[#D4AF37]/70 hover:text-[#D4AF37]"
        >
          <History className="h-4 w-4" />
          <span>{showContext ? "Ẩn bối cảnh" : "Mở bối cảnh"}</span>
          {showContext ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      </header>

      <div className="px-5 pb-5 pt-6 sm:px-7 sm:pb-7 lg:px-9">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              {round.subtitle}
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-stone-100 sm:text-4xl lg:text-[2.75rem]">
              {round.title}
            </h2>
          </div>

          <div className="shrink-0 border-l-2 border-[#D4AF37] bg-[#D4AF37]/8 px-4 py-2.5 lg:max-w-xs">
            <p className="text-xs uppercase tracking-[0.12em] text-stone-500">
              Mục tiêu lớp học
            </p>
            <p className="mt-1 text-sm font-semibold text-stone-200">
              Chọn chính sách tạo ra thịnh vượng thực
            </p>
          </div>
        </div>

        <div className="mt-5 max-w-6xl text-base leading-7 text-stone-300 sm:text-lg sm:leading-8 lg:text-xl">
          <FormattedText text={round.scenario} />
        </div>

        {showContext && (
          <div className="mt-5 grid gap-3 border-t border-stone-800 pt-5 lg:grid-cols-2">
            {round.narrativeIntro && (
              <div className="border border-stone-800 bg-[#151515] p-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D4AF37]">
                  Dấu vọng thần thoại
                </p>
                <div className="text-sm italic leading-6 text-stone-400 sm:text-base">
                  <FormattedText text={round.narrativeIntro} />
                </div>
              </div>
            )}

            <div className="border border-stone-800 bg-[#151515] p-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D4AF37]">
                Tiền lệ lịch sử
              </p>
              <div className="text-sm leading-6 text-stone-300 sm:text-base">
                <FormattedText text={round.historicalNote} />
              </div>
            </div>

            {activeOption && (
              <div className="border border-[#D4AF37]/25 bg-[#17150f] p-4 lg:col-span-2">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D4AF37]">
                  Phân tích phương án đang chọn
                </p>
                <div className="text-sm leading-6 text-stone-300 sm:text-base">
                  <FormattedText text={activeOption.historicalContext} />
                </div>
              </div>
            )}
          </div>
        )}

        <div className="mt-7 border-t border-[#D4AF37]/20 pt-5">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#D4AF37]">
                Chọn sắc lệnh
              </p>
              <p className="mt-1 text-sm text-stone-500 sm:text-base">
                Chọn một phương án để nghe cố vấn trước khi quyết định.
              </p>
            </div>
            <p className="text-xs uppercase tracking-[0.12em] text-stone-600">
              Không thể hoàn tác sau khi ban lệnh
            </p>
          </div>

          <div className="grid gap-3 lg:grid-cols-3">
            {round.options.map((option, index) => {
              const isSelected = selectedOptionId === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedOptionId(option.id)}
                  className={`group relative isolate box-border flex min-h-56 flex-col overflow-hidden border-2 p-5 text-left transition-[border-color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                    isSelected
                      ? "border-[#D4AF37] shadow-[0_0_28px_rgba(212,175,55,0.16)]"
                      : "border-stone-700 hover:border-[#D4AF37]/75"
                  }`}
                >
                  <img
                    src={option.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                  <span
                    aria-hidden="true"
                    className={`absolute inset-0 -z-10 transition-colors ${
                      isSelected
                        ? "bg-gradient-to-t from-[#11100c] via-[#11100c]/90 to-[#4b3c13]/30"
                        : "bg-gradient-to-t from-[#111111] via-[#111111]/92 to-black/30 group-hover:via-[#111111]/86"
                    }`}
                  />
                  <div className="flex w-full items-start justify-between gap-3">
                    <span className="inline-flex h-8 min-w-8 items-center justify-center border border-[#D4AF37]/55 bg-black/55 px-2 text-sm font-bold text-[#E5C34C] backdrop-blur-sm">
                      0{index + 1}
                    </span>
                    {isSelected ? (
                      <span className="inline-flex h-8 min-w-24 items-center justify-center gap-1.5 bg-[#D4AF37] px-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#161208]">
                        <CheckCircle2 className="h-4 w-4" /> Đã chọn
                      </span>
                    ) : (
                      <span className="inline-flex h-8 min-w-24 items-center justify-center bg-black/55 px-2.5 text-xs uppercase tracking-[0.1em] text-stone-300 backdrop-blur-sm">
                        Chọn
                      </span>
                    )}
                  </div>

                  <div className="mt-auto pt-12">
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#D4AF37]">
                      {option.advisorRole ?? "Hội đồng Hoàng gia"}
                    </p>
                    <h3 className="mt-1.5 text-xl font-semibold leading-snug text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.9)] sm:text-2xl lg:text-xl xl:text-2xl">
                      {option.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-300 sm:text-base">
                      {option.description}
                    </p>

                    <span className="mt-3 block line-clamp-1 border-t border-white/15 pt-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#E5C34C]">
                      {option.economicConcept}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {activeOption && (
            <div className="mt-4 grid items-center gap-4 border border-[#D4AF37]/35 bg-[#181711] p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D4AF37]">
                  <Sparkles className="h-4 w-4" />
                  Lời cố vấn
                </div>
                <p className="line-clamp-2 text-base italic leading-7 text-stone-300 sm:text-lg">
                  “{activeOption.advisorQuote}”
                </p>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[#D4AF37] px-7 text-sm font-bold uppercase tracking-[0.12em] text-[#161208] transition-colors hover:bg-[#E5C34C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
              >
                Ban sắc lệnh
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
