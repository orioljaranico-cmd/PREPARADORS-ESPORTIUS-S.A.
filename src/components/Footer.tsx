import React from 'react';
import { 
  Flame, 
  ShieldCheck, 
  MapPin, 
  Phone, 
  Mail, 
  AlertCircle, 
  Award, 
  ChevronRight, 
  FileText, 
  ExternalLink,
  Shield,
  Send,
  Loader2,
  FileDown
} from 'lucide-react';
import { LegalModalType } from './LegalModals';
import { generateFormPdf } from '../utils/pdfGenerator';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvkajwbz';

interface Props {
  onOpenLegal: (type: LegalModalType) => void;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<Props> = ({ onOpenLegal, onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [subscribedData, setSubscribedData] = React.useState<{
    refCode: string;
    date: string;
    email: string;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const handleNewsletterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!newsletterEmail || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setSubscribedData(null);

    const refCode = `BUL-FIA-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tipusFormulari: 'Butlletins Tècnics FIA (Newsletter)',
          _subject: `[${refCode}] Nova subscripció als Butlletins Tècnics FIA: ${newsletterEmail}`,
          _replyto: newsletterEmail,
          referencia: refCode,
          email: newsletterEmail,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const errorMsg =
          data?.errors?.map((err: { message?: string }) => err.message).filter(Boolean).join(', ') ||
          "No s'ha pogut completar la subscripció. Torna-ho a provar.";
        setSubmitError(errorMsg);
        return;
      }

      setSubscribedData({
        refCode,
        date: new Date().toLocaleDateString('ca-ES', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        email: newsletterEmail,
      });
      setNewsletterEmail('');
    } catch {
      setSubmitError('Error de connexió en enviar la subscripció.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadNewsletterPdf = async () => {
    if (!subscribedData || isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await generateFormPdf({
        title: 'Comprovant de Subscripció als Butlletins Tècnics FIA',
        subtitle: "Confirmació d'alta al servei d'alertes d'homologació i reglamentació de ral·li.",
        referenceCode: subscribedData.refCode,
        submittedAt: subscribedData.date,
        formType: 'Butlletins Tècnics FIA',
        fields: [
          { label: 'Correu Subscrit', value: subscribedData.email },
          { label: 'Estat', value: 'Actiu - Alertes FIA i Reglamentació 2026/2027' },
        ],
        messageLabel: 'Informació del Servei',
        messageBody:
          "Rebràs notificacions tècniques sobre actualitzacions d'homologació FIA, caducitats d'equipament de seguretat i novetats reglamentàries de ral·lis.",
        fileName: `PreparadorsEsportius_${subscribedData.refCode}.pdf`,
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  return (
    <footer className="bg-[#E4E7EC] text-[#4B5563] border-t border-[#CBD2DC] relative">
      
      {/* Top Banner: Mandatory Student Educational Disclosure */}
      <div className="bg-[#F4F5F7] border-b border-[#CBD2DC] py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-[#E10600] text-[#FFFFFF] rounded-lg shrink-0">
              <AlertCircle className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs sm:text-sm font-semibold text-[#111215]">
                Avís d'Àmbit Estudiantil & Projecte Acadèmic
              </p>
              <p className="text-[11px] text-[#4B5563]">
                Aquesta és una web de prova fictícia generada exclusivament per a finalitats d'aprenentatge i avaluació acadèmica en desenvolupament frontend (React + Tailwind CSS).
              </p>
            </div>
          </div>
          <button
            onClick={() => onOpenLegal('estudiantil')}
            className="px-3.5 py-1.5 rounded-lg bg-[#E4E7EC] hover:bg-[#D5DAE2] text-xs font-semibold text-[#111215] border border-[#CBD2DC] transition-colors shrink-0 cursor-pointer"
          >
            Veure Declaració Acadèmica
          </button>
        </div>
      </div>

      {/* Main Footer Links & Information */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Brand & Identity (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="h-20 w-24 shrink-0 flex items-center justify-center">
                <img
                  src="/assets/aistudio/logo_final_nobg.png"
                  alt="PreparadorsEsportius.cat"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-heading font-black text-xl tracking-tight text-[#111215] uppercase">
                  Preparadors<span className="text-[#E10600]">Esportius</span>
                </span>
                <span className="text-[10px] font-mono text-[#B45309] block font-semibold">
                  S.A. · Motorsport & FIA Homologation
                </span>
              </div>
            </div>

            <p className="text-xs text-[#4B5563] leading-relaxed">
              Especialistes en la distribució d'accessoris homologats per la FIA, construcció d'arcs de seguretat sota l'Annex J de l'Art. 253 i posada a punt en banc de potència 4x4 per a vehicles de competició de ral·li.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono bg-[#F4F5F7] border border-[#CBD2DC] px-2 py-1 rounded text-[#B45309] font-semibold">
                FIA APPROVED
              </span>
              <span className="text-[10px] font-mono bg-[#F4F5F7] border border-[#CBD2DC] px-2 py-1 rounded text-[#4B5563]">
                RFEDA / FCA
              </span>
              <span className="text-[10px] font-mono bg-[#F4F5F7] border border-[#CBD2DC] px-2 py-1 rounded text-[#111215] font-semibold">
                ISO 9001 TÈCNIC
              </span>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111215] font-heading">
              Seccions Web
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'inici', path: '/inici', label: 'Inici' },
                { id: 'cataleg', path: '/cataleg', label: 'Catàleg' },
                { id: 'quisom', path: '/quisom', label: 'Qui Som' },
                { id: 'blog', path: '/blog', label: 'Blog & Butlletins' },
                { id: 'contacte', path: '/contacte', label: 'Contacte i Taller' },
              ].map((item) => (
                <li key={item.id}>
                  <a
                    href={item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="hover:text-[#111215] transition-colors flex items-center gap-1.5 text-[#4B5563] hover:translate-x-0.5 transform duration-150"
                  >
                    <ChevronRight className="w-3 h-3 text-[#E10600]" /> {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Recap (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111215] font-heading">
              Oficina i Atenció
            </h4>
            <div className="space-y-2.5 text-xs text-[#4B5563]">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                <span>Carrer del Motorsport 14, 08160 Montmeló (Barcelona)</span>
              </p>
              <p className="flex items-center gap-2 font-mono text-[#111215]">
                <Phone className="w-4 h-4 text-[#B45309] shrink-0" />
                <span>+34 938 456 789</span>
              </p>
              <p className="flex items-start gap-2 font-mono min-w-0">
                <Mail className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <span className="break-all">contacte@preparadorsesportius.cat</span>
              </p>
              <p className="text-[11px] text-[#4B5563] pt-1 border-t border-[#CBD2DC]">
                Horari: Dl a Dv 08:00 - 19:30 h
              </p>
            </div>
          </div>

          {/* Column 4: Newsletter & Bulletins (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111215] font-heading">
              Butlletins Tècnics FIA
            </h4>
            <p className="text-xs text-[#4B5563]">
              Rep alertes immediates sobre canvis d'homologació, caducitat de baquets i novetats de reglament de ral·li.
            </p>

            <form
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleNewsletterSubmit}
              className="space-y-2"
            >
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="el-teu-correu@escuderia.cat"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-lg px-3 py-2 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2 bg-[#E10600] hover:bg-[#C40500] disabled:opacity-60 disabled:cursor-not-allowed text-[#FFFFFF] rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 text-[#FFFFFF] animate-spin" />
                    <span>Enviant...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5 text-[#FFFFFF]" />
                    <span>Subscriure's a Novetats Tècniques</span>
                  </>
                )}
              </button>
            </form>

            {submitError && (
              <p className="text-[11px] text-[#E10600] font-mono">
                {submitError}
              </p>
            )}

            {subscribedData && (
              <div className="p-2.5 rounded-lg bg-[#F4F5F7] border border-[#CBD2DC] space-y-2">
                <p className="text-[11px] text-[#B45309] font-mono font-semibold">
                  ✓ Sol·licitud enviada! Ref: {subscribedData.refCode}
                </p>
                <button
                  type="button"
                  onClick={handleDownloadNewsletterPdf}
                  disabled={isGeneratingPdf}
                  className="w-full py-1.5 px-2.5 bg-[#FFD100] hover:bg-[#E6BC00] disabled:opacity-60 text-[#111215] rounded text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {isGeneratingPdf ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Generant PDF...</span>
                    </>
                  ) : (
                    <>
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Descarregar Resguard PDF</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Fictional Legal Links Row & Bottom Disclaimer */}
        <div className="mt-12 pt-8 border-t border-[#CBD2DC] flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#4B5563]">
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <button
              onClick={() => onOpenLegal('avis-legal')}
              className="hover:text-[#111215] underline decoration-[#CBD2DC] transition-colors cursor-pointer"
            >
              Avís Legal (Fictici)
            </button>
            <span>·</span>
            <button
              onClick={() => onOpenLegal('privacitat')}
              className="hover:text-[#111215] underline decoration-[#CBD2DC] transition-colors cursor-pointer"
            >
              Política de Privacitat
            </button>
            <span>·</span>
            <button
              onClick={() => onOpenLegal('cookies')}
              className="hover:text-[#111215] underline decoration-[#CBD2DC] transition-colors cursor-pointer"
            >
              Política de Cookies
            </button>
            <span>·</span>
            <button
              onClick={() => onOpenLegal('estudiantil')}
              className="text-[#B45309] hover:underline font-semibold transition-colors cursor-pointer"
            >
              Avís Estudiantil
            </button>
          </div>

          <div className="text-center md:text-right font-mono text-[11px] text-[#4B5563]">
            © 2026 PreparadorsEsportius S.A. — Web de prova per a projecte acadèmic estudiantil.
          </div>
        </div>

      </div>
    </footer>
  );
};
