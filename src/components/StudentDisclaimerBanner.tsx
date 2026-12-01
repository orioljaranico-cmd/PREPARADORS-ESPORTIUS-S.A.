import React from 'react';
import { GraduationCap, AlertCircle, X } from 'lucide-react';

interface Props {
  onDismiss?: () => void;
}

export const StudentDisclaimerBanner: React.FC<Props> = ({ onDismiss }) => {
  const [visible, setVisible] = React.useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#1C1E24] border-b border-[#2A2D36] text-[#F4F5F7] px-4 py-1.5 text-xs font-medium relative z-50 transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E10600] text-[#F4F5F7] font-bold text-[10px]">
            <GraduationCap className="w-3 h-3" />
          </span>
          <p className="leading-snug text-[#9CA3AF] text-xs">
            <strong className="text-[#FFD100] font-bold uppercase tracking-wider text-[10px] bg-[#111215] px-1.5 py-0.5 rounded border border-[#FFD100] mr-1.5">
              Projecte Acadèmic Estudiantil
            </strong>
            Aquesta plataforma web és una <span className="text-[#F4F5F7] font-semibold underline decoration-[#FFD100]">simulació fictícia de prova</span> generada en l'àmbit d'aprenentatge universitari/estudiantil. No té activitat mercantil real.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-1 text-[11px] text-[#9CA3AF]">
            <AlertCircle className="w-3 h-3 text-[#FFD100]" />
            PreparadorsEsportius S.A. (Fictícia)
          </span>
          <button
            onClick={() => {
              setVisible(false);
              if (onDismiss) onDismiss();
            }}
            className="text-[#9CA3AF] hover:text-[#F4F5F7] transition-colors p-1 rounded-md hover:bg-[#111215] cursor-pointer"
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
