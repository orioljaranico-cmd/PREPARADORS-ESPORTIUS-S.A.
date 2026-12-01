import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  FileCheck2, 
  Building2, 
  AlertCircle,
  Copy,
  Check,
  Loader2,
  FileDown
} from 'lucide-react';
import { generateFormPdf } from '../utils/pdfGenerator';
import { TermsOfUseModal } from './TermsOfUseModal';
import { PrivacyConfidentialityModal } from './PrivacyConfidentialityModal';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvkajwbz';

interface Props {
  initialInquiryText?: string;
}

export const ContactSection: React.FC<Props> = ({ initialInquiryText = '' }) => {
  const [formData, setFormData] = useState({
    nom: '',
    empresa: '',
    correu: '',
    telefon: '',
    disciplina: 'Rally4',
    tipusConsulta: 'Comanda Accessoris FIA',
    consulta: initialInquiryText
  });

  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketId: string;
    date: string;
    nom: string;
    empresa: string;
    correu: string;
    telefon: string;
    disciplina: string;
    tipusConsulta: string;
    consulta: string;
  } | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  // Update inquiry if prop changes
  React.useEffect(() => {
    if (initialInquiryText) {
      setFormData(prev => ({
        ...prev,
        consulta: prev.consulta ? `${prev.consulta}\n\n${initialInquiryText}` : initialInquiryText
      }));
    }
  }, [initialInquiryText]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.nom || !formData.correu || !formData.consulta || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const randomTicket = `FIA-PE-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tipusFormulari: 'Formulari de Sol·licitud Operativa i Comandes',
          _subject: `[${randomTicket}] Nova consulta operativa de ${formData.nom}`,
          _replyto: formData.correu,
          ticketId: randomTicket,
          nom: formData.nom,
          empresa: formData.empresa || 'Particular / Pilot Privat',
          email: formData.correu,
          telefon: formData.telefon || 'No especificat',
          disciplina: formData.disciplina,
          tipusConsulta: formData.tipusConsulta,
          consulta: formData.consulta,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const errorMsg =
          data?.errors?.map((err: { message?: string }) => err.message).filter(Boolean).join(', ') ||
          "No s'ha pogut enviar el formulari. Torna-ho a provar en uns instants.";
        setSubmitError(errorMsg);
        return;
      }

      setSubmittedTicket({
        ticketId: randomTicket,
        date: new Date().toLocaleDateString('ca-ES', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        nom: formData.nom,
        empresa: formData.empresa || 'Particular / Pilot Privat',
        correu: formData.correu,
        telefon: formData.telefon || 'No especificat',
        disciplina: formData.disciplina,
        tipusConsulta: formData.tipusConsulta,
        consulta: formData.consulta
      });
    } catch {
      setSubmitError("Error de connexió en enviar la consulta. Comprova la teva connexió a internet i torna-ho a provar.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!submittedTicket || isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await generateFormPdf({
        title: 'Resguard de Sol·licitud Operativa i Comandes',
        subtitle: 'Comprovant oficial de recepció de consulta tècnica i material homologat FIA.',
        referenceCode: submittedTicket.ticketId,
        submittedAt: submittedTicket.date,
        formType: 'Contacte i Comandes',
        fields: [
          { label: 'Nom i Cognoms', value: submittedTicket.nom },
          { label: 'Empresa / Escuderia', value: submittedTicket.empresa },
          { label: 'Correu Electrònic', value: submittedTicket.correu },
          { label: 'Telèfon de Contacte', value: submittedTicket.telefon },
          { label: 'Categoria / Disciplina', value: submittedTicket.disciplina },
          { label: 'Objecte de la Petició', value: submittedTicket.tipusConsulta },
        ],
        messageLabel: 'Consulta Operativa Detallada',
        messageBody: submittedTicket.consulta,
        fileName: `PreparadorsEsportius_${submittedTicket.ticketId}.pdf`,
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("Carrer del Motorsport, Nau 14, Polígon Industrial Circuit de Catalunya, 08160 Montmeló (Barcelona)");
    setCopiedAddress(true);
    setTimeout(() => setCopiedAddress(false), 2000);
  };

  return (
    <section id="contacte" className="py-16 lg:py-20 bg-[#F4F5F7] text-[#111215] relative border-b border-[#CBD2DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E4E7EC] border border-[#CBD2DC] text-xs font-semibold text-[#E10600] mb-3">
            <Mail className="w-3.5 h-3.5" />
            <span>Atenció Directa a Equips i Pilots</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight text-[#111215] uppercase">
            Contacte & Serveis Operatius
          </h2>
          <p className="text-[#4B5563] text-sm sm:text-base mt-2">
            Posa't en contacte amb el nostre departament d'enginyeria per a comandes d'accessoris, consultes de reglamentació o preparació integral de xassís.
          </p>
        </div>

        {/* 2 Columns: Office Details + Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Office Details Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Headquarters Card */}
            <div className="bg-[#E4E7EC] p-6 rounded-2xl border border-[#CBD2DC] space-y-6">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#B45309] font-bold bg-[#F4F5F7] px-2 py-0.5 rounded border border-[#CBD2DC]">
                  Seu Central & Taller de Competició
                </span>
                <h3 className="text-xl font-bold font-heading text-[#111215] mt-2">
                  PreparadorsEsportius S.A.
                </h3>
                <p className="text-xs text-[#4B5563] mt-1">
                  Instal·lacions tècniques homologades per la FCA i RFEDA.
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 text-sm">
                <div className="p-2.5 bg-[#F4F5F7] border border-[#CBD2DC] rounded-xl text-[#E10600] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563] block mb-0.5">
                    Adreça Física d'Oficina i Taller
                  </span>
                  <p className="text-[#111215] leading-snug">
                    Carrer del Motorsport, Nau 14<br />
                    Polígon Industrial Circuit de Catalunya<br />
                    08160 Montmeló, Barcelona (Catalunya)
                  </p>
                  <button
                    onClick={handleCopyAddress}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#B45309] font-semibold hover:underline transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#B45309]" />
                        <span className="text-[#B45309]">Adreça copiada al porta-retalls</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copiar adreça completa</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phones */}
              <div className="flex items-start gap-3.5 text-sm pt-4 border-t border-[#CBD2DC]">
                <div className="p-2.5 bg-[#F4F5F7] border border-[#CBD2DC] rounded-xl text-[#B45309] shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563] block mb-0.5">
                    Telèfons d'Atenció Tècnica
                  </span>
                  <div className="space-y-1">
                    <p className="text-[#4B5563] font-mono text-xs sm:text-sm break-words">
                      Centraleta Oficina: <strong className="text-[#111215]">+34 938 456 789</strong>
                    </p>
                    <p className="text-[#E10600] font-mono text-xs flex items-start gap-1.5 font-medium">
                      <span>Urgències Parc d'Assistència: +34 670 123 456 (24h en cursa)</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5 text-sm pt-4 border-t border-[#CBD2DC]">
                <div className="p-2.5 bg-[#F4F5F7] border border-[#CBD2DC] rounded-xl text-[#B45309] shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563] block mb-0.5">
                    Correu Electrònic Corporatiu
                  </span>
                  <p className="text-[#111215] text-xs sm:text-sm font-mono break-all">
                    contacte@preparadorsesportius.cat
                  </p>
                  <p className="text-[#4B5563] text-xs font-mono mt-0.5 break-all">
                    homologacions@preparadorsesportius.cat
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 text-sm pt-4 border-t border-[#CBD2DC]">
                <div className="p-2.5 bg-[#F4F5F7] border border-[#CBD2DC] rounded-xl text-[#B45309] shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563] block mb-0.5">
                    Horari de Treball
                  </span>
                  <p className="text-[#111215] text-xs">
                    Dilluns a Divendres: <strong>08:00 - 19:30 h</strong> (ininterromput)
                  </p>
                  <p className="text-[#4B5563] text-xs mt-0.5">
                    Caps de setmana: Assistència a curses segons calendari oficial FCA/RFEDA/WRC.
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Map Preview Card */}
            <div className="p-4 bg-[#E4E7EC] rounded-2xl border border-[#CBD2DC]">
              <div className="flex items-center justify-between text-xs text-[#4B5563] mb-2">
                <span className="font-semibold text-[#111215] flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#B45309]" />
                  Localització Estratègica
                </span>
                <span className="text-[10px] font-mono font-bold text-[#B45309]">A 2 min del Circuit</span>
              </div>
              <div className="h-28 w-full rounded-xl bg-[#F4F5F7] border border-[#CBD2DC] flex items-center justify-center relative overflow-hidden text-center p-3">
                <div className="relative z-10 text-xs text-[#111215]">
                  <p className="font-mono text-[#B45309] font-bold">41°34'12.4"N 2°15'40.8"E</p>
                  <p className="text-[11px] text-[#4B5563] mt-0.5">Sector Motorsport Montmeló · Accés directe C-17 / AP-7</p>
                </div>
              </div>
            </div>

          </div>

          {/* Form Column (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-[#E4E7EC] p-6 sm:p-8 rounded-2xl border border-[#CBD2DC]">
              
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <FileCheck2 className="w-5 h-5 text-[#E10600]" />
                  <h3 className="text-xl font-bold font-heading text-[#111215]">
                    Formulari de Sol·licitud Operativa & Comandes
                  </h3>
                </div>
                <p className="text-xs text-[#4B5563]">
                  Emplena les dades per a rebre resposta de l'enginyer responsable en un màxim de 24 hores laborables.
                </p>
              </div>

              {submittedTicket ? (
                /* Success Ticket State */
                <div className="p-6 rounded-xl bg-[#F4F5F7] border border-[#CBD2DC] space-y-4 animate-in fade-in">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-[#FFD100] text-[#111215] rounded-xl">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#111215] bg-[#FFD100] px-2 py-0.5 rounded font-bold">
                        Petició Registrada amb Èxit
                      </span>
                      <h4 className="text-lg font-bold text-[#111215] font-heading mt-1">
                        Gràcies, {submittedTicket.nom}!
                      </h4>
                    </div>
                  </div>

                  <div className="p-4 bg-[#FFFFFF] rounded-lg border border-[#CBD2DC] space-y-2 text-xs font-mono">
                    <div className="flex justify-between border-b border-[#CBD2DC] pb-2">
                      <span className="text-[#4B5563]">Codi de Tiquet Tècnic:</span>
                      <span className="text-[#E10600] font-bold">{submittedTicket.ticketId}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#CBD2DC] pb-2">
                      <span className="text-[#4B5563]">Data de Registre:</span>
                      <span className="text-[#111215]">{submittedTicket.date}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#CBD2DC] pb-2">
                      <span className="text-[#4B5563]">Equip / Escuderia:</span>
                      <span className="text-[#111215]">{submittedTicket.empresa}</span>
                    </div>
                    <div className="pt-1">
                      <span className="text-[#4B5563] block mb-1">Resum Consulta Operativa:</span>
                      <p className="text-[#111215] font-sans italic bg-[#F4F5F7] p-2.5 rounded border border-[#CBD2DC]">
                        "{submittedTicket.consulta}"
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#4B5563]">
                    La vostra petició s'ha enviat correctament al nostre equip tècnic. Un enginyer homologador es posarà en contacte per a coordinar els detalls.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleDownloadPdf}
                      disabled={isGeneratingPdf}
                      className="px-4 py-2.5 bg-[#FFD100] hover:bg-[#E6BC00] disabled:opacity-60 text-[#111215] text-xs font-bold uppercase tracking-wider rounded-lg transition-colors cursor-pointer inline-flex items-center gap-2"
                    >
                      {isGeneratingPdf ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Generant PDF...</span>
                        </>
                      ) : (
                        <>
                          <FileDown className="w-4 h-4" />
                          <span>Descarregar Resguard PDF</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedTicket(null);
                        setSubmitError(null);
                        setFormData({
                          nom: '',
                          empresa: '',
                          correu: '',
                          telefon: '',
                          disciplina: 'Rally4',
                          tipusConsulta: 'Comanda Accessoris FIA',
                          consulta: ''
                        });
                      }}
                      className="px-4 py-2.5 bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      Enviar una altra consulta
                    </button>
                  </div>
                </div>
              ) : (
                /* Real Form with requested fields: nom, empresa, correu, consulta operativa */
                <form
                  action={FORMSPREE_ENDPOINT}
                  method="POST"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                >
                  
                  {/* Row 1: Nom & Empresa */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                        Nom i Cognoms <span className="text-[#E10600]">*</span>
                      </label>
                      <input
                        type="text"
                        name="nom"
                        required
                        placeholder="Ex: Jordi Solà i Roca"
                        value={formData.nom}
                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                        Empresa / Escuderia / Equip <span className="text-[#E10600]">*</span>
                      </label>
                      <input
                        type="text"
                        name="empresa"
                        required
                        placeholder="Ex: Escuderia Osona / RallyTeam BCN"
                        value={formData.empresa}
                        onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 2: Correu & Telèfon */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                        Correu Electrònic <span className="text-[#E10600]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="equip@motorsport.cat"
                        value={formData.correu}
                        onChange={(e) => setFormData({ ...formData, correu: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                        Telèfon de Contacte
                      </label>
                      <input
                        type="tel"
                        name="telefon"
                        placeholder="+34 600 000 000"
                        value={formData.telefon}
                        onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 3: Disciplina & Tipus Consulta */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                        Categoria / Disciplina
                      </label>
                      <select
                        name="disciplina"
                        value={formData.disciplina}
                        onChange={(e) => setFormData({ ...formData, disciplina: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3 py-2.5 text-xs text-[#111215] focus:outline-none transition-colors"
                      >
                        <option value="Rally2">Rally2 / R5 (FIA WRC2)</option>
                        <option value="Rally4">Rally4 (Campionat de Catalunya / ERC)</option>
                        <option value="Rally5">Rally5 (Copes de Promoció)</option>
                        <option value="Grup N / A">Grup N / Grup A / N5</option>
                        <option value="Historics">Històrics Pre-90 / Pre-2000</option>
                        <option value="Regularitat">Regularitat Sport</option>
                        <option value="Altres">Muntanya / Circuits / Tot Terreny</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                        Objecte de la Petició
                      </label>
                      <select
                        name="tipusConsulta"
                        value={formData.tipusConsulta}
                        onChange={(e) => setFormData({ ...formData, tipusConsulta: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3 py-2.5 text-xs text-[#111215] focus:outline-none transition-colors"
                      >
                        <option value="Comanda Accessoris FIA">Comanda d'Accessoris Homologats FIA</option>
                        <option value="Assessorament Tècnic">Assessorament Tècnic Personalitzat</option>
                        <option value="Reprogramació ECU Banc 4x4">Reprogramació de Centraleta ECU a Banc 4x4 (Stage 1 / Stage 2)</option>
                        <option value="Fabricació Arc Annex J">Fabricació d'Arc de Seguretat (Annex J)</option>
                        <option value="Passaport Tècnic">Tramitació de Passaport Tècnic FCA/RFEDA</option>
                        <option value="Banc de Potència">Reserva de Banc de Potència 4x4</option>
                        <option value="Assistència a Ral·li">Servei d'Assistència Mecànica a Cursa</option>
                      </select>
                    </div>
                  </div>

                  {/* Field: Consulta Operativa */}
                  <div>
                    <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                      Consulta Operativa Detallada <span className="text-[#E10600]">*</span>
                    </label>
                    <textarea
                      name="consulta"
                      required
                      rows={4}
                      placeholder="Indica aquí les característiques del vehicle, calendari de curses previst, referències d'homologació necessàries o qualsevol dubte tècnic per al nostre equip..."
                      value={formData.consulta}
                      onChange={(e) => setFormData({ ...formData, consulta: e.target.value })}
                      className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl p-3.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  {/* Privacy check notice */}
                  <div className="flex items-start gap-2 pt-1 text-[11px] text-[#4B5563]">
                    <input
                      type="checkbox"
                      id="acceptPolicy"
                      name="acceptPolicy"
                      defaultChecked
                      required
                      className="mt-0.5 rounded bg-[#FFFFFF] border-[#CBD2DC] accent-[#E10600]"
                    />
                    <div>
                      <label htmlFor="acceptPolicy" className="cursor-pointer">
                        He llegit les{' '}
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsTermsModalOpen(true)}
                        className="font-bold underline text-[#111215] hover:text-[#E10600] transition-colors cursor-pointer"
                      >
                        Condicions d&apos;Ús
                      </button>
                      <label htmlFor="acceptPolicy" className="cursor-pointer">
                        {' '}i les condicions de{' '}
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsPrivacyModalOpen(true)}
                        className="font-bold underline text-[#111215] hover:text-[#E10600] transition-colors cursor-pointer"
                      >
                        Privacitat/Confidencialitat
                      </button>
                      <label htmlFor="acceptPolicy" className="cursor-pointer">
                        {' '}i les accepto.
                      </label>
                    </div>
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-[#F4F5F7] border border-[#E10600] text-xs text-[#111215] flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 rounded-xl bg-[#E10600] hover:bg-[#C40500] disabled:opacity-60 disabled:cursor-not-allowed text-[#FFFFFF] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Enviant Consulta...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Enviar Consulta Operativa a l'Equip Tècnic</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>

      <TermsOfUseModal
        isOpen={isTermsModalOpen}
        onClose={() => setIsTermsModalOpen(false)}
      />
      <PrivacyConfidentialityModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      />
    </section>
  );
};
