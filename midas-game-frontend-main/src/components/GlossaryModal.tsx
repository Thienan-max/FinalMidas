import React, { useState } from "react";
import { GLOSSARY_TERMS } from "../data/glossaryData";
import { BookOpen, Search, X } from "lucide-react";
import { FormattedText } from "./FormattedText";

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  if (!isOpen) return null;

  const categories = [
    "All",
    "Marxism",
    "Monetary",
    "Inflation",
    "Wealth",
    "Policy",
  ];
  const categoryLabels: Record<string, string> = {
    All: "Tất cả",
    Marxism: "Mác - Lênin",
    Monetary: "Tiền tệ",
    Inflation: "Lạm phát",
    Wealth: "Tài sản",
    Policy: "Chính sách",
  };

  const categoryMap: Record<string, string> = {
    Marxism: "Mác - Lênin",
    Monetary: "Tiền tệ",
    Inflation: "Lạm phát",
    Wealth: "Tài sản",
    Policy: "Chính sách",
  };

  const filteredTerms = GLOSSARY_TERMS.filter((item) => {
    const targetCat = categoryMap[selectedCategory];
    const matchesCategory =
      selectedCategory === "All" ||
      item.category === targetCat ||
      item.category === selectedCategory;
    const matchesQuery =
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="relative bg-[#121212] border-2 border-[#D4AF37] p-6 sm:p-8 max-w-3xl w-full max-h-[85vh] flex flex-col shadow-[0_0_50px_rgba(212,175,55,0.2)] my-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/30">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 border border-[#D4AF37] bg-[#1a1a1a] flex items-center justify-center text-[#D4AF37]">
              <BookOpen className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="text-xl font-serif font-light text-gray-100 uppercase tracking-wider">
                Thuật Ngữ Kinh Tế Vương Quốc
              </h3>
              <p className="text-xs font-sans text-gray-400">
                Các nguyên lý kinh tế vĩ mô, công thức & tiền lệ lịch sử cốt lõi
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 border border-gray-600 hover:border-[#D4AF37] text-gray-400 hover:text-[#D4AF37] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Category Filter */}
        <div className="my-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm thuật ngữ kinh tế (ví dụ: lạm phát, định luật Gresham, MV=PY)..."
              className="w-full bg-[#181818] border border-[#D4AF37]/30 pl-9 pr-4 py-2 text-xs text-gray-100 placeholder-gray-500 focus:outline-none focus:border-[#D4AF37] font-sans"
            />
          </div>

          <div className="flex flex-wrap gap-2 font-sans">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#D4AF37] text-black border-[#D4AF37]"
                    : "bg-[#181818] text-gray-300 border-[#D4AF37]/20 hover:border-[#D4AF37]"
                }`}
              >
                {categoryLabels[cat] || cat}
              </button>
            ))}
          </div>
        </div>

        {/* Terms List */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4 my-2">
          {filteredTerms.length === 0 ? (
            <div className="text-center py-8 text-gray-500 text-xs font-sans uppercase tracking-widest">
              Không tìm thấy thuật ngữ kinh tế phù hợp.
            </div>
          ) : (
            filteredTerms.map((item) => (
              <div
                key={item.term}
                className="bg-[#151515] border border-[#D4AF37]/20 p-4 space-y-2 hover:border-[#D4AF37]/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-base font-serif text-gray-100 uppercase tracking-wide">
                    {item.term}
                  </h4>
                  <span className="text-[9px] font-sans uppercase tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] px-2 py-0.5 border border-[#D4AF37]/30">
                    {categoryLabels[item.category] || item.category}
                  </span>
                </div>

                <div className="text-xs text-gray-300 leading-relaxed font-sans">
                  <FormattedText text={item.definition} />
                </div>

                {item.formula && (
                  <div className="p-2 bg-[#181818] border border-[#D4AF37]/30 text-xs font-mono text-[#D4AF37] inline-block">
                    Công thức: {item.formula}
                  </div>
                )}

                <div className="text-[11px] font-sans text-gray-400 italic pt-2 border-t border-[#D4AF37]/10">
                  <strong className="text-[#D4AF37] font-serif not-italic uppercase text-[10px] tracking-wider">
                    Ví dụ:{" "}
                  </strong>
                  <FormattedText text={item.historicalExample} />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-[#D4AF37]/30 text-right">
          <button
            onClick={onClose}
            className="px-5 py-2 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] font-semibold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
