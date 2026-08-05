import React from 'react';
import { Crown, Sparkles, Shield, ArrowRight, BookOpen, Award, Scale } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface TitleScreenProps {
  onStart: () => void;
  onOpenGlossary: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, onOpenGlossary }) => {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center relative z-10 px-4 py-8 text-center">
      {/* Crown emblem animation frame */}
      <div className="relative mb-6 group cursor-pointer" onClick={onStart}>
        <div className="w-20 h-20 border-2 border-[#D4AF37] rounded-full flex items-center justify-center text-[#D4AF37] bg-[#121212] shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-transform duration-500 group-hover:scale-105">
          <span className="text-4xl leading-none">♚</span>
        </div>
      </div>

      {/* Main Title & Tagline */}
      <div className="max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded bg-[#D4AF37]/10 border border-[#D4AF37] text-[#D4AF37] text-[10px] uppercase font-sans tracking-[0.3em] mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Trạng thái Mô phỏng: Sẵn sàng</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-[0.2em] text-[#D4AF37] font-serif uppercase leading-tight mb-4">
          NGHỊCH LÝ MIDAS
        </h1>

        <p className="text-xl sm:text-2xl font-serif italic text-gray-300 leading-relaxed mb-6 font-light">
          "Khi mọi thứ biến thành vàng, vương quốc liệu có thực sự giàu có?"
        </p>

        <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed font-sans">
          Hãy bước vào triều đình hoàng gia với tư cách Cố vấn Kinh tế của Vua Midas. Qua 4 vòng lịch sử quan trọng, bạn sẽ điều hành việc đúc tiền, lạm phát phi mã, bãi công của thương nhân và cú sốc mất mùa để hiểu cách cung tiền, sản xuất và sức mua thực tế định hình nền văn minh.
        </p>
      </div>

      {/* Core Learning Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl w-full my-6 text-left">
        <div className="bg-[#151515] border border-[#D4AF37]/30 p-5 hover:border-[#D4AF37] transition-all">
          <div className="flex items-center space-x-2 text-[#D4AF37] font-serif font-bold mb-1.5 text-sm uppercase tracking-wider">
            <Scale className="w-4 h-4 text-[#D4AF37]" />
            <span>Thuyết Số Lượng Tiền Tệ (MV = PY)</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            Khám phá lý do tại sao tăng gấp đôi cung tiền mà không gia tăng sản lượng thực tế chỉ đơn thuần nhân bội giá cả thị trường.
          </p>
        </div>

        <div className="bg-[#151515] border border-[#D4AF37]/30 p-5 hover:border-[#D4AF37] transition-all">
          <div className="flex items-center space-x-2 text-[#D4AF37] font-serif font-bold mb-1.5 text-sm uppercase tracking-wider">
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span>Tài Sản Thực tế vs. Danh Nghĩa</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            Thấu hiểu lý do tại sao những túi tiền vàng trở nên vô giá trị trong nạn đói nếu kho lương thực hoàn toàn trống rỗng.
          </p>
        </div>

        <div className="bg-[#151515] border border-[#D4AF37]/30 p-5 hover:border-[#D4AF37] transition-all">
          <div className="flex items-center space-x-2 text-[#D4AF37] font-serif font-bold mb-1.5 text-sm uppercase tracking-wider">
            <Shield className="w-4 h-4 text-[#D4AF37]" />
            <span>Cố Vấn Hoàng Gia AI</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            Kết thúc nhiệm kỳ bằng buổi tổng kết tương tác sau trò chơi cùng Cố vấn Kinh tế AI.
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 mt-4 w-full max-w-md">
        <button
          onClick={() => {
            soundFx.playCoinSound();
            onStart();
          }}
          id="start-game-btn"
          className="w-full sm:w-auto px-8 py-4 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 transition-all text-[#D4AF37] tracking-[0.2em] uppercase text-sm font-semibold flex items-center justify-center space-x-2 cursor-pointer"
        >
          <span>Bắt Đầu Mô Phỏng</span>
          <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
        </button>

        <button
          onClick={() => {
            soundFx.playClickSound();
            onOpenGlossary();
          }}
          id="intro-glossary-btn"
          className="w-full sm:w-auto px-6 py-4 border border-gray-600 bg-transparent hover:bg-gray-800 transition-all text-gray-400 tracking-widest uppercase text-xs font-semibold flex items-center justify-center space-x-2 cursor-pointer"
        >
          <BookOpen className="w-4 h-4 text-[#D4AF37]" />
          <span>Thuật Ngữ Kinh Tế</span>
        </button>
      </div>

      <p className="mt-8 text-[11px] text-gray-500 font-sans tracking-wider uppercase">
        Thời gian dự kiến: 5–7 Phút • 4 Vòng Quyết định Lịch sử & Phân tích AI Sau Trò chơi
      </p>
    </div>
  );
};
