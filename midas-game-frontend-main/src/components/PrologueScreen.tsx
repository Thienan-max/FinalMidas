import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { soundFx } from '../utils/audio';

interface PrologueScreenProps {
  onContinue: () => void;
}

export const PrologueScreen: React.FC<PrologueScreenProps> = ({ onContinue }) => {
  const lines = [
    "Nhiều năm trước, bàn tay này từng khiến mọi thứ nó chạm vào hóa thành vàng.",
    "Cả những đóa hồng trong vườn. Cả ly rượu trên bàn tiệc. Và, trong một khoảnh khắc định mệnh, cả đứa con gái duy nhất của ngài.",
    "Midas đã quỳ trước dòng sông Pactolus, để nước cuốn trôi lời nguyền khỏi đôi tay mình. Ngài thề sẽ không bao giờ để vàng đứng trên mạng sống của bất kỳ ai nữa.",
    "Giờ đây, ngài không còn phép thuật — chỉ còn ngai vàng, một ngân khố cạn kiệt, và một vương quốc đang chờ ngài chứng minh rằng bài học năm xưa là thật."
  ];

  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    // Start revealing immediately by setting it to 1, then increment
    setVisibleLines(1);
    const timer = setInterval(() => {
      setVisibleLines(prev => {
        if (prev < lines.length) return prev + 1;
        clearInterval(timer);
        return prev;
      });
    }, 2500); // 2.5s per line for slow reading
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center relative z-10 px-4 py-8 text-center bg-[#121212]">
      <div className="max-w-3xl mx-auto space-y-8 mb-12">
        {lines.map((line, idx) => (
          <p 
            key={idx} 
            className={`text-lg sm:text-xl font-serif text-gray-300 leading-relaxed italic transition-opacity duration-1000 ${idx < visibleLines ? 'opacity-100' : 'opacity-0'}`}
          >
            {line}
          </p>
        ))}
      </div>

      <div className={`transition-opacity duration-1000 ${visibleLines >= lines.length ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <button
          onClick={() => {
            soundFx.playClickSound();
            onContinue();
          }}
          className="px-8 py-4 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] tracking-[0.2em] uppercase text-sm font-semibold flex items-center justify-center space-x-2 cursor-pointer transition-all"
        >
          <span>TIẾP TỤC &rarr;</span>
        </button>
      </div>
    </div>
  );
};
