import { GameRound } from '../types';

export const INITIAL_METRICS = {
  goldReserves: 100000,
  moneySupply: 500000,
  realOutput: 100000,
  priceLevel: 100,
  publicTrust: 80,
  livingStandard: 85,
};

export const GAME_ROUNDS: GameRound[] = [
  {
    id: 1,
    title: 'Vòng 1: Dòng Thần Kim Trút Xuống',
    subtitle: 'Thặng Dư Giả Kim',
    scenario:
      'Vua Midas trở về từ Núi Tmolus với Bàn tay Midas thần thoại! Hơn 400.000 ounce vàng nguyên chất, lấp lánh tràn ngập Kho báu Hoàng gia chỉ sau một đêm. Vương quốc ngập trong kim loại vàng. Triều đình nên làm gì với kho báu chưa từng có này?',
    historicalNote:
      'Tương đồng lịch sử: Chuyến hành hương đến Mecca năm 1324 của Mansa Musa đã chi quá nhiều vàng đến mức gây ra lạm phát phi mã kéo dài 12 năm khắp Ai Cập và vùng Levant.',
    narrativeIntro:
      'Ngài từng cảm nhận thứ quyền năng này một lần trong đời — khi mọi vật ngài chạm vào lấp lánh hóa vàng. Lần đó, nó lấy đi người ngài yêu nhất. Lần này, thứ ngài có trong tay không phải phép thuật, mà là một lựa chọn.',
    options: [
      {
        id: 'r1_opt1',
        image: '/images/choices/r1-mint-all.webp',
        title: 'Đúc Tất Cả Thành Tiền Xu',
        description:
          'Chuyển hóa và đúc toàn bộ số vàng mới thành đồng florin lưu thông ngay lập tức. Trả hết nợ hoàng gia và phát cho mỗi hộ gia đình một túi tiền vàng nặng trịch.',
        historicalContext:
          'Tương tự Tây Ban Nha thế kỷ 16 mang lượng bạc khổng lồ từ Potosí về nước, làm tràn ngập thị trường lượng tiền nhanh hơn tốc độ sản xuất.',
        impacts: {
          goldReserves: 400000,
          moneySupply: 1500000,
          realOutput: 0,
          priceLevel: 160, // Inflation spikes +160%
          publicTrust: 10,
          livingStandard: -25, // Real purchasing power drops
        },
        advisorQuote:
          'Tâu Bệ hạ! Dân chúng hôm nay reo mừng vì túi tiền nặng trịch, nhưng các thương nhân bán bánh mì đã tăng giá gấp đôi vào giữa trưa. Nhiều đồng xu hơn đuổi theo cùng một lượng lúa mì không tạo ra thêm thực phẩm!',
        economicConcept: 'Thuyết Số lượng Tiền tệ (M × V = P × Y)',
        mythEcho: 'Ngài đã nghe tiếng reo hò này một lần trước đây — đúng vào buổi sáng ngài nhận ra tay mình mang lời nguyền.',
        advisorRole: 'Quan Ngân Khố',
        glossaryTermId: 'Thuyết Số Lượng Tiền Tệ',
      },
      {
        id: 'r1_opt2',
        image: '/images/choices/r1-lock-treasury.webp',
        title: 'Khóa Vàng Trong Kho Báu Hoàng Gia',
        description:
          'Cất giữ số vàng mới làm quỹ dự trữ chiến lược. Giữ nghiêm hạn ngạch đúc tiền hiện tại và tuyên bố sự ổn định tiền tệ được bảo chứng bằng vàng.',
        historicalContext:
          'Tích trữ theo chủ nghĩa thương mại cổ điển. Giữ ổn định giá cả nhưng bỏ lỡ cơ hội đầu tư vào cơ sở hạ tầng.',
        impacts: {
          goldReserves: 400000,
          moneySupply: 50000,
          realOutput: 10000,
          priceLevel: 5,
          publicTrust: 5,
          livingStandard: 5,
        },
        advisorQuote:
          'Giá cả vẫn bình ổn, tâu Bệ hạ. Tuy nhiên, dân chúng băn khoăn tại sao Triều đình lại tích trữ núi vàng trong khi đường xá sạt lở và đồng ruộng thiếu nước tưới.',
        economicConcept: 'Triệt tiêu Tác động Tiền tệ & Vốn Tiềm tàng',
        mythEcho: 'Vàng cất kỹ trong bóng tối không hóa ai thành tượng — nhưng cũng chẳng nuôi sống được ai.',
        advisorRole: 'Tể Tướng Bảo Thủ',
        glossaryTermId: 'Tài Sản Thực tế vs. Danh Nghĩa',
      },
      {
        id: 'r1_opt3',
        image: '/images/choices/r1-build-infrastructure.webp',
        title: 'Đầu Tư Vào Cơ Sở Hạ Tầng Sản Xuất',
        description:
          'Dùng vàng nhập khẩu máy móc nước ngoài, cày sắt chất lượng cao, giống gia súc tốt, đồng thời xây dựng cầu dẫn nước bằng đá và kho chứa ngũ cốc.',
        historicalContext:
          'Chuyển đổi trực tiếp dự trữ tiền tệ thành vốn sản xuất thực tế, mở rộng đường giới hạn năng lực sản xuất của nền kinh tế ra bên ngoài.',
        impacts: {
          goldReserves: 250000,
          moneySupply: 250000,
          realOutput: 70000, // Real output surges +70%!
          priceLevel: 15,
          publicTrust: 20,
          livingStandard: 35,
        },
        advisorQuote:
          'Một quyết định kiệt xuất! Bằng cách biến kim loại thô thành công cụ, kho chứa ngũ cốc và tàu thương mại, sản lượng thực tế đã tăng vọt. Sự giàu có thực sự gia tăng song song với tiền tệ!',
        economicConcept: 'Tích lũy Vốn & Sản xuất Thực tế',
        mythEcho: 'Đây là điều Midas ước gì mình đã hiểu từ sớm: biến vàng thành công cụ, không phải biến công cụ thành vàng.',
        advisorRole: 'Học Giả Hoàng Gia',
        glossaryTermId: 'Tích Lũy Tư Bản',
      },
    ],
  },
  {
    id: 2,
    title: 'Vòng 2: Đúc Tiền & Chi Tiêu Công',
    subtitle: 'Nghịch Lý Cải Cách Tiền Tệ',
    scenario:
      'Các thương hội thúc ép mở rộng thương mại, trong khi các kiến trúc sư hoàng gia trình nộp các kế hoạch tốn kém xây cung điện nguy nga và quốc lộ. Triều đình sẽ tài trợ chi tiêu nhà nước và quản lý việc đúc tiền như thế nào?',
    historicalNote:
      'Tương đồng lịch sử: Các Hoàng đế La Mã như Nero và Diocletian liên tục giảm hàm lượng bạc trong đồng xu để tài trợ chiến tranh, phá hủy niềm tin của dân chúng vào tiền tệ.',
    narrativeIntro:
      'Tiếng dân chúng reo mừng trước cổng hoàng cung vang lên quen thuộc đến rợn người — nếu nhắm mắt lại, đó đúng là thứ âm thanh ngài từng nghe vào cái ngày mọi thứ bắt đầu lấp lánh.',
    options: [
      {
        id: 'r2_opt1',
        image: '/images/choices/r2-cash-handout.webp',
        title: 'Phát Tiền Trợ Cấp Toàn Dân',
        description:
          'Đúc 1.200.000 đồng vàng mới và ban tặng 100 florin cho mỗi thần dân để kích thích chi tiêu tiêu dùng và thương mại tại các chợ địa phương.',
        historicalContext:
          'Gói kích cầu không có bảo chứng trong giai đoạn nghẽn nguồn cung. Làn sóng này làm tăng cầu danh nghĩa trong khi cung thực tế vẫn bị hạn chế.',
        impacts: {
          goldReserves: -50000,
          moneySupply: 1200000,
          realOutput: 5000,
          priceLevel: 140,
          publicTrust: -5,
          livingStandard: -30,
        },
        advisorQuote:
          'Ảo tưởng về sự giàu có! Mỗi gia đình nhận được 100 florin, nhưng khi đến lò bánh mì, một ổ bánh mì đã tăng lên 15 florin thay vì 1 florin. Thu nhập danh nghĩa bùng nổ, nhưng phúc lợi thực tế sụp đổ.',
        economicConcept: 'Thu nhập Danh nghĩa vs Thực tế & Lạm phát do Cầu Kéo',
        mythEcho: 'Niềm vui ban đầu ấy, ngài đã từng thấy nó tan biến nhanh thế nào.',
        advisorRole: 'Quan Ngân Khố',
        glossaryTermId: 'Lạm Phát Do Cầu Kéo',
      },
      {
        id: 'r2_opt2',
        image: '/images/choices/r2-debase-coins.webp',
        title: 'Pha Tạp Tiền Xu (Thêm Kim Loại Cơ Bản)',
        description:
          'Pha 50% đồng vào hợp kim đúc để tăng gấp ba số lượng tiền xu xuất xưởng mà không làm giảm lượng vàng dự trữ trong ngân khố.',
        historicalContext:
          'Hành vi giảm giá trị tiền xu thời phong kiến. Dân chúng sớm nhận ra các đồng xu xỉn màu và yêu cầu giá danh nghĩa cao hơn.',
        impacts: {
          goldReserves: 0,
          moneySupply: 1500000,
          realOutput: -15000,
          priceLevel: 210,
          publicTrust: -45,
          livingStandard: -45,
        },
        advisorQuote:
          'Quy luật Gresham nghiệm chứng! Các thương nhân kiểm tra những đồng xu màu đồng xỉn và từ chối buôn bán. Dân chúng tích trữ đồng xu vàng nguyên chất cũ, trong khi tiền xấu tràn ngập phố phường.',
        economicConcept: 'Quy luật Gresham & Sự Giảm Giá Trị Tiền Xu',
        mythEcho: 'Vàng giả không nguyền rủa ai — nhưng nó cũng phản bội chính lời hứa mà nó mang tên.',
        advisorRole: 'Tể Tướng Bảo Thủ',
        glossaryTermId: 'Quy Luật Gresham',
      },
      {
        id: 'r2_opt3',
        image: '/images/choices/r2-targeted-port.webp',
        title: 'Trợ Cấp Sản Xuất Mục Tiêu & Cảng Ngũ Cốc',
        description:
          'Đúc một lượng tiền vừa phải chỉ để tài trợ cho các kho lương thực nhà nước, cối xay gió và mở rộng cảng biển.',
        historicalContext:
          'Đầu tư phía cung kết hợp sự tăng trưởng tiền tệ vừa phải với tốc độ lưu thông sản xuất được mở rộng.',
        impacts: {
          goldReserves: -80000,
          moneySupply: 350000,
          realOutput: 65000,
          priceLevel: 18,
          publicTrust: 18,
          livingStandard: 28,
        },
        advisorQuote:
          'Thật sáng suốt! Mở rộng cảng biển giúp thương gia nước ngoài cập bến chở gỗ và sắt. Sản lượng gia tăng đã trung hòa sự mở rộng tiền tệ.',
        economicConcept: 'Năng Suất Phía Cung & Lạm Phát Trung Tính',
        mythEcho: 'Cảng biển, kho lương thực, cối xay gió — đây là những thứ dòng sông Pactolus không thể ban cho, và cũng là những thứ duy nhất thật sự đáng để cất giữ.',
        advisorRole: 'Học Giả Hoàng Gia',
        glossaryTermId: 'Tài Sản Thực tế vs. Danh Nghĩa',
      },
    ],
  },
  {
    id: 3,
    title: 'Vòng 3: Áp Lực Lạm Phát',
    subtitle: 'Khủng Hoảng Thương Nhân & Vòng Swoáy Giá Cả',
    scenario:
      'Giá cả tại các khu chợ đô thị đang tăng vọt! Thợ bánh mì, thợ rèn và chủ đất đã tăng giá gấp đôi. Lãnh đạo các thương hội dọa đình công toàn quốc, yêu cầu nhà vua hành động chống lại "những kẻ tích trữ tham lam".',
    historicalNote:
      'Tương đồng lịch sử: Sắc lệnh về Giá Tối đa của Hoàng đế Diocletian (năm 301) quy định án tử hình cho vi phạm giá cả, khiến hàng hóa biến mất vào các chợ đen ẩn nấp.',
    narrativeIntro:
      'Ngoài chợ, người ta không còn tin vào đồng xu mới đúc. Một số bắt đầu kéo nhau ra bờ sông Pactolus — không phải để cầu nguyện như ngài từng làm, mà thì thầm rằng dòng sông có lẽ vẫn còn giữ chút phép màu năm xưa.',
    options: [
      {
        id: 'r3_opt1',
        image: '/images/choices/r3-price-ceiling.webp',
        title: 'Áp Đặt Giá Trần Nghiêm Ngặt',
        description:
          'Ban hành sắc lệnh hoàng gia cấm bán lúa mì hoặc len cao hơn mức giá cơ sở lịch sử. Đe dọa bỏ tù những kẻ hét giá.',
        historicalContext:
          'Kiểm soát giá làm đóng băng tín hiệu giá, khiến nhà cung cấp rút hàng hóa và gây ra tình trạng xếp hàng dài cùng thương mại chui.',
        impacts: {
          goldReserves: 0,
          moneySupply: 0,
          realOutput: -40000,
          priceLevel: -20, // Official price stays low, but real availability drops
          publicTrust: -35,
          livingStandard: -40,
        },
        advisorQuote:
          'Thảm họa, tâu Bệ hạ! Cửa hàng chính thức trống rỗng. Nông dân từ chối mang lúa mì ra chợ với mức giá trần gây thua lỗ. Thị trường chui bùng nổ với giá cao gấp 5 lần bình thường!',
        economicConcept: 'Giá Trần & Tổn Thất Vô Ích Do Thiếu Hụt',
        mythEcho: 'Ra lệnh cho giá cả đứng yên cũng vô ích như ra lệnh cho vàng đừng lấp lánh — nó chỉ ẩn xuống nơi ngài không nhìn thấy.',
        advisorRole: 'Tể Tướng Bảo Thủ',
        glossaryTermId: 'Giá Trần',
      },
      {
        id: 'r3_opt2',
        image: '/images/choices/r3-maritime-trade.webp',
        title: 'Mở Rộng Thương Mại Hàng Hải Với Nước Ngoài',
        description:
          'Sử dụng vàng dự trữ thuê các hạm đội thương mại Địa Trung Hải nhập khẩu lượng lớn lúa mì và dệt may nước ngoài.',
        historicalContext:
          'Sử dụng thặng dư thương mại / dự trữ ngoại hối để mở rộng nguồn cung trong nước và hạ nhiệt mức giá.',
        impacts: {
          goldReserves: -120000,
          moneySupply: -100000,
          realOutput: 85000,
          priceLevel: -35, // Prices fall due to massive supply influx!
          publicTrust: 25,
          livingStandard: 35,
        },
        advisorQuote:
          'Các bến cảng chật kín tàu chở lúa mì! Bằng cách bơm hàng hóa thực từ nước ngoài vào thị trường trong nước, nguồn cung đã vượt cầu và giá cả giảm nhẹ nhàng.',
        economicConcept: 'Hấp Thụ Nhập Khẩu & Giá Cân Bằng Thị Trường',
        mythEcho: 'Không phải phép màu nào cứu được vương quốc lần này — chỉ là những con tàu, và sự kiên nhẫn.',
        advisorRole: 'Quan Ngân Khố',
        glossaryTermId: 'Quy Luật Giá Trị',
      },
      {
        id: 'r3_opt3',
        image: '/images/choices/r3-tax-tighten.webp',
        title: 'Đánh Thuế Vàng Thặng Dư & Thắt Chặt Tiền Tệ',
        description:
          'Đánh thuế 15% vào các kho vàng tư nhân và thu hồi các đồng xu thu được khỏi lưu thông để hạ nhiệt thị trường.',
        historicalContext:
          'Chính sách tiền tệ thắt chặt tương tự việc ngân hàng trung ương tăng lãi suất và thắt chặt định lượng.',
        impacts: {
          goldReserves: 50000,
          moneySupply: -300000,
          realOutput: -5000,
          priceLevel: -25,
          publicTrust: -15,
          livingStandard: 12,
        },
        advisorQuote:
          'Thắt chặt tiền tệ đã hạ nhiệt cơn sốt! Việc rút bớt đồng florin khỏi lưu thông giúp ổn định giá cả, dù các thương gia giàu có cằn nhắn cay đắng về khoản thuế.',
        economicConcept: 'Chính Sách Thắt Chặt & Tính Trung Tính Của Tiền Tệ',
        mythEcho: 'Ngài học được rằng đôi khi gột rửa một lời nguyền cũng cần thời gian y như khi tạo ra nó.',
        advisorRole: 'Học Giả Hoàng Gia',
        glossaryTermId: 'Sức Mua',
      },
    ],
  },
  {
    id: 4,
    title: 'Vòng 4: Cú Sốc Mùa Màng Ngoại Sinh',
    subtitle: 'Cơn Khủng Hoảng Bệnh Dịch & Hạn Hán',
    scenario:
      'Thảm họa! Sâu bệnh nghiêm trọng và hạn hán gay gắt càn quét khắp trung tâm vương quốc. Hơn 50% sản lượng ngũ cốc biến thành tro bụi. Nguồn cung thực phẩm sụt giảm nghiêm trọng, nạn đói đe dọa người dân.',
    historicalNote:
      'Tương đồng lịch sử: Nạn đói lớn 1315-1317 ở Bắc Âu cho thấy không lượng tiền vàng nào nuôi sống được dân chúng đang đói khát khi mất mùa thực tế.',
    narrativeIntro:
      'Lần đầu tiên trong triều đại của mình, Midas đối mặt một cuộc khủng hoảng không đến từ lòng tham hay phép thuật, mà từ chính thiên nhiên. Không phép màu nào, không đồng vàng nào có thể khiến mưa rơi xuống. Đây là phép thử cuối cùng.',
    options: [
      {
        id: 'r4_opt1',
        image: '/images/choices/r4-emergency-gold.webp',
        title: 'Phát Tiền Vàng Cứu Trợ Khẩn Cấp',
        description:
          'Phát 300 florin tiền mặt cứu trợ cho mỗi gia đình để họ có thể chi trả cho giá bánh mì đang tăng vọt.',
        historicalContext:
          'Bơm thanh khoản vào một cú sốc cung âm nghiêm trọng. Dẫn đến siêu lạm phát thảm khốc.',
        impacts: {
          goldReserves: -100000,
          moneySupply: 1000000,
          realOutput: -50000, // Supply shock!
          priceLevel: 320, // Hyperinflation!
          publicTrust: -50,
          livingStandard: -60,
        },
        advisorQuote:
          'Bi kịch Midas đỉnh điểm! Bệ hạ trao cho dân chúng các rương vàng, nhưng không có lúa mì để mua. Thợ bánh mì giờ đòi 400 florin cho một mẩu bánh mì mốc. Vàng trở thành vô giá trị khi thực phẩm không tồn tại!',
        economicConcept: 'Cú Sốc Cung & Vòng Swoáy Siêu Lạm Phát',
        mythEcho: 'Bi kịch Midas tái hiện: rương đầy vàng, và không một hạt lúa mì nào để đổi lấy.',
        advisorRole: 'Quan Ngân Khố',
        glossaryTermId: 'Cú Sốc Nguồn Cung',
      },
      {
        id: 'r4_opt2',
        image: '/images/choices/r4-import-grain.webp',
        title: 'Dùng Vàng Dự Trữ Mua Ngũ Cốc Cứu Trợ Nước Ngoài',
        description:
          'Cử các thuyền galê hoàng gia chở vàng ngân khố đến các đế quốc láng giềng không bị ảnh hưởng bởi dịch bệnh để mua dự trữ ngũ cốc khẩn cấp.',
        historicalContext:
          'Tận dụng dự trữ thương mại thực tế bên ngoài để bù đắp sự phá hủy nguồn cung trong nước.',
        impacts: {
          goldReserves: -200000,
          moneySupply: 0,
          realOutput: 30000, // Partially mitigates the shock
          priceLevel: 30,
          publicTrust: 30,
          livingStandard: 15,
        },
        advisorQuote:
          'Thuyền galê đã trở về chở đầy lúa mạch và lúa mì! Bệ hạ đã biến kim loại hoàng gia thành calo cứu sống con người. Cú sốc đã được giảm nhẹ, hàng ngàn người thoát khỏi nạn đói.',
        economicConcept: 'Giảm Nhẹ Cú Sốc Ngoại Sinh & Sức Mua Thực Tế',
        mythEcho: 'Lần này, vàng không hóa thành lời nguyền — nó hóa thành bát cháo trong tay một đứa trẻ đói.',
        advisorRole: 'Tể Tướng Bảo Thủ',
        glossaryTermId: 'Sức Mua',
      },
      {
        id: 'r4_opt3',
        image: '/images/choices/r4-ration-irrigation.webp',
        title: 'Phân Phối Lương Thực & Xây Công Trình Thủy Lợi',
        description:
          'Lập các bếp ăn từ thiện của nhà nước với dự trữ ngũ cốc chiến lược, đồng thời thuê nông dân đang đói làm việc tại các công trình đào kênh tưới tiêu khẩn cấp.',
        historicalContext:
          'Phân bổ nguồn lực trực tiếp và tăng cường khả năng chống chịu phía cung trong các cú sốc sản xuất.',
        impacts: {
          goldReserves: -50000,
          moneySupply: 50000,
          realOutput: 10000,
          priceLevel: 20,
          publicTrust: 15,
          livingStandard: 0,
        },
        advisorQuote:
          'Kỷ luật nghiêm ngặt giữ vững trật tự. Dù thực phẩm khan hiếm, sự phân phối của nhà nước đã ngăn chặn nạn đói và các kênh thủy lợi mới chuẩn bị cho những mùa thu hoạch tương lai.',
        economicConcept: 'Phân Bổ Nguồn Lực & Khả Năng Chống Chịu Cấu Trúc',
        mythEcho: 'Đây chính là bài học mà năm xưa ngài đã trả giá bằng con gái mình để học được: của cải thật nằm ở đất đai và con người, không phải kim loại lấp lánh trong hầm tối.',
        advisorRole: 'Học Giả Hoàng Gia',
        glossaryTermId: 'Tài Sản Thực tế vs. Danh Nghĩa',
      },
    ],
  },
];

