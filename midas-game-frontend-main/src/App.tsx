/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  GamePhase,
  EconomicMetrics,
  DecisionLog,
  ChoiceOption,
  AdvisorMessage,
} from "./types";
import { INITIAL_METRICS, GAME_ROUNDS } from "./data/roundsData";
import {
  calculateNewMetrics,
  determineKingdomTitle,
  calculateProsperityScore,
} from "./utils/calculator";
import { soundFx } from "./utils/audio";

import { Header } from "./components/Header";
import { ParticlesBackground } from "./components/ParticlesBackground";
import { TitleScreen } from "./components/TitleScreen";
import { PrologueScreen } from "./components/PrologueScreen";
import { IndicatorOverview } from "./components/IndicatorOverview";
import { RoundView } from "./components/RoundView";
import { RoundResultModal } from "./components/RoundResultModal";
import { EndOfTermReport } from "./components/EndOfTermReport";
import { AIAdvisorChat } from "./components/AIAdvisorChat";
import { AIAdvisorDrawer } from "./components/AIAdvisorDrawer";
import { AdvisorFAB } from "./components/AdvisorFAB";
import { GlossaryModal } from "./components/GlossaryModal";
import { JourneyModal } from "./components/JourneyModal";
import { SummaryModal } from "./components/SummaryModal";
import { DetailModal } from "./components/DetailModal";

export default function App() {
  const [phase, setPhase] = useState<GamePhase>("title");
  const [currentRoundIdx, setCurrentRoundIdx] = useState<number>(0);
  const [metrics, setMetrics] = useState<EconomicMetrics>(INITIAL_METRICS);
  const [decisionLogs, setDecisionLogs] = useState<DecisionLog[]>([]);
  const [pendingResult, setPendingResult] = useState<DecisionLog | null>(null);
  const [advisorMessages, setAdvisorMessages] = useState<AdvisorMessage[]>([]);

  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isGlossaryOpen, setIsGlossaryOpen] = useState<boolean>(false);
  const [isJourneyOpen, setIsJourneyOpen] = useState<boolean>(false);
  const [isSummaryOpen, setIsSummaryOpen] = useState<boolean>(false);
  const [isDetailOpen, setIsDetailOpen] = useState<boolean>(false);
  const [isAdvisorDrawerOpen, setIsAdvisorDrawerOpen] =
    useState<boolean>(false);

  const handleToggleSound = () => {
    soundFx.enabled = !soundEnabled;
    setSoundEnabled(!soundEnabled);
  };

  const handleShowPrologue = () => {
    setPhase("prologue");
  };

  const handleStartGame = () => {
    setMetrics(INITIAL_METRICS);
    setDecisionLogs([]);
    setCurrentRoundIdx(0);
    setPendingResult(null);
    setAdvisorMessages([]);
    setPhase("simulation");
  };

  const handleSelectOption = (option: ChoiceOption) => {
    const activeRound = GAME_ROUNDS[currentRoundIdx];
    const { newMetrics, deltas } = calculateNewMetrics(metrics, option.impacts);

    const logEntry: DecisionLog = {
      roundId: activeRound.id,
      roundTitle: activeRound.title,
      chosenOptionId: option.id,
      chosenOptionTitle: option.title,
      previousMetrics: { ...metrics },
      newMetrics: { ...newMetrics },
      deltas,
      advisorQuote: option.advisorQuote,
      economicConcept: option.economicConcept,
      mythEcho: option.mythEcho,
      advisorRole: option.advisorRole,
      glossaryTermId: option.glossaryTermId,
    };

    setPendingResult(logEntry);
  };

  const handleNextRound = () => {
    if (!pendingResult) return;

    // Save decision and update current metrics
    setMetrics(pendingResult.newMetrics);
    setDecisionLogs((prev) => [...prev, pendingResult]);
    setPendingResult(null);

    if (currentRoundIdx < GAME_ROUNDS.length - 1) {
      setCurrentRoundIdx((prev) => prev + 1);
    } else {
      setPhase("report");
    }
  };

  const { title, tagline, narrativeSynopsis, badgeColor } =
    determineKingdomTitle(metrics, calculateProsperityScore(metrics));

  // Regret Pattern Calculation
  const badChoicesCount = decisionLogs.filter((log) => {
    const impactPrice = log.deltas.priceLevel;
    const impactLiving = log.deltas.livingStandard;
    return impactPrice > 100 || impactLiving < 0;
  }).length;
  const hasRegretPattern = badChoicesCount >= 2;

  // Tính toán props động cho advisor tuỳ theo giai đoạn hiện tại
  const advisorWelcomeVariant: "fresh" | "mid-game" | "completed" =
    decisionLogs.length === 0
      ? "fresh"
      : decisionLogs.length < GAME_ROUNDS.length
        ? "mid-game"
        : "completed";

  const advisorTitle =
    advisorWelcomeVariant === "completed" ? title : "Chưa Bắt Đầu Trị Vì";

  return (
    <div className="min-h-screen bg-[#121212] text-stone-100 font-sans relative flex flex-col justify-between selection:bg-[#D4AF37] selection:text-stone-950">
      {/* Floating Canvas Particles */}
      <ParticlesBackground />

      {/* Main Header */}
      <Header
        currentPhase={phase}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenGlossary={() => setIsGlossaryOpen(true)}
        onOpenJourney={() => setIsJourneyOpen(true)}
        onOpenSummary={() => setIsSummaryOpen(true)}
        onOpenDetail={() => setIsDetailOpen(true)}
        onRestart={handleStartGame}
      />

      {/* App Body Content */}
      <main className="relative z-10 mx-auto w-full max-w-[1600px] flex-1 px-4 py-3">
        {phase === "title" && (
          <TitleScreen
            onStart={handleShowPrologue}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
          />
        )}

        {phase === "prologue" && (
          <PrologueScreen onContinue={handleStartGame} />
        )}

        {phase === "simulation" && (
          <div className="space-y-3">
            {/* Live Indicator Dashboard at the Top */}
            <IndicatorOverview
              metrics={metrics}
              deltas={
                decisionLogs.length > 0
                  ? decisionLogs[decisionLogs.length - 1].deltas
                  : undefined
              }
            />

            {/* Active Round View */}
            <RoundView
              round={GAME_ROUNDS[currentRoundIdx]}
              roundIndex={currentRoundIdx}
              totalRounds={GAME_ROUNDS.length}
              onSelectOption={handleSelectOption}
            />
          </div>
        )}

        {phase === "report" && (
          <EndOfTermReport
            logs={decisionLogs}
            initialMetrics={INITIAL_METRICS}
            finalMetrics={metrics}
            onConsultAdvisor={() => setPhase("advisor")}
            onRestart={handleStartGame}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
            titleResult={{ title, tagline, narrativeSynopsis, badgeColor }}
            hasRegretPattern={hasRegretPattern}
          />
        )}

        {phase === "advisor" && (
          <AIAdvisorChat
            logs={decisionLogs}
            metrics={metrics}
            title={title}
            onBackToReport={() => setPhase("report")}
            onRestart={handleStartGame}
            onOpenGlossary={() => setIsGlossaryOpen(true)}
            messages={advisorMessages}
            setMessages={setAdvisorMessages}
          />
        )}
      </main>

      {/* Post-Decision Result Modal */}
      {pendingResult && (
        <RoundResultModal
          log={pendingResult}
          onNextRound={handleNextRound}
          isLastRound={currentRoundIdx === GAME_ROUNDS.length - 1}
        />
      )}

      {/* Economic Glossary Modal */}
      <GlossaryModal
        isOpen={isGlossaryOpen}
        onClose={() => setIsGlossaryOpen(false)}
      />

      {/* Journey Modal */}
      <JourneyModal
        isOpen={isJourneyOpen}
        onClose={() => setIsJourneyOpen(false)}
        logs={decisionLogs}
        currentRoundIdx={currentRoundIdx}
        totalRounds={GAME_ROUNDS.length}
        phase={phase}
      />

      {/* Summary Modal */}
      <SummaryModal
        isOpen={isSummaryOpen}
        onClose={() => setIsSummaryOpen(false)}
      />

      {/* Detail Modal */}
      <DetailModal
        isOpen={isDetailOpen}
        onClose={() => setIsDetailOpen(false)}
      />

      {(phase === "simulation" || phase === "report") && (
        <AdvisorFAB onClick={() => setIsAdvisorDrawerOpen(true)} />
      )}

      <AIAdvisorDrawer
        isOpen={isAdvisorDrawerOpen}
        onClose={() => setIsAdvisorDrawerOpen(false)}
        logs={decisionLogs}
        metrics={metrics}
        title={advisorTitle}
        welcomeVariant={advisorWelcomeVariant}
        messages={advisorMessages}
        setMessages={setAdvisorMessages}
      />

      {/* Footer */}
      {phase !== "title" && (
        <footer className="relative z-10 border-t border-[#D4AF37]/10 bg-[#121212]/80 py-4 text-center text-xs text-stone-500">
          <p>Nghịch lý Midas • Phòng thí nghiệm kinh tế tương tác</p>
        </footer>
      )}
    </div>
  );
}
