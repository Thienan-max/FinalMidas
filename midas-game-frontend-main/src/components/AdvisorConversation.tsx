import React, { useState, useRef, useEffect } from 'react';
import { AdvisorMessage, DecisionLog, EconomicMetrics } from '../types';
import { Bot, Send, Sparkles, User, HelpCircle } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { FormattedText } from './FormattedText';

interface AdvisorConversationProps {
  logs: DecisionLog[];
  metrics: EconomicMetrics;
  title: string;
  welcomeVariant: 'fresh' | 'mid-game' | 'completed';
  messages: AdvisorMessage[];
  setMessages: React.Dispatch<React.SetStateAction<AdvisorMessage[]>>;
}

export const AdvisorConversation: React.FC<AdvisorConversationProps> = ({
  logs,
  metrics,
  title,
  welcomeVariant,
  messages,
  setMessages,
}) => {
  // Set initial welcome message
  useEffect(() => {
    if (messages.length === 0) {
      const WELCOME_TEXT: Record<string, string> = {
        fresh: "Kính chào! Ta là Cố vấn Kinh tế Hoàng gia. Bệ hạ chưa bắt đầu trị vì, nhưng ta luôn sẵn lòng giải đáp bất kỳ thắc mắc kinh tế nào — về vàng, tiền tệ, lạm phát, hay bất cứ điều gì bệ hạ tò mò trước khi bước vào ngai vàng.",
        'mid-game': `Kính chào Bệ hạ! Ta thấy người đang giữa nhiệm kỳ, đã ban ${logs.length} sắc lệnh. Ta có đầy đủ sổ sách đến thời điểm này — bệ hạ muốn ta soi lại quyết định nào, hay hỏi về nguyên lý kinh tế đang vận hành?`,
        completed: `Kính chào Bệ hạ! Ta là Cố vấn Kinh tế Trưởng của Bệ hạ. Trong suốt thời gian trị vì, vương quốc đã đạt được danh hiệu **"${title}"**.\n\nTa đã có trong tay đầy đủ sổ sách ghi chép quyết định qua 4 vòng. Bệ hạ muốn ta giải thích nghịch lý kinh tế hay câu hỏi suy ngẫm nào ngày hôm nay?`,
      };

      setMessages([
        {
          id: 'welcome',
          sender: 'advisor',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: WELCOME_TEXT[welcomeVariant],
        }
      ]);
    }
  }, [messages.length, welcomeVariant, logs.length, title, setMessages]);

  const [inputQuestion, setInputQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const presetQuestions = [
    'Tại sao tăng gấp đôi lượng vàng lại không làm dân chúng giàu gấp đôi?',
    'Tại sao tiền cứu trợ khẩn cấp trong đợt hạn hán lại khiến giá bánh mì bùng nổ?',
    'Thuyết MV = PY giải thích những gì đã xảy ra ở Vòng 1 như thế nào?',
    'Mô phỏng Midas này liên hệ ra sao với việc in tiền của các ngân hàng trung ương hiện đại?',
    'Quyết định duy nhất nào đóng góp nhiều nhất vào Điểm Thịnh Vượng cuối cùng của ta?',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

  const handleSendQuestion = async (textToSend?: string) => {
    const question = textToSend || inputQuestion.trim();
    if (!question || isLoading) return;

    soundFx.playClickSound();

    const userMsg: AdvisorMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: question,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuestion('');
    setIsLoading(true);

    try {
      const response = await fetch(`https://midas-game-c2bp.onrender.com/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: question,
          currentState: {
            round: logs?.length || 0,
            goldReserves: metrics?.goldReserves || 0,
            money: metrics?.moneySupply || 0,
            output: metrics?.realOutput || 0,
            price: metrics?.priceLevel || 100,
            trust: metrics?.publicTrust || 100,
            living: metrics?.livingStandard || 100,
            kingdomTitle: title || '',
            decisionLog: (logs || []).map((l) => ({
              round: l.roundTitle,
              choice: l.chosenOptionTitle,
              concept: l.economicConcept,
              mythEcho: l.mythEcho || '',
              deltas: l.deltas,
            })),
          },
          isTurnUpdate: false,
        }),
      });

      let answerText = '';
      let isFallbackMsg = false;

      if (response.ok) {
        try {
          const contentType = response.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            const data = await response.json();
            answerText = data.reply || data.answer || data.error || '';
            isFallbackMsg = false;
          } else {
            const textContent = await response.text();
            if (textContent && !textContent.includes('<!doctype') && !textContent.includes('<html')) {
              answerText = textContent;
            }
          }
        } catch {
          // If response parsing fails, fallback safely
        }
      }

      if (!answerText) {
        if (!response.ok) {
          console.error(`Advisor fetch failed: ${response.status} ${response.statusText}`);
        }
        answerText = `Tâu Bệ hạ, về thắc mắc "${question}":\n\nNhìn lại nhiệm kỳ vừa qua ("${title || 'Quân Vương'}"), chỉ số giá P đạt ${metrics?.priceLevel || 100}, cung tiền M là ${(metrics?.moneySupply || 100000).toLocaleString()} florin và sản lượng Y đạt ${(metrics?.realOutput || 100000).toLocaleString()} đơn vị.\n\nNguyên lý cốt lõi của kinh tế học là: **Sự thịnh vượng thực sự không nằm ở lượng tiền hay vàng cất giữ trong kho báu, mà nằm ở năng lực sản xuất thực tế và sự ổn định của sức mua tiền tệ trong vương quốc.**`;
        isFallbackMsg = true;
      }

      const advisorMsg: AdvisorMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'advisor',
        text: answerText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFallback: isFallbackMsg,
      };

      setMessages((prev) => [...prev, advisorMsg]);
    } catch (err) {
      console.error('Advisor error:', err);
      const errorMsg: AdvisorMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'advisor',
        text: `Tâu Bệ hạ, về thắc mắc "${question}":\n\nXin nhớ quy tắc vàng của kinh tế học: Vàng chỉ đơn thuần là phương tiện trao đổi; hàng hóa thực sự và lao động con người mới là tài sản thực sự của vương quốc.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFallback: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Suggested Reflection Question Pills */}
      <div className="bg-[#121212] border border-[#D4AF37]/20 p-4 shrink-0">
        <div className="flex items-center space-x-1.5 text-[10px] font-sans text-[#D4AF37] uppercase tracking-[0.2em] mb-2.5">
          <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Gợi Ý Câu Hỏi Suy Ngẫm:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {presetQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSendQuestion(q)}
              disabled={isLoading}
              className="px-3 py-1.5 bg-[#181818] hover:bg-[#222] text-gray-300 hover:text-[#D4AF37] text-xs border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all text-left font-sans cursor-pointer disabled:opacity-50"
            >
              "{q}"
            </button>
          ))}
        </div>
      </div>

      {/* Messages Feed Area */}
      <div className="bg-[#151515] border border-[#D4AF37]/30 p-4 sm:p-6 flex-1 overflow-y-auto space-y-4 min-h-[300px]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${
              msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 flex items-center justify-center shrink-0 border border-[#D4AF37] ${
                msg.sender === 'user'
                  ? 'bg-[#1e1e1e] text-[#D4AF37]'
                  : 'bg-[#D4AF37] text-black font-bold'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Message Bubble */}
            <div
              className={`max-w-[82%] p-4 text-sm font-sans leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#1a1a1a] border border-[#D4AF37]/40 text-gray-100'
                  : 'bg-[#121212] border border-[#D4AF37]/20 text-gray-200'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-sans text-[#D4AF37] uppercase tracking-wider mb-1">
                <span>{msg.sender === 'user' ? 'Bệ hạ' : 'Cố vấn Hoàng gia'}</span>
                <span className="text-gray-500">{msg.timestamp}</span>
              </div>
              <FormattedText text={msg.text} />
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start space-x-3">
            <div className="w-8 h-8 bg-[#D4AF37] text-black flex items-center justify-center shrink-0 border border-[#D4AF37]">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-[#121212] border border-[#D4AF37]/20 text-[#D4AF37] p-4 text-xs font-sans uppercase tracking-wider flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37] animate-spin" />
              <span>Đang tra cứu sổ sách kinh tế hoàng gia...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendQuestion();
        }}
        className="flex items-center space-x-2 bg-[#151515] border border-[#D4AF37]/40 p-2 shadow-lg shrink-0"
      >
        <input
          type="text"
          value={inputQuestion}
          onChange={(e) => setInputQuestion(e.target.value)}
          placeholder="Đặt bất kỳ câu hỏi kinh tế nào cho Cố vấn Hoàng gia..."
          className="flex-1 bg-transparent px-4 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none font-sans"
        />
        <button
          type="submit"
          disabled={!inputQuestion.trim() || isLoading}
          id="send-advisor-question-btn"
          className="p-3 border border-[#D4AF37] bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] disabled:opacity-30 disabled:cursor-not-allowed transition-all cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
