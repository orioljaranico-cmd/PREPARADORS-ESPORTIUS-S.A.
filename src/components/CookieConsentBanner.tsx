import React, { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

const COOKIE_STORAGE_KEY = 'pe_cookie_consent_v1';

type ConsentChoice = 'accepted' | 'essential' | 'rejected';

interface Props {
  onOpenCookiePolicy: () => void;
}

export const CookieConsentBanner: React.FC<Props> = ({ onOpenCookiePolicy }) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!saved) {
        setIsVisible(true);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  const handleChoice = (choice: ConsentChoice) => {
    try {
      window.localStorage.setItem(COOKIE_STORAGE_KEY, choice);
    } catch {
      // Ignore storage write errors in restricted environments
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-label="Avís d'acceptació de cookies"
      className="fixed bottom-4 left-4 right-4 z-40 max-w-5xl mx-auto bg-[#FFFFFF] border border-[#CBD2DC] rounded-xl shadow-2xl p-4 sm:p-5 text-[#111215]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-[#E4E7EC] border border-[#CBD2DC] rounded-lg shrink-0 mt-0.5">
            <Cookie className="w-5 h-5 text-[#B45309]" />
          </div>
          <div className="space-y-1">
            <h3 className="font-heading font-bold text-sm sm:text-base text-[#111215]">
              Avís d&apos;acceptació de cookies
            </h3>
            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
              Aquest lloc web utilitza cookies tècniques i d&apos;emmagatzematge local per conservar la cistella de pressupost i millorar l&apos;experiència de navegació. Pots acceptar-les o consultar la nostra{' '}
              <button
                type="button"
                onClick={onOpenCookiePolicy}
                className="text-[#111215] font-semibold underline decoration-[#CBD2DC] hover:text-[#E10600] transition-colors cursor-pointer"
              >
                Política de Cookies
              </button>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="px-3.5 py-2 rounded-lg bg-[#F4F5F7] hover:bg-[#E4E7EC] border border-[#CBD2DC] text-xs font-semibold text-[#4B5563] hover:text-[#111215] transition-colors cursor-pointer whitespace-nowrap"
          >
            Rebutjar
          </button>
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="px-3.5 py-2 rounded-lg bg-[#E4E7EC] hover:bg-[#D5DAE2] border border-[#CBD2DC] text-xs font-semibold text-[#111215] transition-colors cursor-pointer whitespace-nowrap"
          >
            Només essencials
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="px-4 py-2 rounded-lg bg-[#E10600] hover:bg-[#C40500] text-xs font-bold text-[#FFFFFF] uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap"
          >
            Acceptar cookies
          </button>
        </div>
      </div>
    </div>
  );
};
