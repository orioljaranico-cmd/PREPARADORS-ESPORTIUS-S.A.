import React, { useEffect } from 'react';
import { X, Shield } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyConfidentialityModal: React.FC<Props> = ({ isOpen, onClose }) => {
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
        aria-labelledby="privacy-confidentiality-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#E4E7EC] border-b border-[#CBD2DC] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#F4F5F7] rounded-lg border border-[#CBD2DC]">
              <Shield className="w-5 h-5 text-[#E10600]" />
            </div>
            <h3 id="privacy-confidentiality-title" className="text-lg font-bold font-heading text-[#111215]">
              {t.privacyModal.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors cursor-pointer"
            aria-label={t.privacyModal.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 max-h-[72vh] overflow-y-auto space-y-5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
          <div className="p-4 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl text-[#111215]">
            <p className="leading-relaxed">
              <strong>{t.privacyModal.introBold}</strong>{' '}
              {t.privacyModal.introText1}{' '}
              {t.privacyModal.introText2}
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              {t.privacyModal.whoTitle}
            </h4>
            <p>{t.privacyModal.whoBody}</p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              {t.privacyModal.purposeTitle}
            </h4>
            <p>{t.privacyModal.purposeBody}</p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              {t.privacyModal.rightsTitle}
            </h4>
            <p>
              <strong className="text-[#111215]">{t.privacyModal.rightsBold}</strong>{' '}
              {t.privacyModal.rightsBody1}{' '}
              {t.privacyModal.rightsBody2}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              {t.privacyModal.retentionTitle}
            </h4>
            <p>{t.privacyModal.retentionP1}</p>
            <p>
              <strong className="text-[#111215]">{t.privacyModal.securityBold}</strong>{' '}
              {t.privacyModal.securityText}
            </p>
            <p>
              <strong className="text-[#111215]">{t.privacyModal.truthBold}</strong>{' '}
              {t.privacyModal.truthText}
            </p>
          </div>

          <div className="space-y-1.5">
            <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
              {t.privacyModal.legitimationTitle}
            </h4>
            <p>{t.privacyModal.legitimationBody}</p>
          </div>

          {/* Política de Cookies */}
          <div className="pt-2 border-t border-[#CBD2DC] space-y-4">
            <div className="space-y-2">
              <h4 className="font-bold font-heading text-sm uppercase tracking-wider text-[#111215]">
                {t.privacyModal.cookiesTitle}
              </h4>
              <p>{t.privacyModal.cookiesIntro}</p>
            </div>

            {/* Table 1: Cookies pròpies */}
            <div className="space-y-2">
              <h5 className="font-bold text-xs uppercase tracking-wider text-[#111215]">
                {t.privacyModal.ownCookiesTitle}
              </h5>
              <div className="overflow-x-auto rounded-xl border border-[#CBD2DC] bg-[#FFFFFF]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#E4E7EC] text-[#111215] border-b border-[#CBD2DC]">
                      <th className="p-2.5 font-bold">{t.privacyModal.tableHeaders.cookie}</th>
                      <th className="p-2.5 font-bold">{t.privacyModal.tableHeaders.purpose}</th>
                      <th className="p-2.5 font-bold">{t.privacyModal.tableHeaders.duration}</th>
                      <th className="p-2.5 font-bold">{t.privacyModal.tableHeaders.domain}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#CBD2DC]">
                    {t.privacyModal.ownCookiesRows.map((row) => (
                      <tr key={row.name}>
                        <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">{row.name}</td>
                        <td className="p-2.5">{row.purpose}</td>
                        <td className="p-2.5 whitespace-nowrap">{row.duration}</td>
                        <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 2: Cookies de tercers */}
            <div className="space-y-2">
              <h5 className="font-bold text-xs uppercase tracking-wider text-[#111215]">
                {t.privacyModal.thirdCookiesTitle}
              </h5>
              <div className="overflow-x-auto rounded-xl border border-[#CBD2DC] bg-[#FFFFFF]">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#E4E7EC] text-[#111215] border-b border-[#CBD2DC]">
                      <th className="p-2.5 font-bold">{t.privacyModal.tableHeaders.cookie}</th>
                      <th className="p-2.5 font-bold">{t.privacyModal.tableHeaders.purpose}</th>
                      <th className="p-2.5 font-bold">{t.privacyModal.tableHeaders.duration}</th>
                      <th className="p-2.5 font-bold">{t.privacyModal.tableHeaders.domain}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#CBD2DC]">
                    {t.privacyModal.thirdCookiesRows.map((row) => (
                      <tr key={row.name}>
                        <td className="p-2.5 font-mono font-semibold text-[#111215] whitespace-nowrap">{row.name}</td>
                        <td className="p-2.5">{row.purpose}</td>
                        <td className="p-2.5 whitespace-nowrap">{row.duration}</td>
                        <td className="p-2.5 font-mono whitespace-nowrap">www.preparadorsesportius.cat</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <p>
                <strong className="text-[#111215]">{t.privacyModal.note1Bold}</strong>{' '}
                {t.privacyModal.note1Text}
              </p>
              <p>
                <strong className="text-[#111215]">{t.privacyModal.note2Bold}</strong>{' '}
                {t.privacyModal.note2TextBefore}{' '}
                <a
                  href="https://www.zopim.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111215] font-semibold underline hover:text-[#E10600]"
                >
                  https://www.zopim.com/privacy
                </a>{' '}
                {t.privacyModal.note2TextAfter}
              </p>
              <p>
                <strong className="text-[#111215]">{t.privacyModal.note3Bold}</strong>{' '}
                {t.privacyModal.note3TextBefore}{' '}
                <a
                  href="https://www.addthis.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111215] font-semibold underline hover:text-[#E10600]"
                >
                  https://www.addthis.com/privacy
                </a>
                {t.privacyModal.note3TextAfter}
              </p>
              <p>
                <strong className="text-[#111215]">{t.privacyModal.note4Bold}</strong>{' '}
                {t.privacyModal.note4TextBefore}{' '}
                <a
                  href="https://twitter.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#111215] font-semibold underline hover:text-[#E10600]"
                >
                  https://twitter.com/privacy
                </a>
                {t.privacyModal.note4TextAfter}
              </p>
              <p>{t.privacyModal.browserIntro}</p>
            </div>

            {/* Browser Info Links */}
            <div className="p-4 bg-[#E4E7EC] border border-[#CBD2DC] rounded-xl space-y-1.5 text-xs">
              {t.privacyModal.browserLinks.map((b, idx) => (
                <p key={idx}>
                  {b.prefix}{' '}
                  <a
                    href={b.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline text-[#111215] hover:text-[#E10600]"
                  >
                    {b.linkText}
                  </a>.
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#E4E7EC] border-t border-[#CBD2DC] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-[#FFFFFF] bg-[#E10600] hover:bg-[#C40500] rounded-lg transition-colors cursor-pointer"
          >
            {t.privacyModal.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
