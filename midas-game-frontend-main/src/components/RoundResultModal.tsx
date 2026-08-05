import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Banknote,
  BookOpen,
  ChevronDown,
  ChevronUp,
  CircleDollarSign,
  Crown,
  HeartPulse,
  Lightbulb,
  Minus,
  Scale,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Wheat,
} from "lucide-react";
import { GLOSSARY_TERMS } from "../data/glossaryData";
import { DecisionLog } from "../types";
import { soundFx } from "../utils/audio";
import { FormattedText } from "./FormattedText";

interface RoundResultModalProps {
  log: DecisionLog;
  onNextRound: () => void;
  isLastRound: boolean;
}

const formatNumber = (value: number) => value.toLocaleString("vi-VN");

const formatDelta = (value: number) =>
  `${value > 0 ? "+" : ""}${formatNumber(value)}`;

export const RoundResultModal: React.FC<RoundResultModalProps> = ({
  log,
  onNextRound,
  isLastRound,
}) => {
  const [showFormula, setShowFormula] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const glossaryTerm = log.glossaryTermId
    ? GLOSSARY_TERMS.find((term) => term.term === log.glossaryTermId)
    : GLOSSARY_TERMS.find((term) => term.term === log.economicConcept);

  const metricItems = [
    {
      label: "Dự trữ vàng",
      shortLabel: "Ngân khố",
      prev: log.previousMetrics.goldReserves,
      next: log.newMetrics.goldReserves,
      delta: log.deltas.goldReserves,
      unit: "oz",
      icon: CircleDollarSign,
    },
    {
      label: "Cung tiền tệ",
      shortLabel: "Tiền lưu thông",
      prev: log.previousMetrics.moneySupply,
      next: log.newMetrics.moneySupply,
      delta: log.deltas.moneySupply,
      unit: "florin",
      icon: Banknote,
      neutral: true,
    },
    {
      label: "Sản lượng thực",
      shortLabel: "Hàng hóa thực",
      prev: log.previousMetrics.realOutput,
      next: log.newMetrics.realOutput,
      delta: log.deltas.realOutput,
      unit: "chỉ số",
      icon: Wheat,
    },
    {
      label: "Mức giá (CPI)",
      shortLabel: "Áp lực giá",
      prev: log.previousMetrics.priceLevel,
      next: log.newMetrics.priceLevel,
      delta: log.deltas.priceLevel,
      unit: "chỉ số",
      icon: TrendingUp,
      invertGood: true,
    },
    {
      label: "Niềm tin công chúng",
      shortLabel: "Niềm tin",
      prev: log.previousMetrics.publicTrust,
      next: log.newMetrics.publicTrust,
      delta: log.deltas.publicTrust,
      unit: "%",
      icon: ShieldCheck,
    },
    {
      label: "Mức sống dân chúng",
      shortLabel: "Phúc lợi",
      prev: log.previousMetrics.livingStandard,
      next: log.newMetrics.livingStandard,
      delta: log.deltas.livingStandard,
      unit: "chỉ số",
      icon: HeartPulse,
    },
  ].map((item) => {
    const hasDelta = item.delta !== 0;
    const isGood = item.neutral
      ? null
      : item.invertGood
        ? item.delta < 0
        : item.delta > 0;

    return {
      ...item,
      hasDelta,
      isGood,
      relativeChange:
        Math.abs(item.delta) / Math.max(Math.abs(item.prev), 1),
    };
  });

  const favorableMetrics = metricItems.filter(
    (item) => item.hasDelta && item.isGood === true,
  );
  const adverseMetrics = metricItems.filter(
    (item) => item.hasDelta && item.isGood === false,
  );
  const strongestGain = [...favorableMetrics].sort(
    (a, b) => b.relativeChange - a.relativeChange,
  )[0];
  const strongestPressure = [...adverseMetrics].sort(
    (a, b) => b.relativeChange - a.relativeChange,
  )[0];

  const verdict =
    favorableMetrics.length > adverseMetrics.length
      ? {
          label: "Đà phát triển tích cực",
          detail: `${favorableMetrics.length} chỉ số cải thiện`,
          tone: "text-emerald-300",
          icon: TrendingUp,
        }
      : adverseMetrics.length > favorableMetrics.length
        ? {
            label: "Rủi ro đang gia tăng",
            detail: `${adverseMetrics.length} chỉ số chịu áp lực`,
            tone: "text-rose-300",
            icon: TrendingDown,
          }
        : {
            label: "Đánh đổi cân bằng",
            detail: "Lợi ích đi kèm chi phí",
            tone: "text-[#E5C34C]",
            icon: Scale,
          };
  const VerdictIcon = verdict.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/90 p-3 backdrop-blur-md sm:p-5">
      <article className="relative w-full max-w-5xl overflow-hidden border border-[#D4AF37]/70 bg-[#101010] shadow-[0_28px_100px_rgba(0,0,0,0.75)]">
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

        <div className="max-h-[calc(100vh-2rem)] overflow-y-auto p-5 sm:p-7 lg:p-8">
          <header className="flex items-start gap-4 border-b border-[#D4AF37]/25 pb-5">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#D4AF37] bg-[#D4AF37]/8 text-[#D4AF37] sm:flex">
              <Crown className="h-6 w-6" strokeWidth={1.6} />
            </div>
            <div className="min-w-0">
              <div className="mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37]">
                <span>Sắc lệnh đã thực thi</span>
                <span className="h-1 w-1 rounded-full bg-[#D4AF37]/60" />
                <span className="text-stone-500">Kết quả tức thời</span>
              </div>
              <h2 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.15rem]">
                {log.chosenOptionTitle}
              </h2>
            </div>
          </header>

          <section className="mt-5 grid gap-3 sm:grid-cols-3" aria-label="Tóm tắt tác động">
            <div className="border border-[#D4AF37]/25 bg-[#181711] p-4">
              <div className={`flex items-center gap-2 ${verdict.tone}`}>
                <VerdictIcon className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-[0.12em]">
                  Kết luận nhanh
                </span>
              </div>
              <p className="mt-2 text-lg font-bold leading-snug text-white">
                {verdict.label}
              </p>
              <p className="mt-1 text-sm text-stone-400">{verdict.detail}</p>
            </div>

            <div className="border border-emerald-400/25 bg-emerald-400/[0.06] p-4">
              <div className="flex items-center gap-2 text-emerald-300">
                <TrendingUp className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-[0.12em]">
                  Điểm sáng lớn nhất
                </span>
              </div>
              {strongestGain ? (
                <>
                  <p className="mt-2 text-lg font-bold leading-snug text-white">
                    {strongestGain.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-emerald-300">
                    {formatDelta(strongestGain.delta)} {strongestGain.unit}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-base text-stone-400">Chưa có cải thiện rõ rệt</p>
              )}
            </div>

            <div className="border border-rose-400/25 bg-rose-400/[0.06] p-4">
              <div className="flex items-center gap-2 text-rose-300">
                <TrendingDown className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-[0.12em]">
                  Áp lực cần chú ý
                </span>
              </div>
              {strongestPressure ? (
                <>
                  <p className="mt-2 text-lg font-bold leading-snug text-white">
                    {strongestPressure.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-rose-300">
                    {formatDelta(strongestPressure.delta)} {strongestPressure.unit}
                  </p>
                </>
              ) : (
                <p className="mt-2 text-base text-stone-400">Không có áp lực đáng kể</p>
              )}
            </div>
          </section>

          <section className="mt-6" aria-labelledby="metric-impact-title">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37]">
                  Tác động lên vương quốc
                </p>
                <h3 id="metric-impact-title" className="mt-1 text-lg font-semibold text-white">
                  So sánh trước và sau sắc lệnh
                </h3>
              </div>
              <p className="text-xs text-stone-500">
                Màu sắc thể hiện tác động, không chỉ hướng tăng giảm
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {metricItems.map((item) => {
                const MetricIcon = item.icon;
                const tone =
                  item.isGood === true
                    ? "border-emerald-400/25 bg-emerald-400/[0.045]"
                    : item.isGood === false
                      ? "border-rose-400/25 bg-rose-400/[0.045]"
                      : "border-[#D4AF37]/25 bg-[#D4AF37]/[0.04]";
                const deltaTone =
                  item.isGood === true
                    ? "text-emerald-300"
                    : item.isGood === false
                      ? "text-rose-300"
                      : "text-[#E5C34C]";
                const DeltaIcon = !item.hasDelta
                  ? Minus
                  : item.delta > 0
                    ? TrendingUp
                    : TrendingDown;

                return (
                  <div key={item.label} className={`border p-4 ${tone}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/10 bg-black/25 text-[#D4AF37]">
                          <MetricIcon className="h-4.5 w-4.5" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold uppercase tracking-[0.08em] text-stone-300">
                            {item.label}
                          </p>
                          <p className="mt-0.5 text-xs text-stone-600">{item.shortLabel}</p>
                        </div>
                      </div>
                      <div className={`flex shrink-0 items-center gap-1 text-sm font-bold ${deltaTone}`}>
                        <DeltaIcon className="h-4 w-4" />
                        <span>{item.hasDelta ? formatDelta(item.delta) : "0"}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-3 border-t border-white/8 pt-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.1em] text-stone-600">Trước</p>
                        <p className="mt-0.5 text-sm font-semibold text-stone-400">
                          {formatNumber(item.prev)}
                        </p>
                      </div>
                      <ArrowRight className="mb-1 h-4 w-4 shrink-0 text-stone-700" />
                      <div className="text-right">
                        <p className="text-[11px] uppercase tracking-[0.1em] text-stone-500">Hiện tại</p>
                        <p className="mt-0.5 text-xl font-bold text-white">
                          {formatNumber(item.next)}
                          <span className="ml-1 text-xs font-medium uppercase text-stone-500">
                            {item.unit}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="mt-6 grid gap-3 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="border border-[#D4AF37]/25 bg-[#151515] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D4AF37] sm:text-sm">
                <Sparkles className="h-5 w-5" />
                Đánh giá của {log.advisorRole ?? "cố vấn Hoàng gia"}
              </div>
              <div className="mt-4 font-medium text-stone-100">
                <FormattedText
                  text={`“${log.advisorQuote}”`}
                  className="[&_p]:!text-lg [&_p]:!leading-8 sm:[&_p]:!text-xl lg:[&_p]:!text-2xl lg:[&_p]:!leading-10"
                />
              </div>
            </div>

            <div className="border border-[#D4AF37]/25 bg-[#181711] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#D4AF37]">
                <Lightbulb className="h-4 w-4" />
                Bài học kinh tế
              </div>
              <p className="mt-3 text-base font-semibold leading-6 text-white">
                {log.economicConcept}
              </p>
              {log.mythEcho && (
                <div className="mt-3 border-l-2 border-[#D4AF37]/50 pl-3 text-sm italic leading-6 text-stone-400">
                  {log.mythEcho}
                </div>
              )}

              {glossaryTerm && (
                <button
                  type="button"
                  onClick={() => setShowFormula((value) => !value)}
                  className="mt-4 inline-flex min-h-10 items-center gap-2 border border-stone-700 px-3 text-xs font-bold uppercase tracking-[0.08em] text-stone-300 transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{showFormula ? "Đóng giải thích" : "Giải thích nguyên lý"}</span>
                  {showFormula ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>

            {showFormula && glossaryTerm && (
              <div className="border border-stone-700 bg-black/35 p-4 lg:col-span-2">
                <div className="grid gap-4 text-sm leading-6 text-stone-300 lg:grid-cols-3">
                  <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-[0.1em] text-[#D4AF37]">
                      Khái niệm
                    </p>
                    <p>{glossaryTerm.definition}</p>
                  </div>
                  {glossaryTerm.formula && (
                    <div>
                      <p className="mb-1 text-xs font-bold uppercase tracking-[0.1em] text-[#D4AF37]">
                        Công thức
                      </p>
                      <code className="inline-block bg-stone-900 px-2 py-1 font-semibold text-emerald-300">
                        {glossaryTerm.formula}
                      </code>
                    </div>
                  )}
                  <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-[0.1em] text-[#D4AF37]">
                      Tiền lệ lịch sử
                    </p>
                    <p>{glossaryTerm.historicalExample}</p>
                  </div>
                </div>
              </div>
            )}
          </section>

          <button
            type="button"
            onClick={() => {
              soundFx.playCoinSound();
              onNextRound();
            }}
            id="proceed-next-round-btn"
            className="group mt-6 flex min-h-14 w-full items-center justify-center gap-3 bg-[#D4AF37] px-5 text-sm font-bold uppercase tracking-[0.14em] text-[#161208] transition-colors hover:bg-[#E5C34C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            <span>
              {isLastRound
                ? "Xem báo cáo cuối nhiệm kỳ"
                : "Tiếp tục đến vòng kế tiếp"}
            </span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </article>
    </div>
  );
};
