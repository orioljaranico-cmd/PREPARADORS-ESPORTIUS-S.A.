import React from 'react';

export type LanguageCode = 'ca' | 'es' | 'fr' | 'en';

export interface LanguageOption {
  code: LanguageCode;
  name: string;
  shortName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'ca', name: 'Català', shortName: 'CAT' },
  { code: 'es', name: 'Castellano', shortName: 'ESP' },
  { code: 'fr', name: 'Français', shortName: 'FRA' },
  { code: 'en', name: 'English', shortName: 'ENG' },
];

export const FlagIcon: React.FC<{ code: LanguageCode; className?: string }> = ({
  code,
  className = 'w-5 h-3.5',
}) => {
  switch (code) {
    case 'ca':
      // Senyera (4 red stripes on yellow background)
      return (
        <svg
          viewBox="0 0 27 18"
          className={`${className} rounded-[2px] border border-[#CBD2DC] shrink-0`}
          aria-hidden="true"
        >
          <rect width="27" height="18" fill="#FCDD09" />
          <rect y="2" width="27" height="2" fill="#DA121A" />
          <rect y="6" width="27" height="2" fill="#DA121A" />
          <rect y="10" width="27" height="2" fill="#DA121A" />
          <rect y="14" width="27" height="2" fill="#DA121A" />
        </svg>
      );
    case 'es':
      // Spanish flag
      return (
        <svg
          viewBox="0 0 27 18"
          className={`${className} rounded-[2px] border border-[#CBD2DC] shrink-0`}
          aria-hidden="true"
        >
          <rect width="27" height="18" fill="#AA151B" />
          <rect y="4.5" width="27" height="9" fill="#F1BF00" />
          <rect x="5" y="6.5" width="3" height="5" rx="0.8" fill="#AA151B" />
        </svg>
      );
    case 'fr':
      // French tricolore
      return (
        <svg
          viewBox="0 0 27 18"
          className={`${className} rounded-[2px] border border-[#CBD2DC] shrink-0`}
          aria-hidden="true"
        >
          <rect width="9" height="18" fill="#002395" />
          <rect x="9" width="9" height="18" fill="#FFFFFF" />
          <rect x="18" width="9" height="18" fill="#ED2939" />
        </svg>
      );
    case 'en':
      // Union Jack (UK)
      return (
        <svg
          viewBox="0 0 27 18"
          className={`${className} rounded-[2px] border border-[#CBD2DC] shrink-0`}
          aria-hidden="true"
        >
          <rect width="27" height="18" fill="#012169" />
          <path d="M0,0 L27,18 M27,0 L0,18" stroke="#FFFFFF" strokeWidth="3.6" />
          <path d="M0,0 L27,18 M27,0 L0,18" stroke="#C8102E" strokeWidth="2" />
          <path d="M13.5,0 V18 M0,9 H27" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M13.5,0 V18 M0,9 H27" stroke="#C8102E" strokeWidth="3.6" />
        </svg>
      );
  }
};
