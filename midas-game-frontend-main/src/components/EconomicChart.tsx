import React, { useState } from 'react';
import { DecisionLog, EconomicMetrics } from '../types';

interface EconomicChartProps {
  logs: DecisionLog[];
  initialMetrics: EconomicMetrics;
}

export const EconomicChart: React.FC<EconomicChartProps> = ({ logs, initialMetrics }) => {
  const [activeMetric, setActiveMetric] = useState<
    'all' | 'moneySupply' | 'priceLevel' | 'realOutput' | 'livingStandard'
  >('all');

  // Construct historical points
  const history = [
    {
      round: 'Bắt đầu',
      moneySupply: initialMetrics.moneySupply,
      priceLevel: initialMetrics.priceLevel,
      realOutput: initialMetrics.realOutput,
      livingStandard: initialMetrics.livingStandard,
    },
    ...logs.map((log, idx) => ({
      round: `Vòng ${idx + 1}`,
      moneySupply: log.newMetrics.moneySupply,
      priceLevel: log.newMetrics.priceLevel,
      realOutput: log.newMetrics.realOutput,
      livingStandard: log.newMetrics.livingStandard,
    })),
  ];

  // SVG Chart Dimensions
  const width = 600;
  const height = 240;
  const padding = 40;

  const getScaledY = (value: number, maxVal: number) => {
    const usableHeight = height - padding * 2;
    return height - padding - (value / maxVal) * usableHeight;
  };

  const getX = (idx: number) => {
    const usableWidth = width - padding * 2;
    return padding + (idx / (history.length - 1)) * usableWidth;
  };

  // Max scale bounds
  const maxMoney = Math.max(...history.map((h) => h.moneySupply), 2000000);
  const maxPrice = Math.max(...history.map((h) => h.priceLevel), 400);
  const maxOutput = Math.max(...history.map((h) => h.realOutput), 300000);
  const maxLiving = 100;

  // Create path string for a series
  const createPath = (dataKey: 'moneySupply' | 'priceLevel' | 'realOutput' | 'livingStandard', maxVal: number) => {
    return history
      .map((item, idx) => {
        const x = getX(idx);
        const y = getScaledY(item[dataKey], maxVal);
        return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');
  };

  const metricsConfig = [
    {
      key: 'moneySupply' as const,
      label: 'Cung Tiền Tệ (M)',
      color: '#FACC15', // Yellow
      max: maxMoney,
    },
    {
      key: 'priceLevel' as const,
      label: 'Mức Giá (P)',
      color: '#FB7185', // Rose
      max: maxPrice,
    },
    {
      key: 'realOutput' as const,
      label: 'Sản Lượng Thực (Y)',
      color: '#34D399', // Emerald
      max: maxOutput,
    },
    {
      key: 'livingStandard' as const,
      label: 'Mức Sống Dân Chúng',
      color: '#C084FC', // Purple
      max: maxLiving,
    },
  ];

  return (
    <div id="economic-chart-container" className="bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-5 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-stone-800">
        <div>
          <h4 className="text-base font-serif font-bold text-amber-200">
            Diễn Biến Kinh Tế Vĩ Mô Vương Quốc
          </h4>
          <p className="text-xs text-stone-400">
            Theo dõi các chỉ số kinh tế then chốt qua cả 4 vòng mô phỏng
          </p>
        </div>

        {/* Metric Selector Pills */}
        <div className="flex flex-wrap gap-1.5 text-xs font-mono">
          <button
            onClick={() => setActiveMetric('all')}
            className={`px-2.5 py-1 rounded-lg border transition-all ${
              activeMetric === 'all'
                ? 'bg-[#D4AF37] text-stone-950 font-bold border-[#D4AF37]'
                : 'bg-[#1E1E1E] text-stone-400 border-stone-800 hover:text-stone-200'
            }`}
          >
            Tất Cả
          </button>
          {metricsConfig.map((m) => (
            <button
              key={m.key}
              onClick={() => setActiveMetric(m.key)}
              className={`px-2.5 py-1 rounded-lg border transition-all ${
                activeMetric === m.key
                  ? 'bg-[#2A2A2A] text-amber-200 font-bold border-[#D4AF37]'
                  : 'bg-[#1E1E1E] text-stone-400 border-stone-800 hover:text-stone-200'
              }`}
            >
              {m.label.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas Chart */}
      <div className="w-full overflow-x-auto">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto min-w-[500px]">
          {/* Background Grid Lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
            const y = padding + ratio * (height - padding * 2);
            return (
              <line
                key={idx}
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#2A2A2A"
                strokeDasharray="3 3"
              />
            );
          })}

          {/* Render Lines & Dots */}
          {metricsConfig.map((metric) => {
            if (activeMetric !== 'all' && activeMetric !== metric.key) return null;

            const pathStr = createPath(metric.key, metric.max);

            return (
              <g key={metric.key}>
                <path
                  d={pathStr}
                  fill="none"
                  stroke={metric.color}
                  strokeWidth={activeMetric === metric.key ? "3" : "2"}
                  className="transition-all duration-500"
                />

                {history.map((item, idx) => {
                  const cx = getX(idx);
                  const cy = getScaledY(item[metric.key], metric.max);

                  return (
                    <g key={idx} className="group cursor-pointer">
                      <circle
                        cx={cx}
                        cy={cy}
                        r="4"
                        fill={metric.color}
                        stroke="#141414"
                        strokeWidth="2"
                        className="transition-all duration-300 hover:r-6"
                      />
                      {/* Tooltip on hover */}
                      <title>{`${item.round}: ${metric.label} = ${item[metric.key].toLocaleString()}`}</title>
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* X Axis Round Labels */}
          {history.map((item, idx) => (
            <text
              key={idx}
              x={getX(idx)}
              y={height - 10}
              fill="#A8A29E"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="middle"
            >
              {item.round}
            </text>
          ))}
        </svg>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-3 pt-3 border-t border-stone-800 text-xs font-mono text-stone-300">
        {metricsConfig.map((m) => (
          <div key={m.key} className="flex items-center space-x-1.5">
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: m.color }}
            />
            <span>{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
