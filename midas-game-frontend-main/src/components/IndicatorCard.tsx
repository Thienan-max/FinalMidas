import React from 'react';
import {
  Coins,
  CircleDollarSign,
  Wheat,
  TrendingUp,
  ShieldCheck,
  HeartPulse,
  Info,
} from 'lucide-react';

interface IndicatorCardProps {
  id: string;
  label: string;
  value: number;
  unit: string;
  delta?: number;
  description: string;
  colorClass: string;
}

export const IndicatorCard: React.FC<IndicatorCardProps> = ({
  id,
  label,
  value,
  unit,
  delta,
  description,
}) => {
  const getIcon = () => {
    switch (id) {
      case 'goldReserves':
        return <Coins className="w-4 h-4 text-[#D4AF37]" />;
      case 'moneySupply':
        return <CircleDollarSign className="w-4 h-4 text-[#D4AF37]" />;
      case 'realOutput':
        return <Wheat className="w-4 h-4 text-[#D4AF37]" />;
      case 'priceLevel':
        return <TrendingUp className="w-4 h-4 text-[#D4AF37]" />;
      case 'publicTrust':
        return <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />;
      case 'livingStandard':
        return <HeartPulse className="w-4 h-4 text-[#D4AF37]" />;
      default:
        return <Coins className="w-4 h-4 text-[#D4AF37]" />;
    }
  };

  const formattedValue =
    unit === '%' ? `${value}%` : value >= 1000 ? value.toLocaleString() : value.toFixed(1);

  const isPositiveBetter = id !== 'priceLevel';
  const hasDelta = delta !== undefined && delta !== 0;
  const isDeltaGood = hasDelta ? (isPositiveBetter ? delta > 0 : delta < 0) : true;

  return (
    <div
      id={`indicator-card-${id}`}
      className="group relative bg-[#151515] border border-[#D4AF37]/30 hover:border-[#D4AF37] p-3 sm:p-4 flex flex-col justify-between transition-all duration-300 hover:bg-[#1a1a1a]"
    >
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center space-x-1.5">
            <span className="p-1 rounded bg-black/40 border border-[#D4AF37]/20">{getIcon()}</span>
            <span className="text-[10px] uppercase tracking-tighter text-[#D4AF37] font-sans font-semibold">
              {label}
            </span>
          </div>
          <div className="relative group/tooltip">
            <Info className="w-3.5 h-3.5 text-[#D4AF37]/60 hover:text-[#D4AF37] cursor-help transition-colors" />
            <div className="absolute right-0 top-5 w-48 p-2.5 bg-[#1a1a1a] border border-[#D4AF37] text-[11px] text-gray-200 shadow-2xl opacity-0 group-hover/tooltip:opacity-100 transition-opacity pointer-events-none z-30 font-sans leading-relaxed">
              {description}
            </div>
          </div>
        </div>

        {/* Value Display */}
        <div className="flex items-baseline space-x-1.5 my-1">
          <span className="text-lg sm:text-xl font-sans font-bold text-gray-100 tracking-tight">
            {formattedValue}
          </span>
          <span className="text-[11px] font-mono text-[#D4AF37]/70">{unit}</span>
        </div>
      </div>

      {/* Delta Badge */}
      <div className="mt-2 pt-2 border-t border-[#D4AF37]/20 flex items-center justify-between text-[10px] font-sans">
        {hasDelta ? (
          <span
            className={`font-semibold ${
              isDeltaGood ? 'text-emerald-400' : 'text-rose-400'
            }`}
          >
            {delta > 0 ? `↑ +${delta.toLocaleString()}` : `↓ ${delta.toLocaleString()}`}
          </span>
        ) : (
          <span className="text-gray-500 font-sans">~ Ổn định</span>
        )}
        <span className="text-gray-500 uppercase tracking-widest text-[9px]">
          Trực tiếp
        </span>
      </div>
    </div>
  );
};
