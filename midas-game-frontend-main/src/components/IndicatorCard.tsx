import React from "react";
import {
  CircleDollarSign,
  Coins,
  HeartPulse,
  ShieldCheck,
  TrendingUp,
  Wheat,
} from "lucide-react";

interface IndicatorCardProps {
  id: string;
  label: string;
  value: number;
  unit: string;
  delta?: number;
  description: string;
  colorClass: string;
}

const metricIcons: Record<string, React.ElementType> = {
  goldReserves: Coins,
  moneySupply: CircleDollarSign,
  realOutput: Wheat,
  priceLevel: TrendingUp,
  publicTrust: ShieldCheck,
  livingStandard: HeartPulse,
};

export const IndicatorCard: React.FC<IndicatorCardProps> = ({
  id,
  label,
  value,
  unit,
  delta,
}) => {
  const Icon = metricIcons[id] ?? Coins;
  const formattedValue =
    unit === "%"
      ? `${value}%`
      : value >= 1000
        ? value.toLocaleString("vi-VN")
        : value.toFixed(1);
  const hasDelta = delta !== undefined && delta !== 0;
  const isPositiveBetter = id !== "priceLevel";
  const isDeltaGood = hasDelta
    ? isPositiveBetter
      ? delta > 0
      : delta < 0
    : true;

  return (
    <div
      id={`indicator-card-${id}`}
      className="flex min-h-24 min-w-0 flex-col justify-between border border-[#D4AF37]/20 bg-[#151515]/95 p-3.5 sm:p-4"
    >
      <div className="flex min-w-0 items-center gap-2 text-[#D4AF37]">
        <Icon className="h-4 w-4 shrink-0" />
        <span className="truncate text-[11px] font-semibold uppercase tracking-[0.08em] sm:text-xs">
          {label}
        </span>
      </div>

      <div className="mt-3 flex min-w-0 items-end justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xl font-bold tracking-tight text-stone-100 sm:text-2xl xl:text-[1.7rem]">
            {formattedValue}
          </p>
          <p className="mt-0.5 truncate text-[10px] uppercase tracking-[0.08em] text-stone-500 sm:text-[11px]">
            {unit}
          </p>
        </div>

        {hasDelta && (
          <span
            className={`shrink-0 text-xs font-bold ${
              isDeltaGood ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {delta > 0
              ? `+${delta.toLocaleString("vi-VN")}`
              : delta.toLocaleString("vi-VN")}
          </span>
        )}
      </div>
    </div>
  );
};
