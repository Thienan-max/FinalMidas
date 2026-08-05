import { EconomicMetrics, MetricDelta, ChoiceOption, KingdomTitleResult } from '../types';

export function calculateNewMetrics(
  current: EconomicMetrics,
  impacts: Partial<EconomicMetrics>
): { newMetrics: EconomicMetrics; deltas: MetricDelta } {
  // Compute new values
  const newGold = Math.max(10000, current.goldReserves + (impacts.goldReserves || 0));
  const newMoney = Math.max(50000, current.moneySupply + (impacts.moneySupply || 0));
  const newOutput = Math.max(10000, current.realOutput + (impacts.realOutput || 0));

  // Inflation equation adjustment: Price Level tracks Money Supply vs Real Output ratio
  let priceImpact = impacts.priceLevel || 0;
  // Dynamic formula shift: if Money Supply expanded far faster than Real Output
  const moneyGrowthRatio = newMoney / current.moneySupply;
  const outputGrowthRatio = newOutput / current.realOutput;

  let calculatedPriceLevel = current.priceLevel;
  if (priceImpact !== 0) {
    calculatedPriceLevel = Math.max(10, current.priceLevel + priceImpact);
  } else {
    // Implicit monetary pressure
    calculatedPriceLevel = Math.max(
      10,
      Math.round(current.priceLevel * (moneyGrowthRatio / Math.max(0.2, outputGrowthRatio)))
    );
  }

  // Living Standard = Purchasing power = Real Output / Price Level relative to baseline
  let calculatedLivingStandard = Math.round(
    (newOutput / 100000) * (100 / calculatedPriceLevel) * 85
  );
  if (impacts.livingStandard) {
    calculatedLivingStandard = Math.max(5, calculatedLivingStandard + impacts.livingStandard);
  }
  calculatedLivingStandard = Math.min(100, Math.max(5, calculatedLivingStandard));

  let calculatedPublicTrust = Math.min(
    100,
    Math.max(5, current.publicTrust + (impacts.publicTrust || 0))
  );

  const newMetrics: EconomicMetrics = {
    goldReserves: Math.round(newGold),
    moneySupply: Math.round(newMoney),
    realOutput: Math.round(newOutput),
    priceLevel: Math.round(calculatedPriceLevel),
    publicTrust: Math.round(calculatedPublicTrust),
    livingStandard: Math.round(calculatedLivingStandard),
  };

  const deltas: MetricDelta = {
    goldReserves: newMetrics.goldReserves - current.goldReserves,
    moneySupply: newMetrics.moneySupply - current.moneySupply,
    realOutput: newMetrics.realOutput - current.realOutput,
    priceLevel: newMetrics.priceLevel - current.priceLevel,
    publicTrust: newMetrics.publicTrust - current.publicTrust,
    livingStandard: newMetrics.livingStandard - current.livingStandard,
  };

  return { newMetrics, deltas };
}

export function calculateProsperityScore(metrics: EconomicMetrics): number {
  // Living Standard (40%), Trust (25%), Output growth (20%), Inflation stability (15%)
  const lsScore = (metrics.livingStandard / 100) * 40;
  const trustScore = (metrics.publicTrust / 100) * 25;
  const outputScore = Math.min(20, (metrics.realOutput / 200000) * 20);

  // Inflation penalty: 100 is baseline. Anything > 250 penalizes heavily
  let inflationScore = 15;
  if (metrics.priceLevel > 150) {
    inflationScore = Math.max(0, 15 - ((metrics.priceLevel - 150) / 20));
  }

  const total = Math.round(lsScore + trustScore + outputScore + inflationScore);
  return Math.min(100, Math.max(0, total));
}

export function determineKingdomTitle(metrics: EconomicMetrics, prosperityScore: number): KingdomTitleResult {
  let title = '';
  let tagline = '';
  let badgeColor = '';

  if (metrics.priceLevel >= 300) {
    title = 'Vị Vua Vẫn Còn Lời Nguyền';
    tagline = 'Thần dân của bệ hạ phải đẩy xe rùa đầy vàng chỉ để mua một ổ bánh mì — lời nguyền năm xưa chưa từng thực sự được gột rửa.';
    badgeColor = 'text-red-400 border-red-500/50 bg-red-950/40';
  } else if (metrics.realOutput >= 180000 && metrics.livingStandard >= 80) {
    title = 'Người Đã Tắm Sông Pactolus Lần Hai';
    tagline = 'Bệ hạ đã biến vàng nhàn rỗi thành kho lương, cối xay và sự thịnh vượng chưa từng có — bài học của con gái ngài đã không hề uổng phí.';
    badgeColor = 'text-emerald-400 border-emerald-500/50 bg-emerald-950/40';
  } else if (metrics.goldReserves >= 300000 && metrics.realOutput < 90000) {
    title = 'Midas Của Ảo Ảnh';
    tagline = 'Kho báu ngập tràn vàng kim, nhưng người dân lại chết đói trên những cánh đồng trơ trọi — chính xác là điều ngài đã thề sẽ không bao giờ để xảy ra lần nữa.';
    badgeColor = 'text-amber-400 border-amber-500/50 bg-amber-950/40';
  } else if (metrics.publicTrust <= 30) {
    title = 'Vị Vua Bị Chính Vàng Của Mình Oán Than';
    tagline = 'Khủng hoảng kinh tế và những lời hứa thất hứa đã phá hủy toàn bộ niềm tin của dân chúng.';
    badgeColor = 'text-rose-400 border-rose-500/50 bg-rose-950/40';
  } else if (metrics.livingStandard >= 70 && metrics.priceLevel <= 140) {
    title = 'Người Gieo Mầm Trên Đất Cằn';
    tagline = 'Bệ hạ đã điều hành việc mở rộng tiền tệ mà không gây ra vòng xoáy giá cả tàn phá — đất cằn năm xưa nay đã có thể nảy mầm.';
    badgeColor = 'text-yellow-400 border-yellow-500/50 bg-yellow-950/40';
  } else {
    title = 'Quân Vương Thực Dụng';
    tagline = 'Vương quốc của bệ hạ đã vượt qua sóng gió tiền tệ, dù vẫn còn những bài học quan trọng — cũng như chính Midas năm xưa.';
    badgeColor = 'text-cyan-400 border-cyan-500/50 bg-cyan-950/40';
  }

  const narrativeSynopsis = `${title}, vương quốc của ngài kết thúc nhiệm kỳ với điểm thịnh vượng ${prosperityScore}/100. Giống như lần đầu tiên bàn tay ngài học được cái giá của ánh vàng, câu hỏi vẫn còn đó: dòng sông Pactolus vẫn chảy — ngài có còn cần đến nó nữa không?`;

  return { title, tagline, narrativeSynopsis, badgeColor };
}
