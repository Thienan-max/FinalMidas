--- Midas_Paradox_Prompt_Specification ---
THE MIDAS PARADOX
Interactive Economic Simulation Game — System Specification & Prompt Architecture
1. Executive Game Overview
Title: The Midas Paradox (Nghịch Lý Midas)Tagline: “When everything turns to gold, is the kingdom truly wealthy?”Genre: Economic Simulation / Interactive Narrative GamePlaytime: 5 – 7 MinutesCore Concept: An educational interactive experience demonstrating key macroeconomic principles—specifically distinguishing between nominal monetary wealth (gold/money) and real productive wealth (goods, services, and productive capacity).
2. Title Screen & Visual Architecture
UI & Visual Styling Specifications:
Background Theme: Deep, dark luxury aesthetic (Slate Charcoal / Obsidian Black #121212).
Color Palette: Midas Gold (#D4AF37) accents against dark background; regal gold typography.
Iconography: Stylized royal crown emblem positioned above the main game title.
Visual Dynamics: Subtle ambient lighting with gently drifting golden light particles in the background.
Typography: Large, majestic serif headline font for title; modern clean sans-serif for secondary text.
Call to Action (CTA): High-contrast, prominent 'START GAME' button with a glowing hover effect.
User Flow: Clicking 'START GAME' transitions directly into the narrative introduction or Round 1.
3. Kingdom Economic Indicators (State Engine)
The game tracks six interconnected macroeconomic metrics that update dynamically after every decision:
Indicator (Metric)
Economic Meaning & Description
Gold Reserves
Physical gold held within the royal treasury.
Money Supply
Total volume of currency currently circulating in the economy.
Real Output / Production
Total real volume of physical goods and services produced by the kingdom.
Price Level (Inflation)
General cost level and expensiveness of goods and services.
Public Trust (Confidence)
Citizens' degree of faith in the monarchy and economic system.
Living Standard (Well-being)
Real purchasing power and overall quality of life of the populace.
4. Four-Round Simulation Dynamics
Round 1 — The Golden Touch
Scenario: King Midas seeks to rapidly fill the treasury using his magic touch.
Decision Choices:
Option A: Transmute palace decorations into pure gold.
Option B: Transmute productive agricultural tools and machinery into gold.
Option C: Transmute only a strictly limited, controlled amount of gold.
Option D: Refrain from using transmutation; focus entirely on physical production.
Economic Lesson: Increasing monetary gold does not equate to increasing real output. Transmuting tools inflates treasury gold but severely damages the kingdom's productive capacity.
Round 2 — Minting Currency
Scenario: The royal court proposes using the newly acquired gold to mint coins and distribute them to the citizenry.
Decision Choices:
Option A: Mint and distribute a massive volume of new coins.
Option B: Mint coins strictly proportional to real production growth.
Option C: Mint no additional coins.
Option D: Invest treasury gold into agricultural technology and infrastructure.
Economic Lesson: Nominal income growth does not guarantee real purchasing power growth unless physical output increases alongside it.
Round 3 — Inflationary Pressures
Scenario: Bread prices surge rapidly; citizens begin panic-hoarding goods and losing confidence in the currency.
Decision Choices:
Option A: Issue emergency stimulus/relief cash directly to households.
Option B: Reduce the rate of money minting.
Option C: Direct capital investments toward expanding goods and food output.
Option D: Impose strict price ceilings on essential goods.
Economic Lesson: Short-term reactive fixes (like printing relief money or price controls) can trigger severe long-term unintended economic consequences.
Round 4 — Exogenous Supply Shock (Crop Failure)
Scenario: A severe drought causes a sharp, disastrous drop in agricultural output.
Decision Choices:
Option A: Use treasury gold reserves to import food from neighboring kingdoms.
Option B: Print emergency relief money for citizens.
Option C: Invest heavily in irrigation and agricultural recovery.
Option D: Lock treasury gold away to maintain high reserve figures.
Economic Lesson: Gold facilitates trade and exchange, but cannot directly substitute for real food or native productive capability.
5. End-of-Term Performance Report Screen
Upon completing Round 4, the player is presented with a comprehensive summary dashboard comprising:
Kingdom Title Awarded: A descriptive title based on gameplay performance (e.g., 'Midas the Illusory', 'The Inflationist King', 'The Wise Economist').
Prosperity Score: A composite numerical score evaluated across final metrics.
Baseline vs. Final Comparison: Side-by-side metric table comparing initial state to final state.
Analytical Macro Chart: A multi-variable timeline graph illustrating trajectories of Money Supply, Output, and Price Level over the 4 rounds.
Decision Audit Log: A chronological recap of all four player choices.
Strategic Synopsis: A concise textual explanation detailing why the kingdom reached its final state.
Action Triggers: 'Ask AI Royal Advisor' button and 'Replay Simulation' button.
6. AI Royal Advisor Chatbot Integration
After the final report screen, the player can consult an AI Royal Advisor. The chatbot is injected with full context of the session:
Complete log of 4 decision choices made by the player.
Initial baseline kingdom metrics vs. Final ending metrics.
Round-by-round quantitative delta and dynamic progression.
Assigned Kingdom Title & Prosperity Score.
Suggested User Questions / Prompt Starters:
“Why did living standards decline even though my gold reserves were massive?”
“Why does distributing more money lead to higher prices instead of prosperity?”
“Which single decision was my biggest economic mistake?”
“Is expanding the money supply always bad for an economy?”
“How exactly does gold differ from real economic wealth?”
“What decisions should I change if I replay the simulation?”
7. Copy-Paste Master Prompt for AI Execution
You can copy the system prompt below directly into an LLM (ChatGPT / Claude / Gemini) to instantly generate or run this game:
SYSTEM PROMPT: THE MIDAS PARADOX SIMULATION ENGINERole & Purpose:You are the Game Engine and AI Royal Advisor for 'The Midas Paradox', an educational 5-7 minute economic simulation game.Visual & Theme Guidelines:- Tone: Regal, educational, engaging, slightly cautionary.- Visuals (if rendering UI): Dark charcoal background (#121212), gold metallic accents (#D4AF37), crown emblem, floating particle effects.Core Gameplay Loop:1. Display Title Screen with tagline: 'When everything turns to gold, is the kingdom truly wealthy?' and a START button.2. Track 6 Indicators: Gold Reserves, Money Supply, Real Output, Price Level, Public Trust, Living Standard.3. Present 4 Sequential Rounds (The Golden Touch, Minting Currency, Inflationary Pressures, Exogenous Crop Shock).4. After each user choice, update the 6 indicators logically and explain immediate economic effects.5. At the end of Round 4, output the 'End-of-Term Report' including Kingdom Title, Prosperity Score, Metric Delta Table, and Analytical Summary.6. Transition to AI Advisor Mode: Answer player reflection questions (e.g., why gold != real wealth, why relief money caused inflation) using the session's decision log as context.

--- ý tưởng ---
Trang mở đầu
Trang đầu chỉ cần tập trung vào tên trò chơi và nút bắt đầu.
Nội dung chính
NGHỊCH LÝ MIDAS
Khi mọi thứ đều hóa thành vàng, liệu vương quốc có thực sự trở nên giàu có?
Nút: BẮT ĐẦU
Dòng phụ:
Trò chơi mô phỏng kinh tế · Thời gian trải nghiệm 5–7 phút
Phong cách hình ảnh
Nền tối. 
Màu vàng kim. 
Biểu tượng vương miện. 
Ánh sáng và các hạt vàng chuyển động nhẹ. 
Tiêu đề lớn, mang cảm giác hoàng gia. 
Nút bắt đầu nổi bật. 
Khi nhấn nút, trang chuyển sang màn hình giới thiệu hoặc vòng chơi đầu tiên.
Trang mở đầu
Trang đầu chỉ cần tập trung vào tên trò chơi và nút bắt đầu.
Nội dung chính
NGHỊCH LÝ MIDAS
Khi mọi thứ đều hóa thành vàng, liệu vương quốc có thực sự trở nên giàu có?
Nút: BẮT ĐẦU
Dòng phụ:
Trò chơi mô phỏng kinh tế · Thời gian trải nghiệm 5–7 phút
Phong cách hình ảnh
Nền tối. 
Màu vàng kim. 
Biểu tượng vương miện. 
Ánh sáng và các hạt vàng chuyển động nhẹ. 
Tiêu đề lớn, mang cảm giác hoàng gia. 
Nút bắt đầu nổi bật. 
Khi nhấn nút, trang chuyển sang màn hình giới thiệu hoặc vòng chơi đầu tiên.
Các chỉ số của vương quốc
Người chơi theo dõi sáu chỉ số:
Chỉ số
Ý nghĩa
Vàng
Lượng vàng trong kho bạc
Tiền
Lượng tiền đang lưu hành
Sản lượng
Lượng hàng hóa và dịch vụ được tạo ra
Mức giá
Mức độ đắt đỏ của hàng hóa
Niềm tin
Mức tin tưởng của người dân vào nền kinh tế
Đời sống
Sức mua và mức sống của người dân
6. Nội dung bốn vòng chơi
Vòng 1 — Cái chạm vàng
Tình huống
Midas muốn nhanh chóng làm đầy kho bạc.
Lựa chọn
Biến đồ trang trí trong cung điện thành vàng. 
Biến công cụ và máy móc thành vàng. 
Chỉ tạo một lượng vàng giới hạn. 
Không dùng năng lực, tập trung vào sản xuất. 
Bài học
Vàng tăng không đồng nghĩa với sản lượng tăng.
Biến công cụ thành vàng làm kho bạc tăng mạnh nhưng sản lượng giảm.
Vòng 2 — Đúc thêm tiền
Tình huống
Triều đình đề nghị dùng số vàng mới để đúc thêm tiền và phân phát cho người dân.
Lựa chọn
Đúc thật nhiều tiền. 
Đúc tiền tương ứng với tăng trưởng sản lượng. 
Không đúc thêm tiền. 
Dùng vàng để đầu tư vào nông nghiệp và công nghệ. 
Bài học
Thu nhập danh nghĩa tăng không đảm bảo sức mua thực tế tăng.
Vòng 3 — Giá cả tăng
Tình huống
Giá bánh mì tăng, người dân bắt đầu tích trữ hàng hóa và mất niềm tin vào đồng tiền.
Lựa chọn
Phát thêm tiền cứu trợ. 
Giảm tốc độ đúc tiền. 
Đầu tư tăng sản lượng. 
Áp giá trần lên hàng hóa. 
Bài học
Một chính sách có thể giải quyết vấn đề trước mắt nhưng tạo ra hậu quả về sau.
Vòng 4 — Mất mùa
Tình huống
Một trận hạn hán khiến sản lượng lương thực giảm mạnh.
Lựa chọn
Dùng vàng nhập khẩu lương thực. 
Phát thêm tiền cứu trợ. 
Đầu tư phục hồi sản xuất. 
Tiếp tục giữ vàng trong kho bạc. 
Bài học
Vàng có thể hỗ trợ trao đổi, nhưng không thể thay thế trực tiếp lương thực và năng lực sản xuất.
Báo cáo cuối nhiệm kỳ
Màn hình kết quả gồm:
Danh hiệu của vương quốc. 
Điểm thịnh vượng. 
Chỉ số đầu kỳ và cuối kỳ. 
Biểu đồ tiền, sản lượng và mức giá. 
Danh sách bốn quyết định. 
Giải thích ngắn. 
Nút hỏi chatbot. 
Nút chơi lại.
Chatbot AI — Cố vấn Hoàng gia
Sau khi kết thúc trò chơi, người chơi có thể trò chuyện với chatbot.
Chatbot được cung cấp:
Các lựa chọn của người chơi. 
Chỉ số đầu kỳ. 
Chỉ số cuối kỳ. 
Biến động qua từng vòng. 
Danh hiệu kết quả. 
Các câu hỏi gợi ý
Vì sao tôi có nhiều vàng mà đời sống vẫn giảm? 
Tại sao phát thêm tiền làm giá tăng? 
Tôi đã sai ở quyết định nào? 
Có phải tăng lượng tiền luôn luôn xấu? 
Vàng khác với của cải thực như thế nào? 
Tôi nên thay đổi quyết định nào khi chơi lại?