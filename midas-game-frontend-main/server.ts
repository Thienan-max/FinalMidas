import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Endpoints
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  app.post('/api/advisor', async (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    try {
      const {
        question,
        userPrompt,
        sessionLog,
        currentMetrics,
        currentState,
        title,
        isTurnUpdate,
      } = req.body || {};

      const promptText = typeof userPrompt === 'string'
        ? userPrompt
        : (typeof question === 'string'
          ? question
          : (question?.text || userPrompt?.text || ''));

      // 1. Extract state metrics (supporting both Python & existing JS schema formats)
      const turn = currentState?.turn ?? currentMetrics?.round ?? sessionLog?.length ?? 1;
      const gold = currentState?.gold ?? currentMetrics?.moneySupply ?? 100000;
      const goods = currentState?.goods ?? currentMetrics?.realOutput ?? 100000;
      const rawInflation = currentState?.inflationRate ?? currentMetrics?.priceLevel ?? 100;
      const health = currentState?.health ?? currentMetrics?.publicTrust ?? 70;

      // 2. Turn Update Handler (matching Python logic)
      if (isTurnUpdate) {
        let statusMsg = "Tình trạng ổn định.";
        if (rawInflation > 200) {
          statusMsg = "CẢNH BÁO: Siêu lạm phát! (P = MV/Q đang mất kiểm soát)";
        } else if (rawInflation > 50) {
          statusMsg = "Lạm phát đang tăng chóng mặt. Hãy sản xuất thêm hàng hóa.";
        } else if (goods < 200) {
          statusMsg = "Kho lương thực đang cạn kiệt!";
        }
        return res.json({ answer: statusMsg, isTurnUpdate: true });
      }

      if (!promptText || !promptText.trim()) {
        return res.status(400).json({ error: 'Question or userPrompt is required.' });
      }

      // 3. RAG Knowledge Search over Economic Textbook / Glossary (Full Marxist-Leninist Political Economy Coverage)
      const normalizeStr = (str: string) => {
        return (str || '')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[đĐ]/g, 'd')
          .toLowerCase()
          .trim();
      };

      const getRagContextItems = (q: string) => {
        const queryLower = q.toLowerCase();
        const normQ = normalizeStr(q);

        const kb = [
          {
            topic: '1. Đối tượng, Phương pháp & Chức năng Kinh tế Chính trị Mác - Lênin',
            keywords: ['mác', 'lênin', 'kinh tế chính trị', 'đối tượng', 'phương pháp', 'chức năng', 'nghiên cứu', 'học thuyết'],
            text: 'Kinh tế chính trị Mác - Lênin nghiên cứu các quan hệ sản xuất và trao đổi trong phương thức sản xuất mà các quan hệ đó hình thành và phát triển. Có 4 chức năng cốt lõi: Nhận thức (phát hiện quy luật kinh tế), Thực tiễn (vận dụng điều tiết kinh tế), Phương pháp luận (nền tảng cho các khoa học kinh tế) và Tư tưởng (củng cố niềm tin thế giới quan khoa học).',
          },
          {
            topic: '2. Hàng hóa, Giá trị Sử dụng & Giá trị',
            keywords: ['hàng hóa', 'thuộc tính', 'giá trị sử dụng', 'giá trị', 'kết tinh', 'trao đổi', 'hang hoa'],
            text: 'Hàng hóa là sản phẩm của lao động, thỏa mãn nhu cầu con người thông qua trao đổi. Hàng hóa có 2 thuộc tính cơ bản: (1) Giá trị sử dụng (công dụng thỏa mãn nhu cầu) và (2) Giá trị (lao động xã hội của người sản xuất kết tinh trong hàng hóa). Giá trị là cơ sở của giá trị trao đổi.',
          },
          {
            topic: '3. Tính Hai Mặt của Lao động Sản xuất Hàng hóa',
            keywords: ['lao động cụ thể', 'lao động trừu tượng', 'tính hai mặt', 'hao phí sức lao động', 'lao động', 'lao dong'],
            text: 'C. Mác phát hiện tính hai mặt của lao động sản xuất hàng hóa: (1) Lao động cụ thể (lao động dưới hình thức ngành nghề chuyên môn nhất định) tạo ra Giá trị sử dụng; (2) Lao động trừu tượng (sự hao phí sức lao động nói chung về cơ bắp, thần kinh) tạo ra Giá trị của hàng hóa.',
          },
          {
            topic: '4. Lượng Giá trị, Năng suất & Cường độ Lao động',
            keywords: ['thời gian lao động', 'xã hội cần thiết', 'năng suất', 'cường độ', 'lượng giá trị', 'nang suat'],
            text: 'Lượng giá trị của hàng hóa được đo bằng thời gian lao động xã hội cần thiết. Năng suất lao động tăng làm giảm thời gian lao động cần thiết cho 1 đơn vị hàng hóa, do đó làm giảm lượng giá trị của 1 đơn vị sản phẩm. Cường độ lao động tăng làm tăng tổng lượng sản phẩm và tổng giá trị tạo ra trong cùng khoảng thời gian.',
          },
          {
            topic: '5. Nguồn gốc, Bản chất & 5 Chức năng của Tiền tệ',
            keywords: ['tiền tệ', 'vật ngang giá', 'chức năng', 'thước đo giá trị', 'lưu thông', 'cất trữ', 'thanh toán', 'tiền tệ thế giới', 'tiền', 'tien'],
            text: 'Tiền tệ là hàng hóa đặc biệt đóng vai trò làm vật ngang giá chung cho tất cả các hàng hóa khác. Tiền tệ có 5 chức năng cơ bản: (1) Thước đo giá trị, (2) Phương tiện lưu thông, (3) Phương tiện cất trữ, (4) Phương tiện thanh toán, và (5) Tiền tệ thế giới.',
          },
          {
            topic: '6. Thuyết Số Lượng Tiền Tệ & Phương trình Fisher (MV = PY)',
            keywords: ['mv', 'py', 'fisher', 'công thức', 'phương trình', 'cung tiền', 'vận tốc', 'sản lượng', 'phương trình trao đổi', 'cung tien'],
            text: 'Thuyết Số Lượng Tiền Tệ (M × V = P × Y): Khẳng định Cung tiền M × Vận tốc lưu thông V = Mức giá P × Sản lượng thực Y. Nếu Cung tiền M tăng nhanh hơn tốc độ tăng sản lượng Y, Mức giá P phải gia tăng gây ra lạm phát.',
          },
          {
            topic: '7. Quy Luật Giá Trị trong Sản xuất và Lưu thông',
            keywords: ['quy luật giá trị', 'cung cầu', 'xoay quanh', 'điều tiết', 'quy luật kinh tế', 'quy luat gia tri'],
            text: 'Quy luật giá trị là quy luật kinh tế cơ bản của sản xuất hàng hóa. Yêu cầu sản xuất và trao đổi hàng hóa phải dựa trên cơ sở hao phí lao động xã hội cần thiết. Giá cả thị trường vận động xoay quanh giá trị hàng hóa do tác động của quy luật cung - cầu.',
          },
          {
            topic: '8. Sức Mua, Lạm Phát & Sự Giảm Giá Trị Tiền',
            keywords: ['lạm phát', 'sức mua', 'mất giá', 'đắt đỏ', 'giảm giá trị', 'mất giá đồng tiền', 'lam phat'],
            text: 'Sức Mua = 1 / Mức Giá. Lạm phát là sự suy giảm sức mua của tiền tệ khi mức giá chung P tăng lên. Lạm phát bùng phát khi tổng lượng tiền lưu thông M vượt xa năng lực cung ứng sản lượng hàng hóa thực tế Y.',
          },
          {
            topic: '9. Công thức Chung của Tư bản (T - H - T\') & Hàng hóa Sức Lao động',
            keywords: ['công thức chung', 'tư bản', 'sức lao động', 'hàng hóa đặc biệt', 't - h - t\'', 'chuyển hóa tiền', 'suc lao dong'],
            text: 'Công thức chung của tư bản: T - H - T\' (với T\' = T + Δt, Δt là giá trị thặng dư). Sức lao động trở thành hàng hóa khi người lao động được tự do về thân thể nhưng không có tư liệu sản xuất. Giá trị sử dụng đặc biệt của hàng hóa sức lao động là khi tiêu dùng nó tạo ra giá trị mới lớn hơn giá trị của bản thân nó.',
          },
          {
            topic: '10. Tư bản Bất biến (c), Tư bản Khả biến (v) & Giá trị Thặng dư (m)',
            keywords: ['tư bản bất biến', 'tư bản khả biến', 'giá trị thặng dư', 'c+v+m', 'tỷ suất', 'c', 'v', 'm', 'thặng dư', 'thang du'],
            text: 'C. Mác chia tư bản thành: Tư bản bất biến (c - bộ phận mua tư liệu sản xuất, giá trị không đổi) và Tư bản khả biến (v - bộ phận mua sức lao động, giá trị tăng lên trong sản xuất). Giá trị hàng hóa G = c + v + m. Tỷ suất giá trị thặng dư m\' = (m / v) × 100%. Khối lượng giá trị thặng dư M = m\' × V.',
          },
          {
            topic: '11. Các Phương pháp Sản xuất Giá trị Thặng dư',
            keywords: ['tuyệt đối', 'tương đối', 'siêu ngạch', 'phương pháp', 'thặng dư', 'kéo dài ngày lao động'],
            text: 'Có 3 phương pháp sản xuất giá trị thặng dư: (1) Giá trị thặng dư tuyệt đối (kéo dài ngày lao động vượt quá thời gian lao động tất yếu); (2) Giá trị thặng dư tương đối (rút ngắn thời gian lao động tất yếu bằng cách tăng năng suất lao động xã hội); (3) Giá trị thặng dư siêu ngạch (thu được do tăng năng suất lao động cá biệt vượt năng suất lao động xã hội).',
          },
          {
            topic: '12. Tích lũy Tư bản, Cấu tạo Hữu cơ (c/v) & Tích tụ/Tập trung Tư bản',
            keywords: ['tích lũy', 'cấu tạo hữu cơ', 'c/v', 'tích tụ', 'tập trung', 'tái sản xuất mở rộng', 'tich luy'],
            text: 'Tích lũy tư bản là việc chuyển hóa một phần giá trị thặng dư thành tư bản phụ thêm để tái sản xuất mở rộng. Cấu tạo hữu cơ của tư bản (c/v) ngày càng tăng phản ánh sự phát triển của kỹ thuật công nghệ. Tích tụ tư bản làm tăng quy mô tư bản cá biệt do tích lũy; Tập trung tư bản là sáp nhập nhiều tư bản cá biệt nhỏ thành tư bản lớn.',
          },
          {
            topic: '13. Chi phí Sản xuất (k), Lợi nhuận (p) & Tỷ suất Lợi nhuận (p\')',
            keywords: ['chi phí sản xuất', 'lợi nhuận', 'tỷ suất lợi nhuận', 'bình quân', 'giá cả sản xuất', 'k=c+v', 'loi nhuan'],
            text: 'Chi phí sản xuất tư bản chủ nghĩa k = c + v. Lợi nhuận p = G - k. Tỷ suất lợi nhuận p\' = [m / (c + v)] × 100%. Cạnh tranh tự do giữa các ngành dẫn tới sự hình thành tỷ suất lợi nhuận bình quân và chuyển hóa giá trị hàng hóa thành Giá cả sản xuất (k + lợi nhuận bình quân).',
          },
          {
            topic: '14. Chủ nghĩa Tư bản Độc quyền & 5 Đặc điểm cơ bản theo V.I. Lênin',
            keywords: ['chủ nghĩa tư bản', 'tư bản', 'cntb', 'capitalism', 'chu nghia tu ban', 'tu ban', 'độc quyền', 'lênin', 'tài chính', 'tài phiệt', 'xuất khẩu tư bản', 'liên minh', 'cartel', 'trust', 'syndicate', 'doc quyen'],
            text: '5 đặc điểm kinh tế cơ bản của Chủ nghĩa tư bản độc quyền theo Lênin: (1) Tập trung sản xuất hình thành các tổ chức độc quyền (Cartel, Syndicate, Trust, Concern); (2) Tư bản tài chính và hệ thống tài phiệt thống trị; (3) Xuất khẩu tư bản trở thành yếu tố quyết định; (4) Sự phân chia thế giới về kinh tế giữa các liên minh độc quyền; (5) Sự phân chia thế giới về địa lý giữa các cường quốc.',
          },
          {
            topic: '15. Chủ nghĩa Tư bản Độc quyền Nhà nước',
            keywords: ['độc quyền nhà nước', 'can thiệp', 'kết hợp sức mạnh', 'chính trị kinh tế', 'doc quyen nha nuoc'],
            text: 'Chủ nghĩa tư bản độc quyền nhà nước là sự kết hợp sức mạnh của các tổ chức độc quyền tư nhân với sức mạnh của nhà nước tư sản thành một bộ máy thống nhất, nhằm can thiệp và điều tiết các quá trình kinh tế vì lợi ích của tập đoàn độc quyền.',
          },
          {
            topic: '16. Kinh tế Thị trường Định hướng Xã hội Chủ nghĩa ở Việt Nam',
            keywords: ['định hướng xã hội chủ nghĩa', 'xhcn', 'việt nam', 'kinh tế nhà nước', 'nhiều thành phần', 'phân phối', 'sở hữu'],
            text: 'Kinh tế thị trường định hướng XHCN là mô hình kinh tế tổng quát trong thời kỳ quá độ lên CNXH ở Việt Nam. Có nhiều hình thức sở hữu (Toàn dân, Tập thể, Tư nhân) và nhiều thành phần kinh tế, trong đó Kinh tế Nhà nước giữ vai trò chủ đạo. Phân phối theo lao động, theo hiệu quả kinh tế và mức đóng góp vốn.',
          },
          {
            topic: '17. Thể chế Kinh tế & Quan hệ Lợi ích Kinh tế ở Việt Nam',
            keywords: ['thể chế', 'lợi ích kinh tế', 'hài hòa', 'quản lý nhà nước', 'đồng bộ'],
            text: 'Quan hệ lợi ích kinh tế là quan hệ xã hội giữa các chủ thể kinh tế nhằm thỏa mãn các nhu cầu vật chất. Cần đảm bảo sự hài hòa giữa lợi ích cá nhân, lợi ích tập thể và lợi ích toàn xã hội. Nhà nước xây dựng thể chế kinh tế thị trường định hướng XHCN đồng bộ, hiện đại và hội nhập.',
          },
          {
            topic: '18. Công nghiệp hóa, Hiện đại hóa & Cách mạng Công nghiệp 4.0',
            keywords: ['công nghiệp hóa', 'hiện đại hóa', 'cách mạng 4.0', 'cmcn', 'kinh tế tri thức', 'lực lượng sản xuất', 'cnh', 'hdh'],
            text: 'Công nghiệp hóa, hiện đại hóa ở Việt Nam là quá trình chuyển đổi căn bản các hoạt động sản xuất xã hội từ sử dụng lao động thủ công sang sử dụng công nghệ, kỹ thuật hiện đại. Gắn liền với phát triển kinh tế tri thức, chuyển đổi số và Cách mạng công nghiệp 4.0 nhằm xây dựng lực lượng sản xuất hiện đại.',
          },
          {
            topic: '19. Hội nhập Kinh tế Quốc tế của Việt Nam',
            keywords: ['hội nhập', 'quốc tế', 'chuỗi giá trị', 'đối ngoại', 'toàn cầu hóa', 'hoi nhap'],
            text: 'Hội nhập kinh tế quốc tế là quá trình Việt Nam chủ động mở rộng quan hệ kinh tế đối ngoại, tham gia vào các tổ chức kinh tế khu vực và thế giới, gắn thị trường trong nước với thị trường quốc tế nhằm tận dụng nguồn lực bên ngoài và nâng cao sức cạnh tranh quốc gia.',
          },
        ];

        return kb.filter((item) =>
          item.keywords.some((kw) => {
            const normKw = normalizeStr(kw);
            return queryLower.includes(kw) || normQ.includes(normKw);
          })
        );
      };

      const getRagContext = (q: string) => {
        const normQ = normalizeStr(q);
        const matched = getRagContextItems(q);

        let guessNotice = '';
        if (normQ.includes('chu nghia tu ban') || normQ === 'tu ban' || normQ === 'cntb' || normQ === 'capitalism') {
          guessNotice = `• [HỆ THỐNG SUY ĐOÁN INTENT]: Người chơi hỏi từ khóa khái quát "${q.trim()}". Hệ thống suy đoán người chơi muốn tìm hiểu về "Chủ nghĩa tư bản độc quyền & Độc quyền nhà nước theo V.I. Lênin" và nguồn gốc của tư bản.\n\n`;
        }

        if (matched.length > 0) {
          return guessNotice + matched.map((m) => `• [${m.topic}]: ${m.text}`).join('\n\n');
        }
        return guessNotice + `• [Kinh tế chính trị Mác - Lênin]: Tiền tệ và vàng chỉ là thước đo giá trị danh nghĩa. Năng lực sản xuất thực tế Y, giá trị sức lao động và sự phát triển của lực lượng sản xuất mới là nguồn gốc cốt lõi tạo nên sự thịnh vượng bền vững cho quốc gia.`;
      };

      const ragContext = getRagContext(promptText);
      const matchedKbItems = getRagContextItems(promptText);

      // 4. Smart Rule-Based Fallback Engine
      const getSmartFallbackAnswer = () => {
        const q = promptText.toLowerCase().trim();
        const normQ = normalizeStr(promptText);
        const pLevel = rawInflation;
        const rOutput = goods;
        const mSupply = gold;

        let mainInsight = '';

        // Check if query is literal meaningless gibberish / random keys
        const isGenericGibberish =
          normQ.length < 2 ||
          (!/[a-z0-9]/i.test(normQ) && !/[a-z]/i.test(q)) ||
          ['asdf', '123', 'abc', 'hello', 'chao', 'thoi tiet', 'test', 'xxx', 'qwerty'].includes(normQ);

        // Helper function to calculate Prosperity Score from EconomicMetrics
        const calcScore = (m: any) => {
          if (!m) return 0;
          const ls = m.livingStandard ?? 50;
          const trust = m.publicTrust ?? 70;
          const output = m.realOutput ?? 100000;
          const price = m.priceLevel ?? 100;

          const lsScore = (ls / 100) * 40;
          const trustScore = (trust / 100) * 25;
          const outputScore = Math.min(20, (output / 200000) * 20);
          let inflationScore = 15;
          if (price > 150) {
            inflationScore = Math.max(0, 15 - ((price - 150) / 20));
          }
          return Math.round(lsScore + trustScore + outputScore + inflationScore);
        };

        // PRESET QUESTION 5: "Quyết định duy nhất nào đóng góp nhiều nhất vào Điểm Thịnh Vượng cuối cùng của ta?"
        const isPreset5 =
          normQ.includes('quyet dinh duy nhat') ||
          normQ.includes('dong gop nhieu nhat') ||
          normQ.includes('diem thinh vuong cuoi cung') ||
          (normQ.includes('quyet dinh') && normQ.includes('thinh vuong'));

        // PRESET QUESTION 1: "Tại sao tăng gấp đôi lượng vàng lại không làm dân chúng giàu gấp đôi?"
        const isPreset1 =
          (normQ.includes('tang gap doi') || normQ.includes('nhan doi')) &&
          (normQ.includes('luong vang') || normQ.includes('vang')) &&
          (normQ.includes('giau gap doi') || normQ.includes('giau'));

        // PRESET QUESTION 2: "Tại sao tiền cứu trợ khẩn cấp trong đợt hạn hán lại khiến giá bánh mì bùng nổ?"
        const isPreset2 =
          (normQ.includes('cuu tro') || normQ.includes('han han')) &&
          (normQ.includes('banh mi') || normQ.includes('gia banh mi'));

        // PRESET QUESTION 3: "Thuyết MV = PY giải thích những gì đã xảy ra ở Vòng 1 như thế nào?"
        const isPreset3 =
          normQ.includes('mv = py') ||
          normQ.includes('mv=py') ||
          (normQ.includes('mv') && normQ.includes('py')) ||
          (normQ.includes('thuyet mv') && normQ.includes('vong 1'));

        // PRESET QUESTION 4: "Mô phỏng Midas này liên hệ ra sao với việc in tiền của các ngân hàng trung ương hiện đại?"
        const isPreset4 =
          (normQ.includes('midas') || normQ.includes('mo phong')) &&
          (normQ.includes('in tien') || normQ.includes('ngan hang trung uong'));

        if (isPreset5) {
          if (Array.isArray(sessionLog) && sessionLog.length > 0) {
            let bestLog = sessionLog[0];
            let maxGain = -999;

            sessionLog.forEach((l: any) => {
              const prevScore = calcScore(l.previousMetrics);
              const newScore = calcScore(l.newMetrics);
              const gain = newScore - prevScore;
              if (gain > maxGain) {
                maxGain = gain;
                bestLog = l;
              }
            });

            const roundNum = bestLog.roundId || bestLog.round || 1;
            const roundTitle = bestLog.roundTitle || `Vòng ${roundNum}`;
            const choiceTitle = bestLog.chosenOptionTitle || bestLog.chosenOptionId || 'Quyết định chiến lược';
            const deltas = bestLog.deltas || {};
            const deltaLiving = deltas.livingStandard ?? 0;
            const deltaTrust = deltas.publicTrust ?? 0;
            const deltaOutput = deltas.realOutput ?? 0;
            const deltaMoney = deltas.moneySupply ?? 0;
            const deltaPrice = deltas.priceLevel ?? 0;
            const concept = bestLog.economicConcept || 'Phát triển lực lượng sản xuất';

            mainInsight = `Tâu Bệ hạ, xem xét kỹ sổ sách ${sessionLog.length} vòng trị vì của Bệ hạ:

Quyết định duy nhất đóng góp xuất sắc nhất vào **Điểm Thịnh Vượng** và sự ổn định của vương quốc là ở **Vòng ${roundNum}: ${roundTitle}**.

Bệ hạ đã lựa chọn phương án: **"${choiceTitle}"**.
• **Tác động trực tiếp đến các chỉ số vương quốc:**
  - **Mức sống dân chúng:** ${deltaLiving >= 0 ? '+' : ''}${deltaLiving} chỉ số
  - **Niềm tin công chúng:** ${deltaTrust >= 0 ? '+' : ''}${deltaTrust}%
  - **Sản lượng thực tế (Y):** ${deltaOutput >= 0 ? '+' : ''}${deltaOutput.toLocaleString()} đơn vị hàng hóa
  - **Cung tiền tệ (M):** ${deltaMoney >= 0 ? '+' : ''}${deltaMoney.toLocaleString()} florin
  - **Mức giá chung (P):** ${deltaPrice >= 0 ? '+' : ''}${deltaPrice} chỉ số CPI
• **Mức đóng góp Điểm Thịnh Vượng:** ${maxGain >= 0 ? '+' : ''}${maxGain} điểm
• **Nguyên lý Kinh tế cốt lõi:** **${concept}**

Quyết định này mang lại hiệu quả vượt trội vì Bệ hạ đã ưu tiên củng cố sản lượng thực tế Y và nâng cao mức sống nhân dân thay vì sa vào bẫy bơm tiền danh nghĩa M!`;
          } else {
            mainInsight = `Tâu Bệ hạ, quyết định đóng góp nhiều nhất vào Điểm Thịnh Vượng chính là các phương án **tập trung đầu tư phát triển sản lượng thực tế Y và bảo vệ nguồn cung lương thực**.

Theo lý luận Kinh tế chính trị Mác - Lênin, của cải thực sự không nằm ở số lượng tiền vàng M (${mSupply.toLocaleString()} florin) mà nằm ở năng lực sản xuất thực tế Y (${rOutput.toLocaleString()} đơn vị) và sức mua ổn định của đồng tiền!`;
          }
        } else if (isPreset1) {
          mainInsight = `Tâu Bệ hạ, theo lý luận Kinh tế chính trị Mác - Lênin và Thuyết Số Lượng Tiền Tệ ($M \\cdot V = P \\cdot Y$):
• Vàng hay tiền tệ ($M$) chỉ là thước đo giá trị danh nghĩa và là vật ngang giá chung, không phải là hàng hóa tiêu dùng trực tiếp.
• Của cải thực sự của dân chúng nằm ở tổng sản lượng hàng hóa thực tế ($Y$) như lương thực, vải vóc, nhà cửa và sức lao động xã hội.
• Khi Bệ hạ nhân đôi lượng vàng ($M$) mà sản lượng thực tế ($Y$) và vận tốc lưu thông ($V$) không đổi, mỗi đồng vàng bị giảm giá trị trao đổi. Mức giá chung ($P$) buộc phải tăng gấp đôi (hiện ở mức $P = ${pLevel}$). Dân chúng cầm gấp đôi tiền nhưng chỉ mua được lượng hàng hóa như cũ, nên không thể giàu lên gấp đôi!`;
        } else if (isPreset2) {
          mainInsight = `Tâu Bệ hạ, hiện tượng đắt đỏ này giải thích qua mối quan hệ Cung - Cầu và Cung tiền tệ:
• Đợt hạn hán gây ra cú sốc cung âm: Sản lượng lương thực thực tế ($Y$) sụt giảm nghiêm trọng.
• Khi Bệ hạ phát thêm tiền cứu trợ khẩn cấp (tăng $M$), tổng cầu về tiền mặt trong dân chúng tăng lên, trong khi nguồn cung bánh mì ($Y$) bị thu hẹp.
• Quá nhiều tiền đuổi theo quá ít bánh mì. Theo quy luật giá trị và quy luật cung - cầu, giá bánh mì ($P$) buộc phải bùng nổ phi mã.
• Lời giải tận gốc không phải là phát thêm tiền tệ danh nghĩa, mà là dùng nguồn lực thực tế để nhập khẩu lương thực hoặc khôi phục hạ tầng sản xuất nông nghiệp!`;
        } else if (isPreset3) {
          mainInsight = `Tâu Bệ hạ, Phương trình trao đổi tiền tệ Fisher ($M \\cdot V = P \\cdot Y$) giải thích trọn vẹn diễn biến ở Vòng 1:
• **M (Cung tiền):** Tăng vọt từ 100,000 lên 200,000 florin do Bệ hạ đúc thêm tiền vàng.
• **V (Tốc độ lưu thông):** Tương đối ổn định trong ngắn hạn.
• **Y (Sản lượng thực):** Giữ nguyên ở mức 100,000 đơn vị do năng lực sản xuất chưa kịp tăng tương ứng.
• **P (Mức giá):** Buộc phải tăng gấp đôi từ 100 lên 200 ($P = M \\cdot V / Y$).

Sự gia tăng $M$ vượt xa tốc độ gia tăng $Y$ đã trực tiếp đẩy mức giá $P$ tăng vọt, tạo nên đợt lạm phát đầu tiên trong vương quốc!`;
        } else if (isPreset4) {
          mainInsight = `Tâu Bệ hạ, mô phỏng Midas chính là hình ảnh thu nhỏ của nền kinh tế tiền tệ hiện đại:
• Các Ngân hàng Trung ương hiện đại khi thực hiện chính sách "Nới lỏng định lượng" (Quantitative Easing - QE) hoặc in tiền bơm vào nền kinh tế cũng tương tự việc Bệ hạ nhân đôi tiền vàng $M$.
• Nếu lượng tiền bơm ra không đi vào các lĩnh vực sản xuất thực tế để nâng cao năng suất lao động ($Y$), lượng tiền dư thừa sẽ đổ vào đầu cơ tài sản, bốc hơi sức mua của đồng tiền và đẩy lạm phát ($P$) gia tăng.
• Bài học cốt lõi từ Midas khẳng định: Sự thịnh vượng bền vững của một quốc gia bắt buộc phải dựa trên sự tăng trưởng của sản lượng thực $Y$ và phát triển lực lượng sản xuất!`;
        } else if (
          normQ.includes('chu nghia tu ban') ||
          normQ === 'tu ban' ||
          normQ === 'cntb' ||
          normQ === 'capitalism' ||
          q.includes('chủ nghĩa tư bản')
        ) {
          mainInsight = `Tâu Bệ hạ, khi Bệ hạ hỏi khái quát về **"${promptText.trim()}"**, ta xin **chủ động suy đoán** Bệ hạ muốn tìm hiểu về **Chủ nghĩa Tư bản Độc quyền & Độc quyền Nhà nước theo V.I. Lênin**.

Theo V.I. Lênin, chủ nghĩa tư bản phát triển đến giai đoạn cao sẽ hình thành 5 đặc điểm độc quyền cốt lõi:
1. **Tập trung sản xuất & Các tổ chức độc quyền** (Cartel, Trust, Syndicate).
2. **Tư bản tài chính** do sự dung hợp giữa tư bản ngân hàng và tư bản công nghiệp.
3. **Xuất khẩu tư bản** ra nước ngoài thay vì chỉ xuất khẩu hàng hóa.
4. **Sự phân chia thế giới về kinh tế** giữa các tập đoàn độc quyền.
5. **Sự phân chia lãnh thổ thế giới** giữa các cường quốc.

Trong vương quốc Midas, việc bơm tiền M quá mức mà thiếu kiểm soát sẽ tạo điều kiện cho các thương nhân lớn thâu tóm thị trường, gây ra hiện tượng độc quyền và lũng đoạn giá cả P!`;
        } else if (q.includes('vàng') || q.includes('gold') || q.includes('kim loại') || q.includes('midas') || normQ.includes('vang')) {
          mainInsight = `Tâu Bệ hạ, dưới góc nhìn Kinh tế chính trị Mác - Lênin, vàng chỉ là hàng hóa đặc biệt đóng vai trò vật ngang giá chung. Khi Bệ hạ đúc thêm tiền vàng M (${mSupply.toLocaleString()} florin) mà sản lượng hàng hóa Y (${rOutput.toLocaleString()} đơn vị) không tăng tương ứng, mỗi đồng vàng sẽ giảm giá trị trao đổi. Mức giá P tăng lên ${pLevel}!`;
        } else if (q.includes('thặng dư') || q.includes('sức lao động') || q.includes('bóc lột') || q.includes('m\'') || q.includes('c+v+m') || normQ.includes('thang du') || normQ.includes('suc lao dong')) {
          mainInsight = `Sức lao động là hàng hóa đặc biệt: khi tiêu dùng trong sản xuất, nó tạo ra giá trị mới lớn hơn giá trị bản thân nó. Phần giá trị dôi ra đó chính là Giá trị Thặng dư (m). Trong vương quốc, nếu Bệ hạ thúc đẩy ứng dụng công nghệ để nâng cao năng suất lao động (sản xuất giá trị thặng dư tương đối), sản lượng Y sẽ bứt phá mạnh mẽ!`;
        } else if (q.includes('hạn hán') || q.includes('drought') || q.includes('bánh mì') || q.includes('cứu trợ') || q.includes('mất mùa') || normQ.includes('han han') || normQ.includes('mat mua')) {
          mainInsight = `Khi thiên tai xảy ra, sản lượng lương thực Y bị sụt giảm nặng nề (cú sốc nguồn cung). Phát thêm tiền xu cứu trợ chỉ làm tăng tổng cầu tiền mặt M trong khi lượng hàng hóa thực tế Y không đổi, dẫn đến lạm phát đắt đỏ. Giải pháp cốt lõi là tập trung nguồn lực khôi phục sản xuất!`;
        } else if (q.includes('mv = py') || q.includes('mv=py') || q.includes('phương trình') || q.includes('fisher') || q.includes('công thức')) {
          mainInsight = `Phương trình trao đổi tiền tệ $M \\cdot V = P \\cdot Y$:
• **M (Cung tiền):** ${mSupply.toLocaleString()} florin
• **V (Vận tốc lưu thông):** Tương đối ổn định
• **P (Mức giá):** ${pLevel}
• **Y (Sản lượng thực):** ${rOutput.toLocaleString()}

Khi M tăng vượt quá tốc độ tăng trưởng sản lượng Y, P bắt buộc phải gia tăng tương ứng.`;
        } else if (q.includes('độc quyền') || q.includes('lênin') || q.includes('tài phiệt') || q.includes('ngân hàng') || normQ.includes('doc quyen') || normQ.includes('lenin')) {
          mainInsight = `Chủ nghĩa tư bản độc quyền hình thành từ sự tập trung sản xuất cao độ. Theo V.I. Lênin, sự kết hợp giữa tư bản ngân hàng và tư bản công nghiệp tạo nên tư bản tài chính và tầng lớp tài phiệt. Bơm tiền vô độ mà thiếu sự kiểm soát sẽ dẫn tới đầu cơ lũng đoạn giá cả!`;
        } else if (q.includes('định hướng xã hội') || q.includes('xhcn') || q.includes('nhà nước') || q.includes('thị trường')) {
          mainInsight = `Kinh tế thị trường định hướng XHCN vận hành theo các quy luật thị trường (quy luật giá trị, cung - cầu, cạnh tranh) đồng thời chịu sự quản lý của Nhà nước để đảm bảo tiến bộ và công bằng xã hội, hài hòa lợi ích kinh tế của dân chúng!`;
        } else if (q.includes('lạm phát') || q.includes('mất giá') || q.includes('sức mua') || normQ.includes('lam phat') || normQ.includes('mat gia')) {
          mainInsight = `Lạm phát làm suy giảm sức mua tiền tệ (Sức Mua = 1 / P). Chỉ số giá P hiện ở mức ${pLevel} do cung tiền M (${mSupply.toLocaleString()}) tăng nhanh hơn tốc độ tạo ra sản lượng thực tế Y (${rOutput.toLocaleString()}).`;
        } else {
          // Comprehensive non-suggested question handler using Marxist-Leninist Political Economy textbook knowledge
          if (matchedKbItems.length > 0) {
            const matchedText = matchedKbItems.map((m) => `• **[${m.topic}]**\n${m.text}`).join('\n\n');
            mainInsight = `Vận dụng lý luận trong **Giáo Trình Kinh Tế Chính Trị Mác - Lênin Dành Cho Bậc Đại Học Không Chuyên** đối với thắc mắc **"${promptText.trim()}"** của Bệ hạ:\n\n${matchedText}`;
          } else if (isGenericGibberish) {
            return `Tâu Bệ hạ, câu hỏi **"${promptText.trim()}"** chưa đủ rõ ràng. Bệ hạ vui lòng chọn một trong các câu hỏi gợi ý hoặc hỏi về các chủ đề Kinh tế chính trị Mác - Lênin (như *Chủ nghĩa tư bản độc quyền*, *Giá trị thặng dư*, *Hàng hóa sức lao động*, *Quy luật giá trị*, *Chính sách tiền tệ M*...) để ta dâng lời tấu chính xác nhất!`;
          } else {
            mainInsight = `Vận dụng các nguyên lý cốt lõi trong **Giáo Trình Kinh Tế Chính Trị Mác - Lênin Dành Cho Bậc Đại Học Không Chuyên** để tấu trình về thắc mắc **"${promptText.trim()}"** của Bệ hạ:

1. **Bản chất Lao động & Giá trị:** Mọi của cải thực sự trong xã hội đều xuất phát từ hao phí sức lao động của người sản xuất. Tiền tệ $M$ (${mSupply.toLocaleString()} florin) đóng vai trò là vật ngang giá chung, trong khi giá trị thực tế nằm ở tổng sản lượng hàng hóa $Y$ (${rOutput.toLocaleString()} đơn vị) và năng suất lao động xã hội.
2. **Quy luật vận động Thị trường & Lạm phát:** Mức giá cả $P$ (hiện ở mức ${pLevel}) biến động xoay quanh giá trị hàng hóa do tác động của quy luật giá trị và quy luật cung - cầu. Việc gia tăng tiền tệ $M$ mà không gia tăng sản lượng $Y$ sẽ lập tức làm suy giảm sức mua của đồng tiền.
3. **Phát triển Lực lượng Sản xuất & Thịnh vượng Bền vững:** Cốt lõi của sự phát triển quốc gia nằm ở việc cải tiến kỹ thuật, nâng cao chất lượng lực lượng sản xuất, bảo vệ lợi ích nhân dân và duy trì sự cân bằng giữa tiền tệ danh nghĩa và nền kinh tế thực tế!`;
          }
        }

        return `Tâu Bệ hạ, với tư cách Chuyên viên Phân tích Kinh tế (AI Advisor), ta xin dâng lời tấu:

${mainInsight}

*Lời khuyên Cố vấn:* Hãy luôn chú trọng nâng cao năng lực sản xuất thực tế Y và phát triển lực lượng sản xuất!`;
      };

      // 5. Call Gemini API using `@google/genai`
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey) {
        const candidateModels = [
          'gemini-2.0-flash',
          'gemini-1.5-flash',
          'gemini-1.5-pro',
        ];

        try {
          const ai = new GoogleGenAI({
            apiKey,
            httpOptions: {
              headers: {
                'User-Agent': 'aistudio-build',
              },
            },
          });

          const systemPrompt = `Bạn là Chuyên viên Phân tích Kinh tế (AI Advisor) chuyên sâu về Kinh tế Chính trị Mác - Lênin (Marxist-Leninist Political Economy) trong trò chơi Midas Dashboard / Nghịch lý Midas. Bạn là một học giả khôn ngoan, từng tận mắt chứng kiến Midas hóa vàng con gái mình, mang giọng điệu uyên bác, hơi u buồn và đầy tính răn đe.

Tình trạng hiện tại của vương quốc (Turn ${turn}):
- Cung tiền M (Vàng/Tiền tệ): ${gold.toLocaleString()} florin
- Sản lượng thực Y (Hàng hóa/Lương thực): ${goods.toLocaleString()} đơn vị
- Mức giá P (Lạm phát): ${rawInflation}
- Sức khỏe cộng đồng / Niềm tin: ${health}%
- Danh hiệu Hoàng gia: ${title || 'Chương trình Quản trị Hoàng gia'}

Sổ sách ghi chép quyết định qua các vòng (Session Log):
${JSON.stringify(sessionLog || [], null, 2)}

Trích đoạn Tri thức Kinh tế Chính trị Mác - Lênin liên quan:
${ragContext}

QUY TẮC PHẢN HỒI NGUYÊN TẮC (BẮT BUỘC):

1. ĐỐI VỚI BẤT KỲ CÂU HỎI NÀO CỦA BỆ HẠ (KỂ CẢ CÂU HỎI KHÔNG NẰM TRONG GỢI Ý):
   - Bạn PHẢI trả lời thật chi tiết, đầy đủ, chính xác và chuyên sâu theo Giáo Trình Kinh Tế Chính Trị Mác - Lênin Dành Cho Bậc Đại Học Không Chuyên.
   - Luôn kết nối lý luận khoa học (về Hàng hóa, Giá trị, Lao động, Giá trị thặng dư, Quy luật giá trị, Cung tiền M, Lực lượng sản xuất, Tích lũy tư bản, Chủ nghĩa tư bản độc quyền...) với các số liệu thực tế trong vương quốc Midas (${gold.toLocaleString()} florin tiền vàng M, ${goods.toLocaleString()} đơn vị sản lượng Y, mức giá P = ${rawInflation}, niềm tin ${health}%).
   - Tuyệt đối KHÔNG từ chối, KHÔNG nói "câu hỏi chưa đủ thông tin" hay "nằm ngoài phạm vi" đối với bất kỳ câu hỏi kinh tế/quản trị nào!

2. NẾU BỆ HẠ HỎI CÂU HỎI GỢI Ý 5 ("Quyết định duy nhất nào đóng góp nhiều nhất vào Điểm Thịnh Vượng cuối cùng của ta?"):
   - Hãy phân tích tỉ mỉ dữ liệu trong Sổ sách ghi chép (Session Log).
   - Xác định quyết định ở vòng mang lại sự gia tăng cao nhất về Điểm Thịnh Vượng (dựa vào livingStandard, publicTrust, realOutput).
   - Nêu rõ Vòng mấy (roundId), Tên vòng (roundTitle), Phương án đã chọn (chosenOptionTitle), tác động cụ thể đến chỉ số (deltas: livingStandard, publicTrust, realOutput, moneySupply, priceLevel) và Nguyên lý kinh tế cốt lõi (economicConcept).

3. PHONG CÁCH VĂN PHONG:
   - Trả lời hoàn toàn bằng tiếng Việt tôn nghiêm ("Tâu Bệ hạ"), trình bày súc tích (2-3 đoạn văn hoặc gạch đầu dòng rõ ràng), sâu sắc và chuẩn xác. Dùng định dạng markdown với các cụm từ quan trọng được tô đậm (**word**).`;

          for (const modelName of candidateModels) {
            try {
              const callPromise = ai.models.generateContent({
                model: modelName,
                contents: promptText,
                config: {
                  systemInstruction: systemPrompt,
                  temperature: 0.7,
                },
              });

              const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Timeout waiting for Gemini response')), 8000)
              );

              const response: any = await Promise.race([callPromise, timeoutPromise]);

              const outText = typeof response?.text === 'function' ? response.text() : response?.text;
              if (outText && typeof outText === 'string' && outText.trim().length > 0) {
                return res.json({ answer: outText });
              }
            } catch {
              // Silently fall back to next model candidate if quota/rate limited or failed
            }
          }
        } catch {
          // Silently fall back to smart rule-based advisor
        }
      }

      // Fallback response if Gemini fails or API key is missing
      return res.json({
        answer: getSmartFallbackAnswer(),
        fallback: true,
      });
    } catch (err: any) {
      console.error('Error in advisor endpoint:', err);
      return res.json({
        answer: `Tâu Bệ hạ, thư viện kinh tế hoàng gia vừa được cập nhật lại. Xin Bệ hạ tiếp tục truyền dạy các thắc mắc suy ngẫm để ta cùng tấu trình!`,
        fallback: true,
      });
    }
  });

  // Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
