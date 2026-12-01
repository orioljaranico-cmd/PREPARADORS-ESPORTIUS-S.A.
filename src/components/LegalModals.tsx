import React from 'react';
import { X, Shield, FileText, Cookie, GraduationCap } from 'lucide-react';

export type LegalModalType = 'avis-legal' | 'privacitat' | 'cookies' | 'estudiantil' | null;

interface Props {
  type: LegalModalType;
  onClose: () => void;
}

export const LegalModals: React.FC<Props> = ({ type, onClose }) => {
  if (!type) return null;

  const contentMap: Record<NonNullable<LegalModalType>, { title: string; icon: React.ReactNode; body: React.ReactNode }> = {
    'estudiantil': {
      title: "Declaració de Projecte Acadèmic Estudiantil",
      icon: <GraduationCap className="w-6 h-6 text-[#E10600]" />,
      body: (
        <div className="space-y-4 text-sm text-[#9CA3AF] leading-relaxed">
          <div className="p-4 bg-[#111215] border border-[#E10600] rounded-xl text-[#F4F5F7]">
            <h4 className="font-bold text-base text-[#FFD100] mb-1">Avís d'Ús Estrictament Acadèmic</h4>
            <p className="text-[#9CA3AF]">
              Aquest lloc web correspon a un exercici pràctic desenvolupat dins l'àmbit formatiu i estudiantil de desenvolupament frontend amb tecnologies React i Tailwind CSS.
            </p>
          </div>
          <p>
            <strong className="text-[#F4F5F7]">PreparadorsEsportius S.A.</strong> és una marca fictícia creada únicament per a simular un entorn corporatiu i d'e-commerce tècnic de motorsport i accessoris de ral·li homologats per la FIA.
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#9CA3AF]">
            <li>No s'efectuen transaccions monetàries reals ni comandes vinculants.</li>
            <li>Els preus, referències i fitxes són purament il·lustratius basats en normatives públiques esportives.</li>
            <li>No es recull ni es comercialitza informació personal a tercers amb finalitats publicitàries.</li>
            <li>Els logotips i mencions a la FIA (Fédération Internationale de l'Automobile), RFEDA o FCA es fan com a referència esportiva contextual de caràcter educatiu.</li>
          </ul>
        </div>
      )
    },
    'avis-legal': {
      title: "Avís Legal Fictici (Entorn Acadèmic)",
      icon: <FileText className="w-6 h-6 text-[#FFD100]" />,
      body: (
        <div className="space-y-3 text-sm text-[#9CA3AF] leading-relaxed">
          <p>
            En compliment de l'article 10 de la Llei 34/2002, de serveis de la societat de la informació i comerç electrònic (LSSI), s'informa que aquest portal web és una demostració d'aprenentatge.
          </p>
          <div className="bg-[#111215] p-3 rounded-lg border border-[#2A2D36] font-mono text-xs text-[#9CA3AF] space-y-1">
            <p><strong className="text-[#F4F5F7]">Raó Social:</strong> PreparadorsEsportius S.A. (Fictícia)</p>
            <p><strong className="text-[#F4F5F7]">NIF / CIF:</strong> A-08998877 (Exemple acadèmic)</p>
            <p><strong className="text-[#F4F5F7]">Domicili Social:</strong> Carrer del Motorsport 14, 08160 Montmeló (Barcelona)</p>
            <p><strong className="text-[#F4F5F7]">Contacte:</strong> contacte@preparadorsesportius.cat</p>
          </div>
          <p className="text-xs text-[#9CA3AF]">
            La propietat intel·lectual dels dissenys i la programació pertany a l'estudiant i creador del projecte. Les imatges s'utilitzen amb finalitats formatives.
          </p>
        </div>
      )
    },
    'privacitat': {
      title: "Política de Privacitat Fictícia",
      icon: <Shield className="w-6 h-6 text-[#FFD100]" />,
      body: (
        <div className="space-y-3 text-sm text-[#9CA3AF] leading-relaxed">
          <p>
            D'acord amb el Reglament General de Protecció de Dades (RGPD UE 2016/679) i la LOPDGDD 3/2018:
          </p>
          <p>
            Les dades introduïdes en els formularis de contacte i configurador de pressupost es processen localment al navegador com a simulació funcional i no s'emmagatzemen en bases de dades permanents amb finalitats de venda.
          </p>
          <p className="text-xs text-[#9CA3AF]">
            Podeu exercir qualsevol dret d'accés, rectificació o cancel·lació enviant una petició simulada a través del nostre formulari de contacte.
          </p>
        </div>
      )
    },
    'cookies': {
      title: "Política de Cookies",
      icon: <Cookie className="w-6 h-6 text-[#FFD100]" />,
      body: (
        <div className="space-y-3 text-sm text-[#9CA3AF] leading-relaxed">
          <p>
            Aquest lloc web utilitza exclusivament cookies tècniques i d'emmagatzematge local (LocalStorage) estrictament necessàries per a mantenir la selecció del carretó de pressupost i les preferències d'interfície.
          </p>
          <p className="text-xs text-[#9CA3AF]">
            No s'utilitzen cookies de seguiment de tercers, publicitat comportamental ni perfilat comercial. Podeu esborrar l'estat en qualsevol moment netejant la memòria cau del vostre navegador.
          </p>
        </div>
      )
    }
  };

  const current = contentMap[type];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 flex items-center justify-center p-4">
      <div 
        className="relative w-full max-w-2xl bg-[#1C1E24] border border-[#2A2D36] rounded-2xl shadow-2xl overflow-hidden transition-colors text-[#F4F5F7]"
        role="dialog"
      >
        <div className="h-1.5 w-full bg-[#E10600]" />
        <div className="px-6 py-5 border-b border-[#2A2D36] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#111215] rounded-lg border border-[#2A2D36]">
              {current.icon}
            </div>
            <h3 className="text-lg font-bold font-heading text-[#F4F5F7]">
              {current.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#9CA3AF] hover:text-[#F4F5F7] rounded-lg hover:bg-[#111215] transition-colors cursor-pointer"
            aria-label="Tancar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {current.body}
        </div>

        <div className="px-6 py-4 bg-[#111215] border-t border-[#2A2D36] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-semibold text-[#F4F5F7] bg-[#E10600] hover:bg-[#C40500] rounded-lg transition-colors cursor-pointer"
          >
            D'acord, tancar
          </button>
        </div>
      </div>
    </div>
  );
};
