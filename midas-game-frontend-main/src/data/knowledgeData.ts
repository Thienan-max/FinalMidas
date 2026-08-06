export interface KnowledgeSection {
  id: string;
  title: string;
  content?: string;
  subsections?: KnowledgeSection[];
}

export const knowledgeSummary = `Tiểu luận phân tích bi kịch của Vua Midas dưới lăng kính Kinh tế Chính trị Mác-Lênin. Qua đó, khẳng định tiền và vàng chỉ là "phương tiện trao đổi", còn "sự giàu có thực sự" nằm ở khả năng sản xuất hàng hóa và dịch vụ đáp ứng nhu cầu con người (giá trị sử dụng). Sự sùng bái tiền tệ, tích trữ vàng quá mức làm triệt tiêu lưu thông hàng hóa, biến của cải thành "vốn chết" và gây ra lạm phát hoặc khủng hoảng kinh tế, tương tự như thảm cảnh mà Tây Ban Nha gặp phải ở thế kỷ XVI hay các vấn đề "vàng hóa" nền kinh tế tại VIỆT NAM hiện nay.`;

export const knowledgeData: KnowledgeSection[] = [
  {
    id: "I",
    title: "I. TỔNG QUAN VẤN ĐỀ",
    content: "Vua Midas là một vị vua vô cùng giàu có nhưng lại tham lam. Nhờ có ơn với thần rượu nho, ông được hiện thực hóa ước muốn biến mọi thứ chạm vào thành vàng. Ban đầu Midas rất sung sướng, nhưng nhanh chóng tuyệt vọng khi thức ăn, thức uống và cả cô con gái yêu quý đều hóa thành vàng đặc quánh. Ông cầu xin Dionysus lấy lại phép màu và được chỉ cách tắm ở sông Pactolus để giải hóa.\nĐiều này dẫn đến câu hỏi cốt lõi: \"Trong mọi nền kinh tế, có phải càng nhiều vàng và tiền thì càng tốt không?\""
  },
  {
    id: "II",
    title: "II. PHÂN TÍCH THEO CƠ SỞ LÝ THUYẾT",
    subsections: [
      {
        id: "II.1",
        title: "1. Thuộc tính của hàng hóa",
        subsections: [
          {
            id: "II.1.1",
            title: "1.1. Lý luận Mác Lênin",
            content: "Hàng hóa có hai thuộc tính là giá trị sử dụng và giá trị. Trong đó, giá trị sử dụng là công dụng của sản phẩm nhằm thỏa mãn nhu cầu vật chất hoặc tinh thần của con người, chỉ được thực hiện trong tiêu dùng và do lao động cụ thể tạo ra. Ngược lại, giá trị của hàng hóa là lao động xã hội của người sản xuất kết tinh trong hàng hóa; nó biểu hiện thông qua giá trị trao đổi và phản ánh mối quan hệ kinh tế giữa những người sản xuất."
          },
          {
            id: "II.1.2",
            title: "1.2. Giải thích cho bi kịch của Midas",
            content: "Dưới góc độ thuộc tính hàng hóa, bi kịch của vua Midas bắt nguồn từ việc triệt tiêu hoàn toàn thuộc tính giá trị sử dụng của của cải. Vàng ròng vốn là vật đại diện cho giá trị. Khi biến mọi thứ xung quanh thành vàng, vua Midas đã đẩy thế giới của mình vào tình trạng chỉ có thuộc tính \"giá trị\" mà không còn \"giá trị sử dụng\". Thức ăn, nước uống bằng vàng ròng dù mang giá trị lớn nhưng đã mất đi công dụng tự nhiên để ăn uống nhằm nuôi sống con người. Vì giá trị sử dụng chỉ thực hiện được trong tiêu dùng, việc nắm giữ vô hạn giá trị mà hoàn toàn không thể tiêu dùng trực tiếp đã đẩy nhà vua vào thảm cảnh đói khát và cận kề cái chết."
          }
        ]
      },
      {
        id: "II.2",
        title: "2. Bản chất của Tiền tệ",
        subsections: [
          {
            id: "II.2.1",
            title: "2.1. Lý luận Mác Lênin",
            content: "Tiền tệ xuất hiện là kết quả khách quan của quá trình phát triển lâu dài của sản xuất và các hình thái giá trị (từ giản đơn, mở rộng, chung đến hình thái tiền). Về bản chất, tiền tệ là một loại hàng hóa đặc biệt đóng vai trò là vật ngang giá chung thống nhất cho thế giới hàng hóa, phản ánh lao động xã hội và mối quan hệ giữa những người sản xuất."
          },
          {
            id: "II.2.2",
            title: "2.2. Hiện tượng sùng bái tiền tệ",
            content: "Hiện tượng sùng bái tiền tệ là tâm lý thần thánh hóa tiền bạc, phát sinh do tiền có chức năng vật ngang giá chung nên có khả năng đổi lấy mọi hàng hóa khác trên thị trường. Điều này khiến con người biến tiền bạc từ phương tiện thành mục đích tối thượng."
          },
          {
            id: "II.2.3",
            title: "2.2.3. Giải thích cho bi kịch của Midas",
            content: "Dưới lăng kính lý luận về tiền tệ, bi kịch của Midas là hệ quả của sự sùng bái tiền tệ đến mức cực đoan khi ông xem việc cất trữ vô hạn vàng (vật đại diện cho tiền) là mục đích cuối cùng của sự giàu có. Khi mọi thứ biến thành vàng, điều ước của ông đã vô hiệu hóa hoàn toàn chức năng phương tiện lưu thông của tiền tệ. Tiền (vàng) chỉ có thể làm môi giới khi đối diện với một thế giới hàng hóa thực tế đa dạng. Khi không còn bất kỳ hàng hóa nào khác tồn tại để đối ứng trao đổi, chức năng mua bán của vàng bị triệt tiêu, biến nó thành những khối kim loại vô tri hoàn toàn bất lực trước nhu cầu sinh tồn cơ bản của con người."
          }
        ]
      },
      {
        id: "II.3",
        title: "3. Quy luật lưu thông tiền tệ",
        subsections: [
          {
            id: "II.3.1",
            title: "3.1. Lý luận Mác Lênin",
            content: "Quy luật lưu thông tiền tệ yêu cầu việc lưu thông tiền tệ phải căn cứ trên yêu cầu của lưu thông hàng hóa và dịch vụ. Việc đưa số lượng tiền cần thiết cho lưu thông trong mỗi thời kỳ nhất định phải thống nhất với lưu thông hàng hóa, nếu không có sự ăn khớp ấy thì có thể dẫn tới trì trệ hoặc lạm phát.\nVề nguyên lý, số lượng tiền cần thiết cho lưu thông hàng hóa ở mỗi thời kỳ nhất định được xác định bằng công thức tổng quát sau:\nM = (P * Q) / V\nTrong đó:\n- M là số lượng tiền cần thiết cho lưu thông trong một thời gian nhất định\n- P là mức giá cả\n- Q là khối lượng hàng hóa, dịch vụ đưa ra lưu thông\n- V là số vòng lưu thông của đồng tiền.\n\nVới việc lưu thông hàng hóa phát triển, việc thanh toán không dùng tiền mặt trở nên phổ biến thì số lượng tiền cần thiết cho lưu thông được xác định như sau:\nM = [P.Q - (G1 + G2) + G3] / V\nTrong đó:\n- P.Q là tổng giá cả hàng hóa\n- G1 là tổng giá cả hàng hóa bán chịu\n- G2 là tổng giá cả hàng hóa khấu trừ cho nhau\n- G3 là tổng giá cả hàng hóa đến kỳ thanh toán\n- V là số vòng quay trung bình của tiền tệ."
          },
          {
            id: "II.3.2",
            title: "3.2. Bản chất lạm phát",
            content: "Khi không có sự ăn khớp giữa lưu thông tiền tệ với lưu thông hàng hóa, hay khi tiền giấy được phát hành quá nhiều làm đồng tiền bị mất giá trị, giá cả hàng hóa tăng lên thì hiện tượng lạm phát sẽ xảy ra. Ngoài ra, lạm phát có thể xảy ra do các nguyên nhân khác như: chi phí đẩy, hiệu ứng cầu kéo, cung cầu thay đổi, … Trong nền kinh tế sử dụng tiền giấy không có đầy đủ giá trị nội tại như tiền vàng, giá trị của đồng tiền phụ thuộc vào số lượng tiền được phát hành và nhu cầu lưu thông của nền kinh tế. Bởi vậy, nhà nước không thể in và phát hành tiền giấy một cách tùy tiện mà phải tuân theo nguyên lý quy luật lưu thông tiền tệ."
          },
          {
            id: "II.3.3",
            title: "3.3. Giải thích cho bi kịch của Midas",
            content: "Dưới góc độ của quy luật lưu thông tiền tệ, bi kịch của Midas đã làm toàn bộ hàng hóa (thức ăn, cây cối và các vật dụng thiết yếu) đều mất đi công dụng sử dụng, tất cả quy về một loại hàng hóa duy nhất là vàng. Với việc tiền hay vàng chỉ phát huy giá trị khi tồn tại trong quá trình lưu thông và trao đổi hàng hóa, khi không còn hệ thống hàng hóa đa dạng để trao đổi, không còn hoạt động mua bán thì tiền(vàng) không thể thực hiện chức năng phương tiện lưu thông. Lúc này quy luật lưu thông tiền tệ không còn điều kiện để vận hành vì lưu thông hàng hóa đã bị triệt tiêu.\n\nNói cách khác, dù cho Midas sở hữu một lượng vàng vô hạn nhưng lại không có giá trị sử dụng nào. Điều này cho thấy sự giàu có thực sự không nằm ở việc tích lũy thật nhiều tiền hay vàng, một phương tiện trao đổi, mà ở khả năng đáp ứng nhu cầu của thị trường qua sự sản xuất, lưu thông và trao đổi hàng hóa. Tiền (vàng) chỉ là phương tiện phục vụ quá trình đó, không thể thay thế giá trị sử dụng của hàng hóa hay các nhu cầu thiết yếu của cuộc sống."
          }
        ]
      }
    ]
  },
  {
    id: "III",
    title: "III. PHÂN TÍCH THEO CƠ SỞ THỰC TIỄN",
    subsections: [
      {
        id: "III.1",
        title: "1. Cơn sốt giá cả Tây Ban Nha thế kỷ XVI",
        content: "Minh họa quy luật lưu thông tiền tệ và sự khác biệt bản chất giữa của cải thực tế với phương tiện lưu thông.",
        subsections: [
          {
            id: "III.1.1",
            title: "1.1. Bối cảnh:",
            content: "Thế kỷ XVI, Đế quốc Tây Ban Nha vơ vét hàng ngàn tấn vàng, bạc từ thuộc địa châu Mỹ mang về chính quốc, trở thành quốc gia sở hữu lượng kim loại quý lớn nhất thế giới."
          },
          {
            id: "III.1.2",
            title: "1.2. Phân tích:",
            content: "- Quy luật lưu thông tiền tệ bị phá vỡ: Lượng tiền cần thiết cho lưu thông được tính bằng công thức. Lượng vàng bạc khổng lồ đổ vào Tây Ban Nha làm tăng vọt lượng tiền lưu thông.\n- Mâu thuẫn với năng lực sản xuất: Tây Ban Nha không dùng vàng bạc để phát triển sản xuất nội địa. Do đó, khối lượng hàng hóa, dịch vụ thực tế không tăng lên.\n- Nhầm lẫn giữa của cải và giá trị: Cần phân biệt rõ giá trị và của cải thực tế. Sở hữu nhiều tiền vàng chỉ là sở hữu phương tiện thanh toán nếu thiếu nền sản xuất làm điểm tựa. Do khan hiếm, thừa thãi, giá trị đồng tiền giảm mạnh, đẩy giá cả tăng phi mã."
          },
          {
            id: "III.1.3",
            title: "1.3. Kết quả:",
            content: "Lạm phát nghiêm trọng, giá hàng hóa tăng gấp 4-5 lần. Sản xuất nội địa nghèo nàn khiến Tây Ban Nha phải dùng tiền nhập khẩu hàng hóa, dẫn đến việc đánh mất vị thế cường quốc vào tay Anh và Hà Lan – những quốc gia tập trung sản xuất thực chất."
          }
        ]
      },
      {
        id: "III.2",
        title: "2. Cách mạng công nghiệp lần thứ nhất tại Anh (Thế kỷ XVIII – XIX)",
        content: "Minh họa quy luật phát triển nhảy vọt của lực lượng sản xuất và sự biến đổi của quan hệ sản xuất.",
        subsections: [
          {
            id: "III.2.1",
            title: "2.1. Bối cảnh:",
            content: "Khởi phát tại Anh từ giữa thế kỷ XVIII đến giữa thế kỷ XIX, xuất phát từ sự tích lũy tư bản, đòi hỏi giải phóng sức lao động thủ công nhằm tạo ra năng suất vượt trội."
          },
          {
            id: "III.2.2",
            title: "2.2. Phân tích:",
            content: "- Bước nhảy vọt về lực lượng sản xuất: Chuyển từ lao động thủ công sang sử dụng máy móc, cơ giới hóa bằng năng lượng hơi nước. Các phát minh đột phá (máy dệt, máy hơi nước...) làm biến đổi hoàn toàn tư liệu lao động, thúc đẩy ngành dệt, luyện kim và giao thông vận tải bứt phá.\n- Xã hội hóa sản xuất: Chuyển biến tuần tự từ hiệp tác giản đơn, qua công trường thủ công lên đại công nghiệp. Quá trình này liên kết sản xuất phân tán thành hệ thống thống nhất, thúc đẩy năng suất tăng chưa từng có.\n- Sự biến đổi quan hệ sản xuất: Ứng dụng máy móc gia tăng thất nghiệp, đẩy cường độ lao động lên cao để bù đắp chi phí và tăng bóc lột giá trị thặng dư tuyệt đối."
          },
          {
            id: "III.2.3",
            title: "2.3. Kết quả:",
            content: "Anh vươn lên thành cường quốc kinh tế lớn nhất, thiết lập cơ sở vật chất cho sự thắng lợi của chủ nghĩa tư bản. Xã hội phân hóa thành hai giai cấp đối kháng: tư sản và vô sản, làm bùng nổ các phong trào đấu tranh của công nhân."
          }
        ]
      },
      {
        id: "III.3",
        title: "3. Khủng hoảng kinh tế 1873 và sự hình thành các tổ chức độc quyền",
        content: "Minh họa quy luật tích tụ, tập trung sản xuất dẫn đến độc quyền và sự phủ định tự do cạnh tranh.",
        subsections: [
          {
            id: "III.3.1",
            title: "3.1. Bối cảnh:",
            content: "Cuối thế kỷ XIX, tiến bộ kỹ thuật đòi hỏi quy mô vốn khổng lồ. Khủng hoảng kinh tế 1873 nổ ra, làm phá sản hàng loạt doanh nghiệp."
          },
          {
            id: "III.3.2",
            title: "3.2. Phân tích:",
            content: "- Tích tụ và tập trung sản xuất: Doanh nghiệp lớn tồn tại buộc phải liên kết, sáp nhập để đủ tiềm lực ứng dụng công nghệ mới.\n- Vai trò của tín dụng: Hệ thống tín dụng và công ty cổ phần giúp huy động vốn, mở rộng quy mô, tạo nền móng cho tổ chức độc quyền.\n- Phủ định tự do cạnh tranh: Cạnh tranh giữa các doanh nghiệp khổng lồ quá nguy hiểm, dẫn đến thỏa hiệp phân chia thị trường. Các hình thức độc quyền ra đời: Cartel, Syndicate, Trust, và Consortium."
          },
          {
            id: "III.3.3",
            title: "3.3. Kết quả:",
            content: "Chủ nghĩa tư bản chuyển sang giai đoạn độc quyền. Các tổ chức độc quyền thiết lập giá cả độc quyền để thu lợi nhuận cao, chi phối kinh tế - chính trị."
          }
        ]
      },
      {
        id: "III.4",
        title: "4. Mô hình công nghiệp hóa kiểu Liên Xô cũ (Thập niên 1930)",
        content: "Minh họa phương thức xây dựng cơ sở vật chất - kỹ thuật bằng cơ chế kế hoạch hóa tập trung.",
        subsections: [
          {
            id: "III.4.1",
            title: "4.1. Bối cảnh:",
            content: "Áp dụng tại Liên Xô từ những năm 1930, sau đó lan rộng ra Đông Âu và một số nước XHCN (gồm miền Bắc VIỆT NAM thập niên 1960)."
          },
          {
            id: "III.4.2",
            title: "4.2. Phân tích:",
            content: "- Ưu tiên công nghiệp nặng: Nhằm nhanh chóng tạo cơ sở vật chất trong điều kiện bị bao vây, mô hình ưu tiên công nghiệp nặng, trọng tâm là cơ khí chế tạo máy.\n- Kế hoạch hóa tập trung: Nhà nước độc quyền huy động và phân bổ nguồn lực vào các dự án trọng điểm. Phân phối, lưu thông tuân theo chỉ tiêu pháp lệnh, loại bỏ yếu tố thị trường tự phát."
          },
          {
            id: "III.4.3",
            title: "4.3. Kết quả:",
            content: "- Thành tựu: Liên Xô và Đông Âu nhanh chóng xây dựng được cơ sở vật chất khổng lồ, đưa Liên Xô thành cường quốc công nghiệp thứ hai thế giới.\n- Hạn chế: Khi bước vào kỷ nguyên tự động hóa, cơ sở vật chất cơ khí hóa trở nên lạc hậu. Cơ chế bao cấp kéo dài triệt tiêu động lực sáng tạo, gây trì trệ kinh tế, góp phần dẫn đến sự sụp đổ của hệ thống XHCN tại đây."
          }
        ]
      },
      {
        id: "III.5",
        title: "5. Chiến lược công nghiệp hóa rút ngắn của Nhật Bản và các nước công nghiệp mới",
        content: "Minh họa việc kết hợp nguồn lực nội sinh với chuyển giao công nghệ quốc tế để bứt phá.",
        subsections: [
          {
            id: "III.5.1",
            title: "5.1. Bối cảnh:",
            content: "Sau Thế chiến II, Nhật Bản và các nước công nghiệp mới (Hàn Quốc, Singapore...) tiến hành công nghiệp hóa muộn, đối mặt nguy cơ tụt hậu."
          },
          {
            id: "III.5.2",
            title: "5.2. Phân tích:",
            content: "- Chiến lược hướng ngoại: Không lặp lại lộ trình tuần tự, các nước này kết hợp đẩy mạnh xuất khẩu với sản xuất thay thế hàng nhập khẩu.\n- Khoa học - công nghệ nhiều tầng: Kết hợp công nghệ truyền thống và hiện đại; vừa nghiên cứu trong nước, vừa tiếp nhận chuyển giao công nghệ phương Tây để đi tắt đón đầu.\n- Tối ưu hóa nguồn lực: Chính phủ thu hút vốn và công nghệ bên ngoài (FDI, ODA), đồng thời đào tạo nhân lực chất lượng cao trong nước để làm chủ công nghệ."
          },
          {
            id: "III.5.3",
            title: "5.3. Kết quả:",
            content: "Chỉ trong 20-30 năm, Nhật Bản và các nước công nghiệp mới công nghiệp hóa thành công, xóa bỏ khoảng cách phát triển và gia nhập nhóm các quốc gia công nghiệp hàng đầu thế giới."
          }
        ]
      },
      {
        id: "III.6",
        title: "6. Khủng hoảng tài chính toàn cầu 2008 và sự can thiệp của các nước tư bản",
        content: "Minh họa bản chất độc quyền nhà nước và sự cộng sinh với lợi ích tư bản độc quyền.",
        subsections: [
          {
            id: "III.6.1",
            title: "6.1. Bối cảnh:",
            content: "Khủng hoảng năm 2008 bùng phát từ thị trường tín dụng thứ cấp Mỹ, lan rộng toàn cầu. Hàng loạt tập đoàn tài chính đối mặt nguy cơ phá sản."
          },
          {
            id: "III.6.2",
            title: "6.2. Phân tích:",
            content: "- Bản chất độc quyền nhà nước: Hình thành từ sự cộng sinh giữa độc quyền tư nhân và sức mạnh nhà nước. Nhà nước tư sản can thiệp kinh tế như một \"nhà tư bản tập thể\" để bảo vệ lợi ích các tập đoàn.\n- Dùng ngân sách gánh rủi ro tư nhân: Chính phủ dùng tiền thuế của nhân dân để bảo lãnh, gánh rủi ro và bơm vốn cứu nguy các tập đoàn độc quyền nhằm ngăn hệ thống tài chính sụp đổ."
          },
          {
            id: "III.6.3",
            title: "6.3. Kết quả:",
            content: "Các gói cứu trợ lịch sử được tung ra. Mỹ bơm hàng chục tỷ USD và bảo lãnh hàng trăm tỷ USD cho Citigroup, AIG để đổi lấy cổ phần; Anh tung gói cứu trợ 145 tỷ USD. Giải pháp này tạm ổn định vĩ mô nhưng phơi bày bản chất nhà nước tư sản: dùng nguồn lực xã hội bảo vệ lợi nhuận cho thiểu số, khẳng định giới hạn lịch sử của chủ nghĩa tư bản."
          }
        ]
      },
      {
        id: "III.7",
        title: "7. Kết luận:",
        content: "Các quy luật kinh tế khách quan luôn vận động không ngừng thông qua hoạt động thực tiễn. Nhận thức đúng và vận dụng sáng tạo các quy luật này là điều kiện tiên quyết để xây dựng thể chế quản lý hiệu quả và thúc đẩy sự tiến bộ xã hội bền vững."
      }
    ]
  },
  {
    id: "IV",
    title: "IV. LIÊN HỆ THỰC TIỄN TẠI VIỆT NAM",
    subsections: [
      {
        id: "IV.1",
        title: "1. Thực trạng",
        subsections: [
          {
            id: "IV.1.1",
            title: "1.1. Tâm lý chung",
            subsections: [
              {
                id: "IV.1.1.1",
                title: "1.1.1. Ảnh hưởng bởi lịch sử",
                content: "Trải qua nhiều cuộc chiến tranh và khủng hoảng kinh tế toàn cầu trong lịch sử, vàng luôn được khẳng định là loại tài sản cất trữ giá trị an toàn nhất. Khi xảy ra căng thẳng quân sự giữa các quốc gia lớn (như Mỹ - Iran), tâm lý lo sợ tiền giấy mất giá và lạm phát gia tăng khiến vàng trở thành ưu tiên hàng đầu.\nTâm lý phòng ngừa rủi ro quy mô lớn: Khác với các tài sản đầu tư sinh lời như cổ phiếu hay bất động sản, vàng mang lại cảm giác an toàn tuyệt đối cho người nắm giữ trong các thời kỳ bất ổn địa chính trị."
              },
              {
                id: "IV.1.1.2",
                title: "1.1.2. Thói quen tích trữ thụ động",
                content: "Tâm lý đám đông và hội chứng FOMO (Sợ bỏ lỡ cơ hội): Khi tin tức xung đột bùng nổ làm giá vàng thế giới tăng mạnh, người dân có xu hướng mua đuổi theo tâm lý đám đông vì lo ngại giá vàng sẽ còn tiếp tục lập đỉnh mới.\nGăm giữ tài sản thụ động: Nguồn tiền nhàn rỗi thay vì được gửi vào hệ thống ngân hàng hoặc đưa vào hoạt động sản xuất - kinh doanh lại bị rút ra để mua vàng vật chất găm giữ trong két sắt, làm \"đóng băng\" một lượng vốn lớn của xã hội."
              }
            ]
          },
          {
            id: "IV.1.2",
            title: "1.2. Biểu hiện thực tế trên thị trường",
            content: "- Giá vàng tăng vọt và phá kỷ lục liên tục: Giá vàng thế giới lẫn trong nước lập đỉnh mới chỉ trong thời gian rất ngắn theo các diễn biến leo thang chiến sự.\n- Chênh lệch giá vàng trong nước và thế giới bị nới rộng: Do tâm lý thu gom đầu cơ trong nước tăng cao kết hợp với sự khan hiếm nguồn cung vàng miếng, giá vàng trong nước thường bị đẩy lên cao hơn đáng kể so với giá vàng thế giới quy đổi.\n- Hiện tượng xếp hàng mua vàng và xáo trộn thị trường tài chính: Xuất hiện tình trạng người dân xếp hàng dài tại các trung tâm kinh doanh vàng để mua tích trữ, tạo ra sự bất ổn ngắn hạn cho thị trường tiền tệ và tỷ giá."
          },
          {
            id: "IV.1.3",
            title: "1.3. Hậu quả",
            content: "- Nguy cơ \"Vàng hóa\" nền kinh tế: Việc dòng tiền chảy mạnh vào vàng làm suy yếu khả năng huy động vốn của hệ thống ngân hàng, gây áp lực lên tỷ giá hối đoái và sự ổn định của đồng nội tệ.\n- Lãng phí nguồn lực quốc gia: Hàng tỷ USD vốn nhàn rỗi bị chôn chặt vào vàng thay vì được chuyển hóa thành máy móc, nhà xưởng, hạ tầng để phát triển kinh tế thực."
          }
        ]
      },
      {
        id: "IV.2",
        title: "2. Nỗ lực của Nhà nước",
        subsections: [
          {
            id: "IV.2.1",
            title: "2.1. Ban hành",
            subsections: [
              {
                id: "IV.2.1.1",
                title: "2.1.1. Nghị định / Luật",
                content: "- Nghị định 24/2012/NĐ-CP (và các định hướng sửa đổi, bổ sung): Quy định về quản lý hoạt động kinh doanh vàng, khẳng định vai trò quản lý độc quyền sản xuất vàng miếng của Nhà nước nhằm ngăn chặn tình trạng \"vàng hóa\" nền kinh tế.\n- Các quy định về quản lý ngoại hối và biên giới: Kiểm soát chặt chẽ việc mang theo ngoại tệ, vàng qua biên giới để chống hành vi buôn lậu vàng trái phép."
              },
              {
                id: "IV.2.1.2",
                title: "2.1.2. Nghị quyết",
                content: "Các Nghị quyết thường kỳ của Chính phủ về ổn định kinh tế vĩ mô: Chỉ đạo Ngân hàng Nhà nước theo dõi sát diễn biến giá vàng thế giới và trong nước để kịp thời có giải pháp bình ổn, không để biến động giá vàng ảnh hưởng đến tỷ giá và lạm phát."
              }
            ]
          },
          {
            id: "IV.2.2",
            title: "2.2. Điều hành",
            subsections: [
              {
                id: "IV.2.2.1",
                title: "2.2.1. Kiểm soát Cung tiền và Tín dụng",
                content: "- Tăng cung vàng ra thị trường: Ngân hàng Nhà nước can thiệp thị trường bằng cách tổ chức các phiên đấu thầu vàng miếng hoặc bán vàng trực tiếp qua các ngân hàng thương mại nhà nước nhằm hạ nhiệt chênh lệch giá.\n- Thanh tra, kiểm tra thị trường vàng: Siết chặt hoạt động kinh doanh của các doanh nghiệp vàng, bắt buộc hóa đơn điện tử và kiểm soát các hành vi thao túng, găm hàng đẩy giá."
              },
              {
                id: "IV.2.2.2",
                title: "2.2.2. Định hướng dòng tiền vào \"Kinh tế thực\"",
                content: "- Duy trì chính sách lãi suất hợp lý: Điều chỉnh lãi suất tiền gửi ngân hàng ở mức đủ hấp dẫn để giữ dòng tiền nhàn rỗi ở lại hệ thống tín dụng thay vì rút ra mua vàng.\n- Phát triển các kênh đầu tư thay thế: Phát triển thị trường chứng khoán, trái phiếu doanh nghiệp lành mạnh và khuyến khích các hình thức đầu tư sản xuất để thu hút nguồn vốn xã hội."
              }
            ]
          }
        ]
      },
      {
        id: "IV.3",
        title: "3. Bài học kinh nghiệm",
        content: "- Chuyển hóa nguồn lực từ vàng sang vốn sản xuất: Cần có chính sách căn cơ để thay đổi thói quen tích trữ vàng của người dân, biến \"vàng ẩn trong dân\" thành nguồn vốn tài chính phục vụ trực tiếp cho đầu tư phát triển kinh tế.\n- Điều hành linh hoạt theo cơ chế thị trường: Tăng cường tính công khai, minh bạch của thị trường vàng, bỏ dần cơ chế độc quyền không còn phù hợp để giá vàng trong nước liên thông bình thường với giá thế giới, giảm thiểu động cơ đầu cơ trục lợi."
      },
      {
        id: "IV.4",
        title: "4. Mối liên hệ với câu chuyện vua Midas",
        content: "- Hiện tượng \"Vốn chết\" (Lời nguyền Midas): Khi căng thẳng địa chính trị Mỹ - Iran leo thang, tâm lý lo sợ thúc đẩy việc quy đổi tài sản sang vàng vật chất. Vàng cất trong két sắt không tự tạo ra hàng hóa, công nghệ hay việc làm—tương tự như việc bàn tay Midas biến đồ ăn, nước uống và sự sống thành thứ kim loại vô hồn.\n- Nghịch lý sự giàu có: Sự tích trữ vàng quá mức do hoảng loạn địa chính trị làm suy yếu nền kinh tế thực. Xã hội có thể sở hữu khối lượng vàng lớn trong dân nhưng lực lượng sản xuất lại ngưng trệ, gây áp lực lên tỷ giá và ổn định vĩ mô.\n- Vai trò \"giải hóa lời nguyền\" của Nhà nước: Các chính sách chống \"vàng hóa\", can thiệp bình ổn thị trường và điều hành lãi suất hợp lý chính là hành động \"rửa sạch bàn tay Midas\"—nhằm đưa dòng tiền nhàn rỗi thoát khỏi trạng thái trú ẩn thụ động để quay trở lại phục vụ nền kinh tế thực."
      }
    ]
  }
];
