export interface EconomicMetrics {
  goldReserves: number; // Ounces of gold in treasury
  moneySupply: number; // Florins in circulation
  realOutput: number; // Goods & grain production index
  priceLevel: number; // CPI / Average price per loaf of bread
  publicTrust: number; // % 0-100
  livingStandard: number; // Index 0-100 (purchasing power & welfare)
}

export interface MetricDelta {
  goldReserves: number;
  moneySupply: number;
  realOutput: number;
  priceLevel: number;
  publicTrust: number;
  livingStandard: number;
}

export interface ChoiceOption {
  id: string;
  image: string;
  title: string;
  description: string;
  historicalContext: string;
  impacts: Partial<EconomicMetrics>; // Percentage changes or direct offset multipliers
  advisorQuote: string;
  economicConcept: string;
  mythEcho?: string;              // MỚI: 1 câu liên hệ ngược về bi kịch công chúa/sông Pactolus
  advisorRole?: string;           // MỚI (P1): "Quan Ngân Khố" | "Tể Tướng" | "Học Giả" ...
  glossaryTermId?: string;        // MỚI (P1): liên kết sang GlossaryModal
}

export interface GameRound {
  id: number;
  title: string;
  subtitle: string;
  scenario: string;
  historicalNote: string;
  narrativeIntro?: string;       // MỚI: 1-2 câu hồi tưởng thần thoại
  options: ChoiceOption[];
}

export interface DecisionLog {
  roundId: number;
  roundTitle: string;
  chosenOptionId: string;
  chosenOptionTitle: string;
  previousMetrics: EconomicMetrics;
  newMetrics: EconomicMetrics;
  deltas: MetricDelta;
  advisorQuote: string;
  economicConcept: string;
  mythEcho?: string;
  advisorRole?: string;
  glossaryTermId?: string;
}

export interface AdvisorMessage {
  id: string;
  sender: 'user' | 'advisor';
  text: string;
  timestamp: string;
  isFallback?: boolean;
}

export interface KingdomTitleResult {
  title: string;
  tagline: string;
  narrativeSynopsis: string;      // MỚI: đoạn tổng kết giọng tường thuật cho EndOfTermReport
  badgeColor: string;
}

export type GamePhase = 'title' | 'prologue' | 'simulation' | 'report' | 'advisor';
