export interface GlossaryTerm {
  term: string;
  category: 'Tiền tệ' | 'Lạm phát' | 'Tài sản' | 'Chính sách' | 'Mác - Lênin';
  definition: string;
  formula?: string;
  historicalExample: string;
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: 'Hàng hóa & 2 Thuộc tính',
    category: 'Mác - Lênin',
    definition:
      'Sản phẩm của lao động thỏa mãn nhu cầu con người qua trao đổi. Có 2 thuộc tính: Giá trị sử dụng (công dụng hữu ích) và Giá trị (lao động xã hội kết tinh trong hàng hóa).',
    historicalExample:
      'Một ổ bánh mì có giá trị sử dụng là làm no bụng, và có giá trị được đo bằng thời gian lao động xã hội cần thiết để làm ra nó.',
  },
  {
    term: 'Tính Hai Mặt của Lao Động',
    category: 'Mác - Lênin',
    definition:
      'Phát hiện lịch sử của C. Mác: Lao động cụ thể (thợ may, thợ đúc) tạo ra giá trị sử dụng; Lao động trừu tượng (hao phí sức lao động nói chung) tạo ra giá trị của hàng hóa.',
    historicalExample:
      'Lao động của thợ đúc tiền xu vừa là lao động cụ thể đúc ra đồng florin, vừa là lao động trừu tượng kết tinh giá trị vào đồng tiền.',
  },
  {
    term: 'Hàng hóa Sức Lao Động',
    category: 'Mác - Lênin',
    definition:
      'Toàn bộ năng lực thể lực và trí lực được dùng trong sản xuất. Khi tiêu dùng, nó có đặc tính kỳ diệu là tạo ra lượng giá trị mới lớn hơn giá trị của chính nó.',
    historicalExample:
      'Nhà tư bản trả tiền lương đại diện cho giá trị tái tạo sức lao động của công nhân, nhưng công nhân tạo ra lượng giá trị mới gấp nhiều lần.',
  },
  {
    term: 'Giá Trị Thặng Dư (m)',
    category: 'Mác - Lênin',
    definition:
      'Bộ phận giá trị mới dôi ra ngoài giá trị sức lao động do công nhân tạo ra trong sản xuất nhưng bị nhà tư bản chiếm đoạt không bồi hoàn.',
    formula: 'G = c + v + m | m\' = (m / v) × 100%',
    historicalExample:
      'Công nhân làm việc 8 tiếng: 4 tiếng đầu bù đắp tiền lương (v), 4 tiếng sau tạo ra giá trị thặng dư (m) cho chủ xưởng.',
  },
  {
    term: 'Tư bản Bất biến (c) & Khả biến (v)',
    category: 'Mác - Lênin',
    definition:
      'c là bộ phận tư bản dùng mua tư liệu sản xuất (máy móc, nguyên liệu) giá trị không đổi; v là bộ phận mua sức lao động, tăng lên trong sản xuất.',
    formula: 'Cấu tạo hữu cơ = c / v',
    historicalExample:
      'Xưởng dệt đầu tư thêm máy dệt hiện đại (tăng c/v) giúp nâng cao năng suất và tạo ra giá trị thặng dư tương đối lớn hơn.',
  },
  {
    term: 'Tích Lũy Tư Bản',
    category: 'Mác - Lênin',
    definition:
      'Chuyển hóa một phần giá trị thặng dư thành tư bản phụ thêm để tái sản xuất mở rộng quy mô sản xuất và hiện đại hóa công nghệ.',
    historicalExample:
      'Chủ xưởng dùng 50% lợi nhuận thặng dư mua thêm 5 máy đúc tiền mới, mở rộng quy mô xưởng sang vương quốc lân cận.',
  },
  {
    term: 'Quy Luật Giá Trị',
    category: 'Mác - Lênin',
    definition:
      'Quy luật kinh tế cơ bản của sản xuất hàng hóa: Sản xuất và lưu thông hàng hóa phải dựa trên hao phí lao động xã hội cần thiết. Giá cả xoay quanh giá trị do cung cầu.',
    historicalExample:
      'Khi bánh mì khan hiếm, giá cả tăng vượt giá trị; khi bánh mì thừa mứa, giá cả giảm xuống dưới giá trị.',
  },
  {
    term: 'Chủ Nghĩa Tư Bản Độc Quyền',
    category: 'Mác - Lênin',
    definition:
      'Giai đoạn phát triển cao của chủ nghĩa tư bản do V.I. Lênin phân tích với 5 đặc điểm: Tổ chức độc quyền, Tư bản tài chính, Xuất khẩu tư bản, Liên minh độc quyền, Phân chia địa lý.',
    historicalExample:
      'Các liên minh công nghiệp thép và ngân hàng quốc tế thâu tóm toàn bộ thị trường xuất khẩu kim loại quý.',
  },
  {
    term: 'Kinh Tế Thị Trường Định Hướng XHCN',
    category: 'Mác - Lênin',
    definition:
      'Mô hình kinh tế tổng quát thời kỳ quá độ ở Việt Nam: Vận hành theo quy luật thị trường, có sự quản lý của Nhà nước XHCN nhằm dân giàu, nước mạnh, dân chủ, công bằng, văn minh.',
    historicalExample:
      'Kinh tế Nhà nước giữ vai trò chủ đạo, kết hợp đa dạng các thành phần kinh tế tư nhân và hợp tác xã.',
  },
  {
    term: 'Thuyết Số Lượng Tiền Tệ',
    category: 'Tiền tệ',
    definition:
      'Khẳng định rằng tổng lượng tiền trong lưu thông nhân với tốc độ lưu thông tiền (vận tốc) quyết định trực tiếp mức giá tổng thể nhân với sản lượng kinh tế thực tế.',
    formula: 'M × V = P × Y',
    historicalExample:
      'Nếu Cung tiền (M) tăng gấp 3 lần trong khi Vận tốc (V) và Sản lượng thực (Y) giữ nguyên, thì Mức giá (P) bắt buộc phải tăng gấp 3 lần!',
  },
  {
    term: 'Tài Sản Thực tế vs. Danh Nghĩa',
    category: 'Tài sản',
    definition:
      'Tài sản danh nghĩa được đo lường thuần túy bằng đơn vị tiền tệ (đồng xu vàng, florin, dollar). Tài sản thực tế bao gồm hàng hóa hữu hình, dịch vụ, thực phẩm, nhà ở và cơ sở hạ tầng mà tiền có thể mua được.',
    historicalExample:
      'Sở hữu 1.000 đồng xu vàng là vô nghĩa nếu một ổ bánh mì duy nhất có giá 1.000 đồng xu vàng.',
  },
  {
    term: 'Sức Mua',
    category: 'Lạm phát',
    definition:
      'Năng lực tài chính của một đơn vị tiền tệ để mua hàng hóa và dịch vụ. Khi mức giá tăng (lạm phát), sức mua sẽ giảm xuống.',
    formula: 'Sức Mua = 1 / Mức Giá',
    historicalExample:
      'Trong thời kỳ siêu lạm phát, một đồng xu từng mua được một con ngựa vào tháng 1 có thể chỉ mua được một cây nến vào tháng 12.',
  },
  {
    term: 'Sự Giảm Giá Trị Tiền Xu',
    category: 'Tiền tệ',
    definition:
      'Hành vi cắt giảm hàm lượng kim loại quý (vàng/bạc) trong đồng tiền xu trong khi vẫn giữ nguyên mệnh giá danh nghĩa, thường nhằm tài trợ thâm hụt ngân sách nhà nước.',
    historicalExample:
      'Các hoàng đế La Mã đã giảm hàm lượng bạc của đồng Denarius từ 90% xuống dưới 5% trong vòng hai thế kỷ.',
  },
  {
    term: 'Quy Luật Gresham',
    category: 'Tiền tệ',
    definition:
      '“Tiền xấu đánh đuổi tiền tốt.” Khi tiền bị giảm giá trị lưu hành song song với tiền có giá trị cao nguyên chất, người dân sẽ tích trữ tiền tốt và chi tiêu tiền xấu.',
    historicalExample:
      'Dân chúng thời Tudor ở Anh tích trữ tiền xu bạc đủ trọng lượng và chi tiêu các đồng xu hợp kim đồng bị cắt gọt.',
  },
  {
    term: 'Giá Trần',
    category: 'Chính sách',
    definition:
      'Mức giá tối đa do pháp luật quy định mà thương nhân được phép thu cho một loại hàng hóa. Dù nhằm giữ hàng hóa trong tầm giá bình dân, nó thường làm mất động lực nhà cung cấp và gây thiếu hụt trầm trọng.',
    historicalExample:
      'Sắc lệnh về Giá Tối đa của Hoàng đế Diocletian khiến các thương nhân cất giấu ngũ cốc, dẫn đến các chợ đô thị trống rỗng.',
  },
  {
    term: 'Cú Sốc Nguồn Cung',
    category: 'Lạm phát',
    definition:
      'Một sự kiện bất ngờ làm thay đổi đột ngột nguồn cung của một sản phẩm hoặc hàng hóa, gây ra biến động giá cả thảm khốc.',
    historicalExample:
      'Hạn hán, dịch bệnh mùa màng, chiến tranh hoặc thiên tai phá hủy sản lượng nông nghiệp.',
  },
  {
    term: 'Lạm Phát Do Cầu Kéo',
    category: 'Lạm phát',
    definition:
      'Xảy ra khi tổng cầu đối với hàng hóa vượt xa tổng cung, thường do sự tăng nhanh của cung tiền hoặc các khoản phát trợ cấp không có bảo chứng.',
    historicalExample:
      'Mansa Musa phát tặng vàng trên hành trình hành hương, khiến giá cả khắp Cairo tăng vọt.',
  },
];

