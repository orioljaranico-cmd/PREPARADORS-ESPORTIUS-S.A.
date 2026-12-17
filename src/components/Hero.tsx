import React, { useState } from 'react';
import { 
  ChevronRight, 
  Gauge, 
  CheckCircle2, 
  ExternalLink,
  TrendingUp,
  Activity,
  MousePointerClick
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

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
  const { lang, t } = useLanguage();
  // Interactive stage selector for the dyno remapping demonstration
  const [selectedStage, setSelectedStage] = useState<'stage1' | 'stage2' | 'stage3'>('stage2');
  const hpUnit = lang === 'en' ? 'HP' : lang === 'fr' ? 'ch' : 'CV';

  const dynoStages = {
    stage1: {
      beforeHp: 261,
      afterHp: 310,
      diffHp: `+49 ${hpUnit}`,
      beforeNm: 360,
      afterNm: 420,
      diffNm: '+60 Nm',
      boost: '1.45 Bar',
      rpm: '6.800 RPM',
    },
    stage2: {
      beforeHp: 261,
      afterHp: 345,
      diffHp: `+84 ${hpUnit}`,
      beforeNm: 360,
      afterNm: 460,
      diffNm: '+100 Nm',
      boost: '1.85 Bar',
      rpm: '7.200 RPM',
    },
    stage3: {
      beforeHp: 261,
      afterHp: 395,
      diffHp: `+134 ${hpUnit}`,
      beforeNm: 360,
      afterNm: 510,
      diffNm: '+150 Nm',
      boost: '2.10 Bar',
      rpm: '7.600 RPM',
    }
  };

  const currentStage = dynoStages[selectedStage];

  return (
    <section className="relative overflow-hidden bg-[#F4F5F7] text-[#111215] pt-8 pb-16 lg:pt-16 lg:pb-24 border-b border-[#CBD2DC]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main 2-Column Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Title with solid Racing Red highlight */}
            <h1 className="font-round-title font-extrabold text-[28px] sm:text-5xl lg:text-6xl text-[#111215] tracking-tight uppercase leading-[1.1] break-words">
              {t.hero.h1Part1} <br className="hidden sm:inline" />
              <span className="text-[#E10600]">
                {t.hero.h1Highlight}
              </span>{' '}
              {t.hero.h1Part2}
            </h1>

            <p className="text-base sm:text-lg text-[#4B5563] max-w-2xl font-normal leading-relaxed">
              {t.hero.introBeforeBrand} <strong className="text-[#111215]">PreparadorsEsportius S.A.</strong> {t.hero.introMid} <strong className="text-[#111215]">{t.hero.introBold}</strong>.
            </p>

            {/* Corporate Stats Strip (4 cards) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {t.hero.stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-[#E4E7EC] p-3.5 rounded-xl border border-[#CBD2DC]"
                >
                  <div className="font-round-title font-black text-xl sm:text-2xl text-[#111215] mb-1 tracking-tight">
                    <span className="text-[#E10600]">{stat.value}</span>
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#111215] mb-1 leading-tight">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-[#4B5563] leading-snug">
                    {stat.detail}
                  </div>
                </div>
              ))}
            </div>

            {/* Reprogramming Service Highlight Callout Box */}
            <div className="p-4 rounded-2xl bg-[#E4E7EC] border border-[#CBD2DC] space-y-2">
              <div className="font-round-title font-bold text-sm text-[#111215] uppercase tracking-wide">
                {t.hero.ecuTitle}
              </div>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                {t.hero.ecuBodyBefore} <strong className="text-[#111215]">{t.hero.ecuBodyBold}</strong> {t.hero.ecuBodyAfter}
              </p>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={onExploreCatalog}
                className="px-5 sm:px-6 py-3.5 rounded-xl bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF] font-bold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer group"
              >
                <span>{t.hero.ctaCatalog}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>

              <button
                onClick={onRequestQuote}
                className="px-5 sm:px-6 py-3.5 rounded-xl bg-[#E4E7EC] hover:bg-[#D5DAE2] border border-[#CBD2DC] text-[#111215] font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Gauge className="w-4 h-4 text-[#B45309] shrink-0" />
                <span>{t.hero.ctaDyno}</span>
              </button>

              <button
                onClick={onExploreRegulations}
                className="px-3.5 py-2.5 sm:py-3.5 rounded-xl text-[#4B5563] hover:text-[#111215] text-xs font-semibold flex items-center justify-center gap-1.5 hover:underline transition-colors cursor-pointer"
              >
                <span>{t.hero.ctaBulletins}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick check trust bullets */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-[#4B5563] border-t border-[#CBD2DC]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" />
                <span className="font-medium text-[#111215]">{t.hero.trust1}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" />
                <span className="font-medium text-[#111215]">{t.hero.trust2}</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0" />
                <span className="font-medium text-[#111215]">{t.hero.trust3}</span>
              </div>
            </div>
          </div>

          {/* Right Visual Column (Speedometer / Dyno Cluster & Remapping Before-After Card) */}
          <div className="lg:col-span-5 relative">
            
            {/* Main Visual Card with Speedometer & Dyno Telemetry */}
            <div className="relative rounded-2xl bg-[#E4E7EC] text-[#111215] p-3 shadow-lg border border-[#CBD2DC] overflow-hidden">
              
              {/* Image of Rally Vehicle */}
              <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden bg-[#F4F5F7]">
                <img
                  src="/assets/gr_yaris_rally.jpg"
                  alt="Toyota GR Yaris Rally2"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                
                {/* Live Dyno Remap & Telemetry Overlay Badges */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex flex-wrap items-start justify-between gap-1.5">
                  <div className="bg-[#F4F5F7] border border-[#CBD2DC] px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                    <span className="text-[10px] sm:text-[11px] font-mono font-bold text-[#111215] uppercase tracking-wider">
                      {selectedStage === 'stage1'
                        ? t.hero.dynoBadge1
                        : selectedStage === 'stage2'
                        ? t.hero.dynoBadge2
                        : t.hero.dynoBadge3}
                    </span>
                  </div>

                  <div className="bg-[#F4F5F7] border border-[#CBD2DC] px-2 py-1 rounded-lg text-right">
                    <span className="text-[9px] sm:text-[10px] text-[#4B5563] font-mono block leading-tight">{t.hero.telemetryTitle}</span>
                    <span className="text-[11px] sm:text-xs font-bold text-[#B45309] font-mono leading-tight">{currentStage.boost} {t.hero.boostSuffix}</span>
                  </div>
                </div>

                {/* Dashboard Cluster Speedometer Telemetry Simulation in Photo */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <div className="bg-[#F4F5F7] p-2.5 sm:p-3 rounded-xl border border-[#CBD2DC] space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <span className="text-[11px] sm:text-xs font-semibold text-[#111215] flex items-center gap-1.5 min-w-0">
                        <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#E10600] shrink-0" />
                        <span className="truncate">{t.hero.modelLabel} <span className="text-[#B45309] font-mono font-bold">Toyota GR Yaris 1.6T</span></span>
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-mono text-[#111215] bg-[#E4E7EC] px-2 py-0.5 rounded border border-[#CBD2DC] shrink-0">
                        {currentStage.rpm}
                      </span>
                    </div>

                    {/* Visual Dyno Before -> After Power Bar (Solid Colors Only) */}
                    <div className="space-y-1">
                      <div className="flex flex-wrap justify-between gap-1 text-[10px] sm:text-[11px] font-mono">
                        <span className="text-[#4B5563]">{t.hero.stockLabel} {currentStage.beforeHp} {hpUnit}</span>
                        <span className="text-[#B45309] font-bold flex items-center gap-1">
                          <TrendingUp className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {t.hero.afterLabel} {currentStage.afterHp} {hpUnit} ({currentStage.diffHp})
                        </span>
                      </div>
                      <div className="w-full bg-[#D5DAE2] h-2 rounded-full overflow-hidden flex">
                        <div className="bg-[#6B7280] h-full w-[70%]" />
                        <div className="bg-[#E10600] h-full w-[30%]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive stage selector hint + tabs */}
              <div className="mt-2.5 space-y-1.5">
                <p className="text-[11px] font-semibold text-[#4B5563] text-center flex items-center justify-center gap-1.5">
                  <MousePointerClick className="w-3.5 h-3.5 text-[#E10600] shrink-0" />
                  <span>{t.hero.clickHint}</span>
                </p>
                <div className="grid grid-cols-3 gap-1.5 bg-[#F4F5F7] p-1 rounded-xl border border-[#CBD2DC]">
                  {(['stage1', 'stage2', 'stage3'] as const).map((stageKey) => (
                    <button
                      key={stageKey}
                      type="button"
                      onClick={() => setSelectedStage(stageKey)}
                      className={`py-1.5 px-2 text-[10px] font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer ${
                        selectedStage === stageKey
                          ? 'bg-[#E10600] text-[#FFFFFF]'
                          : 'text-[#4B5563] hover:text-[#111215] hover:bg-[#E4E7EC]'
                      }`}
                    >
                      {t.hero.stageTabs[stageKey]}
                    </button>
                  ))}
                </div>
              </div>

              {/* The 3 Metrics: Before, Gain, Torque */}
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2 p-2 sm:p-2.5 mt-2 bg-[#F4F5F7] rounded-xl border border-[#CBD2DC] text-center">
                
                {/* Metric 1: Stock HP */}
                <div className="p-1.5 sm:p-2 rounded-lg bg-[#E4E7EC] border border-[#CBD2DC] min-w-0">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#4B5563] block font-medium truncate">{t.hero.metricBefore}</span>
                  <span className="text-xs sm:text-base font-extrabold font-mono text-[#111215]">
                    {currentStage.beforeHp} <span className="text-[9px] sm:text-[10px] font-normal text-[#4B5563]">{hpUnit}</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-[#4B5563] font-mono block">{currentStage.beforeNm} Nm</span>
                </div>

                {/* Metric 2: Repro HP & Improvement */}
                <div className="p-1.5 sm:p-2 rounded-lg bg-[#E4E7EC] border border-[#CBD2DC] min-w-0">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#E10600] block font-bold truncate">{t.hero.metricAfter}</span>
                  <span className="text-xs sm:text-base font-black font-mono text-[#111215]">
                    {currentStage.afterHp} <span className="text-[9px] sm:text-[10px] font-normal text-[#E10600]">{hpUnit}</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-[#B45309] font-mono font-bold block">
                    {currentStage.diffHp}
                  </span>
                </div>

                {/* Metric 3: Torque gain */}
                <div className="p-1.5 sm:p-2 rounded-lg bg-[#E4E7EC] border border-[#CBD2DC] min-w-0">
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-wider text-[#4B5563] block font-medium truncate">{t.hero.metricTorque}</span>
                  <span className="text-xs sm:text-base font-extrabold font-mono text-[#111215]">
                    {currentStage.afterNm} <span className="text-[9px] sm:text-[10px] font-normal text-[#4B5563]">Nm</span>
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-[#B45309] font-mono font-bold block">
                    {currentStage.diffNm}
                  </span>
                </div>

              </div>

              {/* Explanatory subtitle */}
              <div className="px-2 py-1 text-[11px] text-[#4B5563] text-center flex items-center justify-center gap-1.5 mt-1">
                <Gauge className="w-3.5 h-3.5 text-[#E10600]" />
                <span>{t.hero.dynoFooter}</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
