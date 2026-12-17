import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { FlagIcon, LANGUAGES } from '../i18n/FlagIcons';
import { useLanguage } from '../i18n/LanguageContext';

export const LanguageSelector: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const currentLanguage = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={t.navbar.languageAria}
        title={t.navbar.languageAria}
        className={`h-10 px-2 sm:px-3 rounded-md border transition-colors cursor-pointer inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${
          isOpen
            ? 'bg-[#FFFFFF] border-[#E10600] text-[#111215]'
            : 'bg-[#F4F5F7] hover:bg-[#E4E7EC] border-[#CBD2DC] text-[#111215]'
        }`}
      >
        <FlagIcon code={currentLanguage.code} className="w-4 h-3 sm:w-5 sm:h-3.5" />
        <span className="hidden sm:inline">{currentLanguage.name}</span>
        <span className="inline sm:hidden font-mono text-[10px]">{currentLanguage.shortName}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-[#4B5563] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#E10600]' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="listbox"
          aria-label={t.navbar.languageAria}
          className="absolute right-0 top-full mt-2 z-50 min-w-[168px] bg-[#FFFFFF] border border-[#CBD2DC] rounded-xl shadow-xl overflow-hidden divide-y divide-[#E4E7EC]"
        >
          {LANGUAGES.map((item) => {
            const isSelected = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  setLang(item.code);
                  setIsOpen(false);
                }}
                className={`w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2.5 text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#E10600] text-[#FFFFFF] font-semibold'
                    : 'text-[#111215] hover:bg-[#F4F5F7]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <FlagIcon code={item.code} className="w-5 h-3.5" />
                  <span>{item.name}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
