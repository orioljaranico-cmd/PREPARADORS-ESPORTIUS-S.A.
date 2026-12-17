import React, { useEffect } from 'react';
import { X, FileText } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const TermsOfUseModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/55 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#F4F5F7] border border-[#CBD2DC] rounded-2xl shadow-2xl overflow-hidden text-[#111215]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="terms-of-use-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#E4E7EC] border-b border-[#CBD2DC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#F4F5F7] rounded-lg border border-[#CBD2DC]">
              <FileText className="w-5 h-5 text-[#E10600]" />
            </div>
            <h3 id="terms-of-use-title" className="text-lg font-bold font-heading text-[#111215]">
              {t.termsModal.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors cursor-pointer"
            aria-label={t.termsModal.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 max-h-[72vh] overflow-y-auto space-y-5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
          <div className="p-4 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl text-[#111215]">
            <p className="leading-relaxed">
              <strong>PREPARADORSESPORTIUS.CAT</strong> {t.termsModal.introBeforeBrand}{' '}
              <strong>PreparadorsEsportius S.A.</strong>, {t.termsModal.introMid} <strong>A-08998877</strong>{' '}
              {t.termsModal.introAfter}
            </p>
          </div>

          {/* Formes de pagament */}
          <div className="space-y-2">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              {t.termsModal.paymentTitle}
            </h4>
            <ul className="list-disc pl-5 space-y-1">
              {t.termsModal.paymentItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Com realitzo la meva comanda */}
          <div className="space-y-2">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              {t.termsModal.howToOrderTitle}
            </h4>
            <ol className="list-decimal pl-5 space-y-1">
              {t.termsModal.howToOrderSteps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
            <p className="pt-1">
              {t.termsModal.howToOrderHelp}
            </p>
          </div>

          {/* Condicions */}
          <div className="space-y-3">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              {t.termsModal.conditionsTitle}
            </h4>

            <div className="p-3.5 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl space-y-2 text-xs">
              <p>{t.termsModal.promo1}</p>
              <p>{t.termsModal.promo2}</p>
            </div>

            <div className="space-y-2.5">
              {t.termsModal.clauses.map((clause, idx) => {
                const dashIdx = clause.indexOf('- ');
                if (dashIdx > 0 && dashIdx < 10) {
                  const prefix = clause.slice(0, dashIdx + 1);
                  const rest = clause.slice(dashIdx + 2);
                  return (
                    <p key={idx}>
                      <strong className="text-[#111215]">{prefix}</strong> {rest}
                    </p>
                  );
                }
                return <p key={idx}>{clause}</p>;
              })}
            </div>
          </div>

          {/* Contacte */}
          <div className="p-4 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl space-y-1.5 text-xs">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              {t.termsModal.contactTitle}
            </h4>
            <p>{t.termsModal.contactIntro}</p>
            <ul className="list-disc pl-5 space-y-1">
              {t.termsModal.contactBullets.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
            <p className="pt-1 font-medium text-[#111215]">
              {t.termsModal.contactOutro}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#E4E7EC] border-t border-[#CBD2DC] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-[#FFFFFF] bg-[#E10600] hover:bg-[#C40500] rounded-lg transition-colors cursor-pointer"
          >
            {t.termsModal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
