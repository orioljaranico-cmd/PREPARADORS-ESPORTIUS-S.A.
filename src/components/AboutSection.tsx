import React from 'react';
import { 
  ShieldCheck, 
  Award, 
  Gauge, 
  Wrench, 
  Users, 
  CheckCircle2, 
  MapPin, 
  Layers,
  Cpu,
  FileCheck2
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const AboutSection: React.FC = () => {
  const { t } = useLanguage();

  const pillarIcons: React.ReactNode[] = [
    <ShieldCheck key="shield" className="w-6 h-6 text-[#E10600]" />,
    <Gauge key="gauge" className="w-6 h-6 text-[#B45309]" />,
    <Wrench key="wrench" className="w-6 h-6 text-[#B45309]" />,
    <Award key="award" className="w-6 h-6 text-[#E10600]" />,
  ];

  const certIcons: React.ReactNode[] = [
    <ShieldCheck key="cert-shield" className="w-3.5 h-3.5" />,
    <Cpu key="cert-cpu" className="w-3.5 h-3.5" />,
    <FileCheck2 key="cert-file" className="w-3.5 h-3.5" />,
  ];

  return (
    <section id="quisom" className="py-16 lg:py-20 bg-[#F4F5F7] text-[#111215] relative border-b border-[#CBD2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight text-[#111215] uppercase">
            {t.about.title}
          </h2>
          <p className="text-[#4B5563] text-sm sm:text-base mt-3 leading-relaxed">
            {t.about.subtitleBefore} <strong className="text-[#111215]">PreparadorsEsportius S.A.</strong> {t.about.subtitleAfter}
          </p>
        </div>

        {/* 2-Column Story & Rally Team Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
          <div className="lg:col-span-6 space-y-5">
            <h3 className="text-2xl font-bold font-heading text-[#111215]">
              {t.about.storyTitle}
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              {t.about.storyP1}
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              {t.about.storyP2}
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              {t.about.storyP3}
            </p>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="rounded-2xl overflow-hidden border border-[#CBD2DC] bg-[#E4E7EC]">
              <div className="relative">
                <img
                  src="/assets/team_rally.jpg"
                  alt={t.about.teamPhotoTitle}
                  className="w-full h-72 sm:h-80 object-cover object-center"
                />
              </div>
              <div className="p-4 sm:p-5 border-t border-[#CBD2DC] bg-[#E4E7EC]">
                <div className="flex items-center gap-2 text-[#111215] font-bold text-sm">
                  <Users className="w-4 h-4 text-[#E10600] shrink-0" />
                  <span>{t.about.teamPhotoTitle}</span>
                </div>
                <p className="text-xs text-[#4B5563] mt-1.5 leading-relaxed">
                  {t.about.teamPhotoDescBefore} <strong className="text-[#111215]">PreparadorsEsportius S.A.</strong> {t.about.teamPhotoDescAfter}
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-[#4B5563] mt-2">
                  <MapPin className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                  <span>{t.about.teamLocation}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Accreditations & Core Capabilities */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#B45309]">
              {t.about.certEyebrow}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#111215] uppercase mt-1">
              {t.about.certHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {t.about.certCards.map((card, cIdx) => (
              <div key={cIdx} className="bg-[#E4E7EC] p-6 rounded-2xl border border-[#CBD2DC] flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#F4F5F7] border border-[#CBD2DC] text-[11px] font-bold font-mono ${cIdx === 0 ? 'text-[#E10600]' : 'text-[#B45309]'}`}>
                      {certIcons[cIdx] ?? <ShieldCheck className="w-3.5 h-3.5" />}
                      {card.tag}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-[#111215] font-heading">
                    {card.title}
                  </h4>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
                <ul className="space-y-1.5 pt-3 border-t border-[#CBD2DC] text-[11px] text-[#111215]">
                  {card.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Pillars of Excellence */}
        <div className="mb-16">
          <h3 className="text-xl font-bold font-heading text-[#111215] uppercase text-center mb-8">
            {t.about.pillarsHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.about.values.map((item, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#E4E7EC] border border-[#CBD2DC] flex flex-col justify-between"
              >
                <div>
                  <div className="p-3 w-fit rounded-xl bg-[#F4F5F7] border border-[#CBD2DC] mb-4">
                    {pillarIcons[idx] || <Award className="w-6 h-6 text-[#E10600]" />}
                  </div>
                  <h4 className="font-bold text-base text-[#111215] mb-2 font-heading">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#CBD2DC] flex items-center gap-1.5 text-[11px] text-[#B45309] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.about.auditedLabel}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Facilities Cards */}
        <div className="mb-16">
          <h3 className="text-xl font-bold font-heading text-[#111215] uppercase text-center mb-8">
            {t.about.facilitiesHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.facilities.map((fac, fIdx) => (
              <div 
                key={fIdx}
                className="bg-[#E4E7EC] p-6 rounded-2xl border border-[#CBD2DC] flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#B45309] bg-[#F4F5F7] px-2.5 py-1 rounded border border-[#CBD2DC] inline-block mb-3">
                    {fac.tag}
                  </span>
                  <h4 className="text-lg font-bold text-[#111215] font-heading mb-2">
                    {fac.title}
                  </h4>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {fac.description}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#CBD2DC] flex items-center justify-between text-xs text-[#4B5563]">
                  <span className="flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#4B5563]" /> {t.about.availableTeams}
                  </span>
                  <span className="text-[#E10600] font-semibold">{t.about.priorBooking}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certified Team Section */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-8">
            <h3 className="text-xl font-bold font-heading text-[#111215] uppercase">
              {t.about.teamHeading}
            </h3>
            <p className="text-xs text-[#4B5563] mt-1">
              {t.about.teamSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.teamMembers.map((member, mIdx) => (
              <div
                key={mIdx}
                className="bg-[#E4E7EC] p-5 rounded-xl border border-[#CBD2DC] flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-[#E10600] flex items-center justify-center font-bold text-[#FFFFFF] text-base shrink-0 font-heading">
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h5 className="text-sm font-bold text-[#111215] truncate">{member.name}</h5>
                  </div>
                  <p className="text-xs text-[#B45309] font-semibold leading-tight">{member.role}</p>
                  <p className="text-[11px] text-[#4B5563] mt-1">{member.experience}</p>
                  <span className="inline-block mt-1 text-[10px] text-[#111215] font-mono font-semibold">
                    ✓ {member.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
