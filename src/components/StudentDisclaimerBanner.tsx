import React from 'react';
import { AlertCircle, X } from 'lucide-react';

interface Props {
  onDismiss?: () => void;
}

export const StudentDisclaimerBanner: React.FC<Props> = ({ onDismiss }) => {
  const [visible, setVisible] = React.useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#E4E7EC] border-b border-[#CBD2DC] text-[#111215] px-4 py-1.5 text-xs relative z-50 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center">
          <p className="leading-snug text-[#4B5563] text-xs font-normal">
            <strong className="font-bold text-[#111215] mr-1.5">
              Projecte Acadèmic Estudiantil
            </strong>
            Aquesta plataforma web és una <span className="text-[#111215] underline decoration-[#B45309]">simulació fictícia de prova</span> generada en l'àmbit d'aprenentatge universitari/estudiantil. No té activitat mercantil real.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-1 text-[11px] text-[#4B5563]">
            <AlertCircle className="w-3 h-3 text-[#B45309]" />
            PreparadorsEsportius S.A. (Fictícia)
          </span>
          <button
            onClick={() => {
              setVisible(false);
              if (onDismiss) onDismiss();
            }}
            className="text-[#4B5563] hover:text-[#111215] transition-colors p-1 rounded-md hover:bg-[#D5DAE2] cursor-pointer"
            title="Tancar avís"
            aria-label="Tancar avís acadèmic"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
