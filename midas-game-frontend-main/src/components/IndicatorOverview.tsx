import React from "react";
import { EconomicMetrics, MetricDelta } from "../types";
import { IndicatorCard } from "./IndicatorCard";

interface IndicatorOverviewProps {
  metrics: EconomicMetrics;
  deltas?: MetricDelta;
}

export const IndicatorOverview: React.FC<IndicatorOverviewProps> = ({
  metrics,
  deltas,
}) => {
  const cards = [
    {
      id: "goldReserves",
      label: "Dự Trữ Vàng",
      value: metrics.goldReserves,
      unit: "oz",
      delta: deltas?.goldReserves,
      description:
        "Tổng kim loại quý thực tế lưu trữ trong Kho báu Hoàng gia. Tượng trưng cho tiềm năng tài sản thô.",
      colorClass: "text-amber-400",
    },
    {
      id: "moneySupply",
      label: "Cung Tiền Tệ",
      value: metrics.moneySupply,
      unit: "florin",
      delta: deltas?.moneySupply,
      description:
        "Tổng số tiền xu đang lưu thông tích cực trên thị trường (M). Mở rộng quá nhanh tạo ra áp lực lạm phát.",
      colorClass: "text-yellow-300",
    },
    {
      id: "realOutput",
      label: "Sản Lượng Thực",
      value: metrics.realOutput,
      unit: "chỉ số hàng hóa",
      delta: deltas?.realOutput,
      description:
        "Ngũ cốc, công cụ, dệt may và nhà ở hữu hình được sản xuất (Y). Nền tảng thực sự của sức mạnh kinh tế.",
      colorClass: "text-emerald-400",
    },
    {
      id: "priceLevel",
      label: "Mức Giá (CPI)",
      value: metrics.priceLevel,
      unit: "chỉ số",
      delta: deltas?.priceLevel,
      description:
        "Chi phí trung bình của hàng hóa trên các chợ vương quốc (P). Mức giá cao biểu thị lạm phát.",
      colorClass:
        metrics.priceLevel > 150
          ? "text-rose-400 animate-pulse"
          : "text-amber-200",
    },
    {
      id: "publicTrust",
      label: "Niềm Tin Công Chúng",
      value: metrics.publicTrust,
      unit: "%",
      delta: deltas?.publicTrust,
      description:
        "Sự tin tưởng của dân chúng vào sắc lệnh tiền tệ hoàng gia, sự ổn định của triều đình và an ninh thương gia.",
      colorClass: "text-blue-400",
    },
    {
      id: "livingStandard",
      label: "Mức Sống Dân Chúng",
      value: metrics.livingStandard,
      unit: "chỉ số",
      delta: deltas?.livingStandard,
      description:
        "Sức mua thực tế trên mỗi hộ gia đình. Biểu thị phúc lợi và dinh dưỡng thực tế của người dân.",
      colorClass: "text-purple-400",
    },
  ];

  return (
    <div id="indicator-overview-grid" className="w-full">
      <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
        {cards.map((card) => (
          <IndicatorCard key={card.id} {...card} />
        ))}
      </div>
    </div>
  );
};
