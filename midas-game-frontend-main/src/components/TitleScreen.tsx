import React from "react";
import { ArrowRight, BookOpen, Clock3, Layers3, Sparkles } from "lucide-react";
import { soundFx } from "../utils/audio";

interface TitleScreenProps {
  onStart: () => void;
  onOpenGlossary: () => void;
}

const experienceFacts = [
  { icon: Layers3, value: "04", label: "Vòng quyết định" },
  { icon: Clock3, value: "5–7′", label: "Thời lượng" },
  { icon: Sparkles, value: "AI", label: "Cố vấn riêng" },
];

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStart,
  onOpenGlossary,
}) => {
  return (
    <section className="relative isolate min-h-[calc(100vh-7.5rem)] overflow-hidden border border-[#D4AF37]/25 bg-[#0d0d0d] shadow-[0_30px_100px_rgba(0,0,0,0.45)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(212,175,55,0.13),transparent_32%),linear-gradient(120deg,rgba(255,255,255,0.025),transparent_45%)]" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full border border-[#D4AF37]/10" />
      <div className="pointer-events-none absolute -left-10 top-40 h-44 w-44 rounded-full border border-[#D4AF37]/10" />

      <div className="relative grid min-h-[calc(100vh-7.5rem)] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="flex flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:px-16 xl:px-20">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#D4AF37]" />
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D4AF37] sm:text-xs">
              Trò chơi mô phỏng kinh tế
            </p>
          </div>

          <p className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-stone-400">
            Nghịch lý Midas
          </p>
          <h1 className="max-w-3xl text-[clamp(2.45rem,5vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.045em] text-stone-100">
            Chạm vào vàng.
            <span className="mt-2 block bg-gradient-to-r from-[#F2D675] via-[#D4AF37] to-[#9F7722] bg-clip-text text-transparent">
              Đánh đổi cả vương quốc.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-stone-400 sm:text-lg sm:leading-8">
            Bốn quyết định sẽ định đoạt ngai vàng. Bạn có thể tạo ra nhiều
            tiền—nhưng liệu có tạo ra thịnh vượng?
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={() => {
                soundFx.playCoinSound();
                onStart();
              }}
              id="start-game-btn"
              className="group inline-flex min-h-14 items-center justify-center gap-3 bg-[#D4AF37] px-7 text-sm font-bold uppercase tracking-[0.12em] text-[#17130a] transition-all hover:bg-[#E5C34C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] active:scale-[0.98]"
            >
              <span>Bắt đầu trị vì</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => {
                soundFx.playClickSound();
                onOpenGlossary();
              }}
              id="intro-glossary-btn"
              className="inline-flex min-h-14 items-center justify-center gap-2.5 border border-stone-700 bg-stone-950/40 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-stone-300 transition-all hover:border-[#D4AF37]/70 hover:text-[#E5C34C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] active:scale-[0.98]"
            >
              <BookOpen className="h-4 w-4 text-[#D4AF37]" />
              <span>Tra cứu thuật ngữ</span>
            </button>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-3 border-y border-stone-800/90 py-5">
            {experienceFacts.map(({ icon: Icon, value, label }, index) => (
              <div
                key={label}
                className={`min-w-0 px-2 sm:px-5 ${
                  index > 0 ? "border-l border-stone-800" : ""
                }`}
              >
                <dt className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.08em] text-stone-500 sm:text-[10px] sm:tracking-[0.14em]">
                  <Icon className="hidden h-3.5 w-3.5 shrink-0 text-[#D4AF37] sm:block" />
                  <span className="truncate">{label}</span>
                </dt>
                <dd className="mt-1 text-lg font-semibold text-stone-200 sm:text-xl">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-h-[430px] overflow-hidden border-t border-[#D4AF37]/20 lg:min-h-full lg:border-l lg:border-t-0">
          <img
            src="/images/midas-hero.webp"
            alt="Vua Midas trầm ngâm nhìn những đồng vàng tan khỏi bàn tay"
            className="absolute inset-0 h-full w-full object-cover object-[58%_24%]"
            loading="eager"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-black/20 lg:bg-gradient-to-r lg:from-[#0d0d0d]/55 lg:via-transparent lg:to-transparent" />

          <div className="absolute left-5 top-5 border border-[#D4AF37]/50 bg-black/55 px-3 py-2 backdrop-blur-sm sm:left-7 sm:top-7">
            <p className="text-[9px] uppercase tracking-[0.24em] text-[#E5C34C]">
              Phrygia · Năm thứ I
            </p>
          </div>

          <div className="absolute inset-x-5 bottom-5 border-l-2 border-[#D4AF37] bg-black/65 px-4 py-3 backdrop-blur-md sm:inset-x-7 sm:bottom-7 sm:px-5 sm:py-4">
            <p className="text-xs leading-5 text-stone-300 sm:text-sm">
              “Thịnh vượng không nằm trong kho vàng.”
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
