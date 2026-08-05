import React from 'react';
import { DecisionLog, EconomicMetrics, KingdomTitleResult } from '../types';
import { calculateProsperityScore } from '../utils/calculator';
import html2canvas from 'html2canvas';
import { EconomicChart } from './EconomicChart';
import { ArrowRight, BookOpen, RotateCcw, Scale, Bot } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { FormattedText } from './FormattedText';

interface EndOfTermReportProps {
  logs: DecisionLog[];
  initialMetrics: EconomicMetrics;
  finalMetrics: EconomicMetrics;
  onConsultAdvisor: () => void;
  onRestart: () => void;
  onOpenGlossary: () => void;
  titleResult: KingdomTitleResult;
  hasRegretPattern: boolean;
}

export const EndOfTermReport: React.FC<EndOfTermReportProps> = ({
  logs,
  initialMetrics,
  finalMetrics,
  onConsultAdvisor,
  onRestart,
  onOpenGlossary,
  titleResult,
  hasRegretPattern,
}) => {
  const prosperityScore = calculateProsperityScore(finalMetrics);

  const metricRows = [
    {
      label: 'Dự Trữ Vàng',
      init: initialMetrics.goldReserves,
      final: finalMetrics.goldReserves,
      unit: 'oz',
    },
    {
      label: 'Cung Tiền Tệ',
      init: initialMetrics.moneySupply,
      final: finalMetrics.moneySupply,
      unit: 'florin',
    },
    {
      label: 'Sản Lượng Thực',
      init: initialMetrics.realOutput,
      final: finalMetrics.realOutput,
      unit: 'đơn vị',
    },
    {
      label: 'Mức Giá (CPI)',
      init: initialMetrics.priceLevel,
      final: finalMetrics.priceLevel,
      unit: 'chỉ số',
      invertGood: true,
    },
    {
      label: 'Niềm Tin Công Chúng',
      init: initialMetrics.publicTrust,
      final: finalMetrics.publicTrust,
      unit: '%',
    },
    {
      label: 'Mức Sống Dân Chúng',
      init: initialMetrics.livingStandard,
      final: finalMetrics.livingStandard,
      unit: 'chỉ số',
    },
  ];

  return (
    <div id="end-of-term-report-container" className="max-w-5xl mx-auto py-6 px-4 space-y-8 z-10 relative">
      {/* Royal Banner Title - This is what will be captured */}
      <div id="royal-banner-title" className="bg-[#121212] border-2 border-[#D4AF37] p-6 sm:p-10 text-center shadow-[0_0_40px_rgba(212,175,55,0.2)] relative overflow-hidden">
        <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] text-[10px] font-sans uppercase tracking-[0.3em] mb-4">
          <span className="text-sm">♚</span>
          <span>Đánh Giá Cuối Nhiệm Kỳ</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-serif font-light text-gray-100 uppercase tracking-[0.15em] mb-3">
          Báo Cáo Cuối Nhiệm Kỳ
        </h2>

        <div className="my-4 inline-block">
          <div className={`px-5 py-2 border border-[#D4AF37] bg-[#1a1a1a] text-[#D4AF37] text-lg sm:text-2xl font-serif tracking-wider uppercase ${titleResult.badgeColor || ''}`}>
            Danh hiệu Vương quốc: {titleResult.title}
          </div>
          <p className="text-sm font-serif italic text-gray-300 mt-3 max-w-xl mx-auto leading-relaxed">
            "{titleResult.tagline}"
          </p>
          <p className="text-base font-serif text-gray-400 mt-4 max-w-2xl mx-auto leading-relaxed border-t border-[#D4AF37]/30 pt-4">
            {titleResult.narrativeSynopsis}
          </p>
        </div>

        {hasRegretPattern && (
          <div className="mt-4 p-4 border border-red-500/50 bg-red-950/40 text-red-400 text-sm italic font-serif max-w-2xl mx-auto">
            "Ngài lại dẫm lên vết xe đổ của chính mình. Những quyết định mang lại hào quang chớp nhoáng nhưng đổi lấy đau thương vô tận. Một lần nữa, ngài chọn vàng thay vì sự sống."
          </div>
        )}

        {/* Prosperity Score Dial */}
        <div className="mt-6 pt-6 border-t border-[#D4AF37]/20 max-w-md mx-auto">
          <div className="flex items-center justify-between text-xs font-sans text-gray-400 uppercase tracking-widest mb-2">
            <span>Điểm Thịnh Vượng Tổng Thể</span>
            <span className="text-[#D4AF37] font-bold text-sm">{prosperityScore} / 100</span>
          </div>

          <div className="w-full bg-[#181818] h-3 p-0.5 border border-[#D4AF37]/40">
            <div
              className="bg-[#D4AF37] h-full transition-all duration-1000 shadow-[0_0_12px_#D4AF37]"
              style={{ width: `${prosperityScore}%` }}
            />
          </div>
        </div>
      </div>

      {/* Metric Delta Table */}
      <div className="bg-[#151515] border border-[#D4AF37]/30 p-6 shadow-xl">
        <div className="flex items-center space-x-2 text-xs font-sans font-semibold text-[#D4AF37] uppercase tracking-[0.2em] mb-4">
          <Scale className="w-4 h-4 text-[#D4AF37]" />
          <span>Sổ Sách Chỉ Số Vương Quốc (Vòng 0 vs Vòng 4)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm font-sans">
            <thead>
              <tr className="border-b border-[#D4AF37]/20 text-[10px] uppercase tracking-widest text-[#D4AF37]">
                <th className="pb-3 font-semibold">Chỉ số</th>
                <th className="pb-3 font-semibold">Ban đầu</th>
                <th className="pb-3 font-semibold">Cuối kỳ</th>
                <th className="pb-3 font-semibold text-right">Tăng giảm ròng</th>
                <th className="pb-3 font-semibold text-right">% Thay đổi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF37]/10 font-sans">
              {metricRows.map((row) => {
                const delta = row.final - row.init;
                const pctChange = ((delta / row.init) * 100).toFixed(1);
                const isGood = row.invertGood ? delta < 0 : delta > 0;

                return (
                  <tr key={row.label} className="hover:bg-[#1a1a1a] transition-colors">
                    <td className="py-3 text-gray-200 font-medium">{row.label}</td>
                    <td className="py-3 text-gray-400">
                      {row.init.toLocaleString()} {row.unit}
                    </td>
                    <td className="py-3 text-[#D4AF37] font-bold">
                      {row.final.toLocaleString()} {row.unit}
                    </td>
                    <td
                      className={`py-3 text-right font-bold ${
                        delta === 0 ? 'text-gray-500' : isGood ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {delta > 0 ? `+${delta.toLocaleString()}` : delta.toLocaleString()}
                    </td>
                    <td
                      className={`py-3 text-right font-bold ${
                        delta === 0 ? 'text-gray-500' : isGood ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {delta > 0 ? `+${pctChange}%` : `${pctChange}%`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Historical & Macro Progression Chart */}
      <EconomicChart logs={logs} initialMetrics={initialMetrics} />

      {/* Analytical Summary Box */}
      <div className="bg-[#151515] border border-[#D4AF37]/30 p-6 shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-xs font-sans font-semibold text-[#D4AF37] uppercase tracking-[0.2em]">
          <BookOpen className="w-4 h-4 text-[#D4AF37]" />
          <span>Tổng Hợp & Bài Học Kinh Tế Cốt Lõi</span>
        </div>

        <div className="space-y-3 text-sm text-gray-300 leading-relaxed font-sans">
          <div>
            <FormattedText text="**1. Bẫy Midas:** Vàng và tiền tệ là phương tiện trao đổi, không phải tài sản tiêu dùng được. Khi cung tiền mở rộng mà không có sự gia tăng tương ứng về ngũ cốc, công cụ và sản lượng, mức giá sẽ điều chỉnh tăng vọt ($M \cdot V = P \cdot Y$)." />
          </div>
          <div>
            <FormattedText text="**2. Cú sốc nguồn cung vs. Kích cầu:** Trong Vòng 4, phát tiền cứu trợ trong thời kỳ hạn hán thực tế chỉ gây ra lạm phát bánh mì phi mã. Sự chống chịu khủng hoảng thực sự đòi hỏi phân bổ hàng hóa thực hoặc nhập khẩu thương mại quốc tế." />
          </div>
        </div>
      </div>

      {/* Transition to AI Royal Advisor Mode Banner */}
      <div className="bg-[#151515] border-2 border-[#D4AF37] p-6 sm:p-8 text-center shadow-[0_0_30px_rgba(212,175,55,0.3)]">
        <div className="w-12 h-12 mx-auto mb-3 border-2 border-[#D4AF37] rounded-full bg-[#121212] flex items-center justify-center text-[#D4AF37]">
          <Bot className="w-6 h-6 text-[#D4AF37]" />
        </div>

        <h3 className="text-2xl font-serif font-light text-gray-100 uppercase tracking-wider mb-2">
          Tham Vấn Cố Vấn Hoàng Gia AI
        </h3>
        <p className="text-xs sm:text-sm text-gray-300 max-w-xl mx-auto mb-6 leading-relaxed">
          Đặt các câu hỏi suy ngẫm về lý do tại sao quyết định của bạn gây ra lạm phát, cách tính danh hiệu vương quốc, hoặc cách áp dụng các bài học này vào chính sách tiền tệ hiện đại và ngân hàng trung ương.
        </p>

        <button
          onClick={() => {
            soundFx.playFanfare();
            onConsultAdvisor();
          }}
          id="consult-ai-advisor-btn"
          className="px-8 py-4 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] font-semibold text-xs tracking-[0.2em] uppercase transition-all flex items-center justify-center space-x-2 mx-auto cursor-pointer"
        >
          <span>Đặt Câu Hỏi Suy Ngẫm (Cố Vấn AI)</span>
          <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
        </button>
      </div>

      {/* Restart & Glossary Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
        <button
          onClick={() => {
            soundFx.playClickSound();
            onOpenGlossary();
          }}
          className="px-4 py-2 border border-gray-600 hover:border-[#D4AF37] text-gray-300 hover:text-[#D4AF37] text-xs font-sans uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Xem Lại Thuật Ngữ Kinh Tế</span>
        </button>

        <button
          onClick={async () => {
            soundFx.playClickSound();
            const element = document.getElementById('royal-banner-title');
            if (!element) return;
            try {
              const canvas = await html2canvas(element, { backgroundColor: '#121212' });
              const dataUrl = canvas.toDataURL('image/png');
              const link = document.createElement('a');
              link.download = 'midas-royal-decree.png';
              link.href = dataUrl;
              link.click();
            } catch (err) {
              console.error('Lỗi khi tạo ảnh', err);
            }
          }}
          className="px-4 py-2 border border-[#D4AF37] hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-sans uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer"
        >
          <span>Chia sẻ Thánh Chỉ</span>
        </button>

        <button
          onClick={() => {
            soundFx.playClickSound();
            onRestart();
          }}
          className="px-4 py-2 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] text-xs font-sans uppercase tracking-widest flex items-center space-x-2 transition-all cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Chơi Lại Mô Phỏng</span>
        </button>
      </div>
    </div>
  );
};
