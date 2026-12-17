import React from 'react';
import { AlertCircle, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface Props {
  onDismiss?: () => void;
}

export const StudentDisclaimerBanner: React.FC<Props> = ({ onDismiss }) => {
  const { t } = useLanguage();
  const [visible, setVisible] = React.useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#E4E7EC] border-b border-[#CBD2DC] text-[#111215] px-4 py-1.5 text-xs relative z-50 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center">
          <p className="leading-snug text-[#4B5563] text-xs font-normal">
            <strong className="font-bold text-[#111215] mr-1.5">
              {t.disclaimerBanner.badge}
            </strong>
            {t.disclaimerBanner.beforeHighlight}{' '}
            <span className="text-[#111215] underline decoration-[#B45309]">
              {t.disclaimerBanner.highlight}
            </span>{' '}
            {t.disclaimerBanner.afterHighlight}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-1 text-[11px] text-[#4B5563]">
            <AlertCircle className="w-3 h-3 text-[#B45309]" />
            {t.disclaimerBanner.companyTag}
          </span>
          <button
            onClick={() => {
              setVisible(false);
              if (onDismiss) onDismiss();
            }}
            className="text-[#4B5563] hover:text-[#111215] transition-colors p-1 rounded-md hover:bg-[#D5DAE2] cursor-pointer"
            title={t.disclaimerBanner.closeTitle}
            aria-label={t.disclaimerBanner.closeAria}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
