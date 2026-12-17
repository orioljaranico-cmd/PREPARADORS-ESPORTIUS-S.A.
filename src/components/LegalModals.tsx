import React from 'react';
import { X, Shield, FileText, Cookie } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export type LegalModalType = 'avis-legal' | 'privacitat' | 'cookies' | 'estudiantil' | null;

interface Props {
  type: LegalModalType;
  onClose: () => void;
}

export const LegalModals: React.FC<Props> = ({ type, onClose }) => {
  const { t } = useLanguage();
  if (!type) return null;

  const contentMap: Record<NonNullable<LegalModalType>, { title: string; icon?: React.ReactNode; body: React.ReactNode }> = {
    'estudiantil': {
      title: t.legalModals.estudiantil.title,
      body: (
        <div className="space-y-4 text-sm text-[#4B5563] leading-relaxed">
          <div className="p-4 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl text-[#111215]">
            <h4 className="font-bold text-base text-[#111215] mb-1">{t.legalModals.estudiantil.boxTitle}</h4>
            <p className="text-[#4B5563]">
              {t.legalModals.estudiantil.boxBody}
            </p>
          </div>
          <p>
            {t.legalModals.estudiantil.pBeforeBrand ? `${t.legalModals.estudiantil.pBeforeBrand} ` : ''}
            <strong className="text-[#111215]">PreparadorsEsportius S.A.</strong>{' '}
            {t.legalModals.estudiantil.pAfterBrand}
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#4B5563]">
            {t.legalModals.estudiantil.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      )
    },
    'avis-legal': {
      title: t.legalModals.avisLegal.title,
      icon: <FileText className="w-6 h-6 text-[#B45309]" />,
      body: (
        <div className="space-y-3 text-sm text-[#4B5563] leading-relaxed">
          <p>
            {t.legalModals.avisLegal.p1}
          </p>
          <div className="bg-[#E4E7EC] p-3 rounded-lg border border-[#CBD2DC] font-mono text-xs text-[#4B5563] space-y-1">
            <p><strong className="text-[#111215]">{t.legalModals.avisLegal.companyLabel}</strong> {t.legalModals.avisLegal.companyValue}</p>
            <p><strong className="text-[#111215]">{t.legalModals.avisLegal.nifLabel}</strong> {t.legalModals.avisLegal.nifValue}</p>
            <p><strong className="text-[#111215]">{t.legalModals.avisLegal.addressLabel}</strong> {t.legalModals.avisLegal.addressValue}</p>
            <p><strong className="text-[#111215]">{t.legalModals.avisLegal.contactLabel}</strong> contacte@preparadorsesportius.cat</p>
          </div>
          <p className="text-xs text-[#4B5563]">
            {t.legalModals.avisLegal.p2}
          </p>
        </div>
      )
    },
    'privacitat': {
      title: t.legalModals.privacitat.title,
      icon: <Shield className="w-6 h-6 text-[#B45309]" />,
      body: (
        <div className="space-y-3 text-sm text-[#4B5563] leading-relaxed">
          <p>{t.legalModals.privacitat.p1}</p>
          <p>{t.legalModals.privacitat.p2}</p>
          <p className="text-xs text-[#4B5563]">{t.legalModals.privacitat.p3}</p>
        </div>
      )
    },
    'cookies': {
      title: t.legalModals.cookies.title,
      icon: <Cookie className="w-6 h-6 text-[#B45309]" />,
      body: (
        <div className="space-y-3 text-sm text-[#4B5563] leading-relaxed">
          <p>{t.legalModals.cookies.p1}</p>
          <p className="text-xs text-[#4B5563]">{t.legalModals.cookies.p2}</p>
        </div>
      )
    }
  };

  const current = contentMap[type];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/55 flex items-center justify-center p-4">
      <div 
        className="relative w-full max-w-2xl bg-[#F4F5F7] border border-[#CBD2DC] rounded-2xl shadow-2xl overflow-hidden transition-colors text-[#111215]"
        role="dialog"
      >
        <div className="px-6 py-5 bg-[#E4E7EC] border-b border-[#CBD2DC] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {current.icon && (
              <div className="p-2 bg-[#F4F5F7] rounded-lg border border-[#CBD2DC]">
                {current.icon}
              </div>
            )}
            <h3 className="text-lg font-bold font-heading text-[#111215]">
              {current.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors cursor-pointer"
            aria-label={t.legalModals.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {current.body}
        </div>

        <div className="px-6 py-4 bg-[#E4E7EC] border-t border-[#CBD2DC] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-[#FFFFFF] bg-[#E10600] hover:bg-[#C40500] rounded-lg transition-colors cursor-pointer"
          >
            {t.legalModals.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
