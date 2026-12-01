import React, { useState } from 'react';
import { 
  ChevronRight, 
  Award, 
  Gauge, 
  CheckCircle2, 
  Wrench, 
  FileCheck2, 
  ExternalLink,
  Zap,
  TrendingUp,
  Activity
} from 'lucide-react';
import { COMPANY_STATS } from '../data/mockData';

interface Props {
  onExploreCatalog: () => void;
  onRequestQuote: () => void;
  onExploreRegulations: () => void;
}

export const Hero: React.FC<Props> = ({
  onExploreCatalog,
  onRequestQuote,
  onExploreRegulations
}) => {
  // Interactive stage selector for the dyno remapping demonstration
  const [selectedStage, setSelectedStage] = useState<'stage1' | 'stage2' | 'stage3'>('stage2');

  const dynoStages = {
    stage1: {
      label: 'Stage 1 (ECU Stock Hardware)',
      beforeHp: 261,
      afterHp: 310,
      diffHp: '+49 CV',
      beforeNm: 360,
      afterNm: 420,
      diffNm: '+60 Nm',
      boost: '1.45 Bar',
      rpm: '6.800 RPM',
      desc: 'Optimització de mapa d’injecció i bufat de turbo per a vehicle de carrer / ral·li de regularitat.'
    },
    stage2: {
      label: 'Stage 2 (Intercooler + Donwpipe + ALS Ral·li)',
      beforeHp: 261,
      afterHp: 345,
      diffHp: '+84 CV',
      beforeNm: 360,
      afterNm: 460,
      diffNm: '+100 Nm',
      boost: '1.85 Bar',
      rpm: '7.200 RPM',
      desc: 'Configuració agressiva per a ral·li d’asfalt/terra amb Anti-Lag System i Launch Control.'
    },
    stage3: {
      label: 'Stage 3 Competició (Turbo Híbrid & Multimapa)',
      beforeHp: 261,
      afterHp: 395,
      diffHp: '+134 CV',
      beforeNm: 360,
      afterNm: 510,
      diffNm: '+150 Nm',
      boost: '2.10 Bar',
      rpm: '7.600 RPM',
      desc: 'Desenvolupament integral per a copes monomarca, Rally2 i campionats de muntanya.'
    }
  };

  const currentStage = dynoStages[selectedStage];

  return (
    <section className="relative overflow-hidden bg-[#111215] text-[#F4F5F7] pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-[#2A2D36]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main 2-Column Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Title with solid Racing Red highlight */}
            <h1 className="font-round-title font-extrabold text-[28px] sm:text-5xl lg:text-6xl text-[#F4F5F7] tracking-tight uppercase leading-[1.1] break-words">
              Enginyeria de Ral·li & <br className="hidden sm:inline" />
              <span className="text-[#E10600]">
                Accessoris Homologats
              </span>{' '}
              per la FIA
            </h1>

            <p className="text-base sm:text-lg text-[#9CA3AF] max-w-2xl font-normal leading-relaxed">
              A <strong className="text-[#F4F5F7]">PreparadorsEsportius S.A.</strong> convertim la passió per la competició en rendiment pur sobre asfalt i terra. Som distribuïdors oficials d'equipament de seguretat homologat per la FIA, fabricants d'arcs multipunt per a passaport tècnic i especialistes en <strong className="text-[#F4F5F7]">reprogramacions electròniques d'alta precisió a banc de potència 4x4</strong>.
            </p>

            {/* Reprogramming Service Highlight Callout Box */}
            <div className="p-4 rounded-2xl bg-[#1C1E24] border border-[#2A2D36] space-y-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-[#E10600] text-[#F4F5F7] rounded-lg">
                  <Zap className="w-4 h-4" />
                </span>
                <span className="font-round-title font-bold text-sm text-[#F4F5F7] uppercase tracking-wide">
                  També fem reprogramacions de centraleta (ECU / TCU)
                </span>
              </div>
              <p className="text-xs text-[#9CA3AF] leading-relaxed">
                Desenvolupem cartografies a mida al nostre <strong className="text-[#F4F5F7]">banc de potència 4x4 sincronitzat</strong> (Stage 1, Stage 2, multimapes seleccionables, Anti-Lag / ALS, Launch Control i limitadors de tracció) per a treure el màxim rendiment al teu cotxe de ral·li o carrer.
              </p>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onExploreCatalog}
                className="px-5 sm:px-6 py-3.5 rounded-xl bg-[#E10600] hover:bg-[#C40500] text-[#F4F5F7] font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer group"
              >
                <span>Explorar Catàleg Homologat</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>

              <button
                onClick={onRequestQuote}
                className="px-5 sm:px-6 py-3.5 rounded-xl bg-[#1C1E24] hover:bg-[#2A2D36] border border-[#FFD100] text-[#F4F5F7] font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Gauge className="w-4 h-4 text-[#FFD100] shrink-0" />
                <span>Demana Reprogramació & Dyno</span>
              </button>

              <button
                onClick={onExploreRegulations}
                className="px-3.5 py-2.5 sm:py-3.5 rounded-xl text-[#9CA3AF] hover:text-[#FFD100] text-xs font-semibold flex items-center justify-center gap-1.5 hover:underline transition-colors cursor-pointer"
              >
                <span>Butlletins FIA</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick check trust bullets */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-[#9CA3AF] border-t border-[#2A2D36]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0" />
                <span className="font-medium text-[#F4F5F7]">Certificats FIA vigents</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0" />
                <span className="font-medium text-[#F4F5F7]">Gràfica de potència abans/després</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#FFD100] shrink-0" />
                <span className="font-medium text-[#F4F5F7]">Recanvis al parc d'assistència</span>
              </div>
            </div>
          </div>

          {/* Right Visual Column (Speedometer / Dyno Cluster & Remapping Before-After Card) */}
          <div className="lg:col-span-5 relative">
            
            {/* Main Visual Card with Speedometer & Dyno Telemetry */}
            <div className="relative rounded-2xl bg-[#1C1E24] text-[#F4F5F7] p-3 shadow-2xl border border-[#2A2D36] overflow-hidden">
              
              {/* Image of Rally Vehicle */}
              <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden bg-[#111215]">
                <img
                  src="/assets/gr_yaris_rally.jpg"
                  alt="Toyota GR Yaris Rally2 preparat per a reprogramació Stage 2 i banc de potència 4x4"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Live Dyno Remap & Telemetry Overlay Badges */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-start justify-between gap-1.5">
                  <div className="bg-[#111215] border border-[#E10600] px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                    <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#F4F5F7] uppercase tracking-wider">
                      REPRO STAGE 2 · DYNO 4X4
                    </span>
                  </div>

                  <div className="bg-[#111215] border border-[#FFD100] px-2 py-1 rounded-lg text-right">
                    <span className="text-[9px] sm:text-[10px] text-[#9CA3AF] font-mono block leading-tight">TELEMETRIA OBD2</span>
                    <span className="text-[11px] sm:text-xs font-bold text-[#FFD100] font-mono leading-tight">{currentStage.boost} BOOST</span>
                  </div>
                </div>

                {/* Dashboard Cluster Speedometer Telemetry Simulation in Photo */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <div className="bg-[#111215] p-2.5 sm:p-3 rounded-xl border border-[#2A2D36] space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-[11px] sm:text-xs font-semibold text-[#F4F5F7] flex items-center gap-1.5 min-w-0">
                        <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E10600] shrink-0" />
                        <span className="truncate">Model: <span className="text-[#FFD100] font-mono font-bold">Toyota GR Yaris 1.6T</span></span>
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-mono text-[#F4F5F7] bg-[#1C1E24] px-2 py-0.5 rounded border border-[#2A2D36] shrink-0">
                        {currentStage.rpm}
                      </span>
                    </div>

                    {/* Visual Dyno Before -> After Power Bar (Solid Colors Only) */}
                    <div className="space-y-1">
                      <div className="flex flex-wrap justify-between gap-1 text-[10px] sm:text-[11px] font-mono">
                        <span className="text-[#9CA3AF]">Stock: {currentStage.beforeHp} CV</span>
                        <span className="text-[#FFD100] font-bold flex items-center gap-1">
                          <TrendingUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> Després: {currentStage.afterHp} CV ({currentStage.diffHp})
                        </span>
                      </div>
                      <div className="w-full bg-[#1C1E24] h-2 rounded-full overflow-hidden flex">
                        <div className="bg-[#9CA3AF] h-full w-[70%]" title="Potència original" />
                        <div className="bg-[#E10600] h-full w-[30%]" title="Guany Repro" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage selector tabs */}
              <div className="grid grid-cols-3 gap-1.5 mt-2 bg-[#111215] p-1 rounded-xl border border-[#2A2D36]">
                {(['stage1', 'stage2', 'stage3'] as const).map((stageKey) => (
                  <button
                    key={stageKey}
                    onClick={() => setSelectedStage(stageKey)}
                    className={`py-1.5 px-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
                      selectedStage === stageKey
                        ? 'bg-[#E10600] text-[#F4F5F7]'
                        : 'text-[#9CA3AF] hover:text-[#F4F5F7] hover:bg-[#1C1E24]'
                    }`}
                  >
                    {stageKey === 'stage1' ? 'Stage 1' : stageKey === 'stage2' ? 'Stage 2 (Ral·li)' : 'Stage 3 Pro'}
                  </button>
                ))}
              </div>

              {/* The 3 Metrics: Before, Gain, Torque */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2 p-2 sm:p-2.5 mt-2 bg-[#111215] rounded-xl border border-[#2A2D36] text-center">
                
                {/* Metric 1: Stock HP */}
                <div className="p-1.5 sm:p-2 rounded-lg bg-[#1C1E24] border border-[#2A2D36] min-w-0">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#9CA3AF] block font-medium truncate">Abans (Stock)</span>
                  <span className="text-xs sm:text-base font-extrabold font-mono text-[#F4F5F7]">
                    {currentStage.beforeHp} <span className="text-[9px] sm:text-[10px] font-normal text-[#9CA3AF]">CV</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-[#9CA3AF] font-mono block">{currentStage.beforeNm} Nm</span>
                </div>

                {/* Metric 2: Repro HP & Improvement */}
                <div className="p-1.5 sm:p-2 rounded-lg bg-[#1C1E24] border border-[#E10600] min-w-0">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#E10600] block font-bold truncate">Ara (Repro)</span>
                  <span className="text-xs sm:text-base font-black font-mono text-[#F4F5F7]">
                    {currentStage.afterHp} <span className="text-[9px] sm:text-[10px] font-normal text-[#E10600]">CV</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-[#FFD100] font-mono font-bold block">
                    {currentStage.diffHp}
                  </span>
                </div>

                {/* Metric 3: Torque gain */}
                <div className="p-1.5 sm:p-2 rounded-lg bg-[#1C1E24] border border-[#2A2D36] min-w-0">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#9CA3AF] block font-medium truncate">Parell Després</span>
                  <span className="text-xs sm:text-base font-extrabold font-mono text-[#F4F5F7]">
                    {currentStage.afterNm} <span className="text-[9px] sm:text-[10px] font-normal text-[#9CA3AF]">Nm</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-[#FFD100] font-mono font-bold block">
                    {currentStage.diffNm}
                  </span>
                </div>

              </div>

              {/* Explanatory subtitle */}
              <div className="px-2 py-1 text-[11px] text-[#9CA3AF] text-center flex items-center justify-center gap-1.5 mt-1">
                <Gauge className="w-3.5 h-3.5 text-[#E10600]" />
                <span>Mesurat i garantit en temps real al nostre banc de potència 4x4 sincronitzat.</span>
              </div>
            </div>

            {/* Floating Quality & Dyno Seal with Official Logo */}
            <div className="hidden sm:flex absolute -bottom-5 left-2 lg:-left-4 bg-[#1C1E24] border border-[#2A2D36] p-2.5 rounded-xl shadow-xl items-center gap-3 text-[#F4F5F7] z-10">
              <div className="h-12 w-14 shrink-0 flex items-center justify-center">
                <img
                  src="/assets/aistudio/logo_final_nobg.png"
                  alt="PreparadorsEsportius.cat"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-left">
                <p className="text-[11px] font-bold text-[#F4F5F7] uppercase tracking-wider">PreparadorsEsportius.cat</p>
                <p className="text-[10px] text-[#9CA3AF] font-medium">Equipament Competició & Reprogramacions</p>
              </div>
            </div>

          </div>

        </div>

        {/* Corporate Stats Strip */}
        <div className="mt-14 pt-8 border-t border-[#2A2D36]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {COMPANY_STATS.map((stat, index) => (
              <div 
                key={index} 
                className="bg-[#1C1E24] hover:border-[#E10600] p-4 rounded-xl border border-[#2A2D36] transition-colors"
              >
                <div className="font-round-title font-black text-2xl sm:text-3xl text-[#F4F5F7] mb-1 tracking-tight">
                  <span className="text-[#E10600]">{stat.value}</span>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#F4F5F7] mb-1">
                  {stat.label}
                </div>
                <div className="text-[11px] text-[#9CA3AF] leading-snug">
                  {stat.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
