import React, { useState } from 'react';
import {
  X,
  Wrench,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  FileDown
} from 'lucide-react';
import { generateFormPdf } from '../utils/pdfGenerator';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvkajwbz';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AssessoramentModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    nom: '',
    correu: '',
    telefon: '',
    vehicle: '',
    disciplina: 'Rally4',
    area: 'Preparació Integral / Xassís',
    missatge: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    refCode: string;
    date: string;
    nom: string;
    correu: string;
    telefon: string;
    vehicle: string;
    disciplina: string;
    area: string;
    missatge: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.nom || !formData.correu || !formData.missatge || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const refCode = `ASS-FIA-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tipusFormulari: 'Assessorament Tècnic Personalitzat',
          _subject: `[${refCode}] Sol·licitud d'Assessorament Tècnic de ${formData.nom}`,
          _replyto: formData.correu,
          referencia: refCode,
          nom: formData.nom,
          email: formData.correu,
          telefon: formData.telefon || 'No especificat',
          vehicle: formData.vehicle || 'No especificat',
          disciplina: formData.disciplina,
          areaAssessorament: formData.area,
          consultaAssessorament: formData.missatge,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const errorMsg =
          data?.errors?.map((err: { message?: string }) => err.message).filter(Boolean).join(', ') ||
          "No s'ha pogut enviar la sol·licitud d'assessorament. Torna-ho a provar.";
        setSubmitError(errorMsg);
        return;
      }

      setSubmittedData({
        refCode,
        date: new Date().toLocaleDateString('ca-ES', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        nom: formData.nom,
        correu: formData.correu,
        telefon: formData.telefon || 'No especificat',
        vehicle: formData.vehicle || 'No especificat',
        disciplina: formData.disciplina,
        area: formData.area,
        missatge: formData.missatge,
      });
    } catch {
      setSubmitError("Error de connexió en enviar l'assessorament. Comprova la teva connexió i torna-ho a provar.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!submittedData || isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await generateFormPdf({
        title: "Resguard d'Assessorament Tècnic Personalitzat",
        subtitle: "Comprovant oficial de consulta d'enginyeria motorsport i preparació de vehicle.",
        referenceCode: submittedData.refCode,
        submittedAt: submittedData.date,
        formType: 'Assessorament Tècnic',
        fields: [
          { label: 'Nom i Cognoms', value: submittedData.nom },
          { label: 'Correu Electrònic', value: submittedData.correu },
          { label: 'Telèfon de Contacte', value: submittedData.telefon },
          { label: 'Vehicle / Model', value: submittedData.vehicle },
          { label: 'Categoria / Disciplina', value: submittedData.disciplina },
          { label: "Àrea d'Assessorament", value: submittedData.area },
        ],
        messageLabel: "Detall de la Consulta d'Assessorament",
        messageBody: submittedData.missatge,
        fileName: `PreparadorsEsportius_${submittedData.refCode}.pdf`,
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmittedData(null);
    setSubmitError(null);
    setFormData({
      nom: '',
      correu: '',
      telefon: '',
      vehicle: '',
      disciplina: 'Rally4',
      area: 'Preparació Integral / Xassís',
      missatge: ''
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-2xl bg-[#1C1E24] border border-[#2A2D36] rounded-2xl shadow-2xl overflow-hidden text-[#F4F5F7]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="assessorament-modal-title"
      >
        <div className="h-1.5 w-full bg-[#E10600]" />

        {/* Header */}
        <div className="px-6 py-5 border-b border-[#2A2D36] flex items-start justify-between gap-4 bg-[#111215]">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-[#E10600] text-[#F4F5F7] rounded-xl shrink-0 mt-0.5">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#FFD100]">
                Departament d'Enginyeria Motorsport
              </span>
              <h3 id="assessorament-modal-title" className="text-lg sm:text-xl font-bold font-heading text-[#F4F5F7] mt-0.5">
                Sol·licitud d'Assessorament Tècnic
              </h3>
              <p className="text-xs text-[#9CA3AF] mt-1">
                Explica'ns quin cotxe prepares i rebràs orientació directa dels nostres enginyers sobre homologació FIA, xassís i posada a punt.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#9CA3AF] hover:text-[#F4F5F7] rounded-lg hover:bg-[#1C1E24] transition-colors shrink-0 cursor-pointer"
            aria-label="Tancar assessorament"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[78vh] overflow-y-auto">
          {submittedData ? (
            <div className="p-6 rounded-xl bg-[#111215] border border-[#FFD100] space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#FFD100] text-[#111215] rounded-xl">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#111215] bg-[#FFD100] px-2 py-0.5 rounded font-bold">
                    Assessorament Sol·licitat
                  </span>
                  <h4 className="text-lg font-bold text-[#F4F5F7] font-heading mt-1">
                    Gràcies, {submittedData.nom}!
                  </h4>
                </div>
              </div>

              <div className="p-3.5 bg-[#1C1E24] rounded-lg border border-[#2A2D36] text-xs font-mono space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#9CA3AF]">Referència:</span>
                  <span className="text-[#E10600] font-bold">{submittedData.refCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9CA3AF]">Data de Registre:</span>
                  <span className="text-[#F4F5F7]">{submittedData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9CA3AF]">Àrea tècnica:</span>
                  <span className="text-[#F4F5F7]">{submittedData.area}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#9CA3AF]">Vehicle:</span>
                  <span className="text-[#F4F5F7]">{submittedData.vehicle}</span>
                </div>
              </div>

              <p className="text-xs text-[#9CA3AF]">
                Hem rebut correctament la teva consulta d'assessorament tècnic. Un enginyer especialista en la teva categoria contactarà amb tu en menys de 24 hores laborables.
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
                  onClick={handleResetAndClose}
                  className="px-4 py-2.5 bg-[#E10600] hover:bg-[#C40500] text-[#F4F5F7] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Tancar
                </button>
              </div>
            </div>
          ) : (
            <form
              action={FORMSPREE_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F4F5F7] uppercase tracking-wider mb-1.5">
                    Nom i Cognoms <span className="text-[#E10600]">*</span>
                  </label>
                  <input
                    type="text"
                    name="nom"
                    required
                    placeholder="Ex: Marc Vilalta"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className="w-full bg-[#111215] border border-[#2A2D36] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#F4F5F7] placeholder-[#9CA3AF] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F4F5F7] uppercase tracking-wider mb-1.5">
                    Correu Electrònic <span className="text-[#E10600]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="pilot@escuderia.cat"
                    value={formData.correu}
                    onChange={(e) => setFormData({ ...formData, correu: e.target.value })}
                    className="w-full bg-[#111215] border border-[#2A2D36] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#F4F5F7] placeholder-[#9CA3AF] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F4F5F7] uppercase tracking-wider mb-1.5">
                    Telèfon de Contacte
                  </label>
                  <input
                    type="tel"
                    name="telefon"
                    placeholder="+34 600 000 000"
                    value={formData.telefon}
                    onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
                    className="w-full bg-[#111215] border border-[#2A2D36] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#F4F5F7] placeholder-[#9CA3AF] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F4F5F7] uppercase tracking-wider mb-1.5">
                    Vehicle / Model de Ral·li
                  </label>
                  <input
                    type="text"
                    name="vehicle"
                    placeholder="Ex: Peugeot 208 Rally4 / GR Yaris"
                    value={formData.vehicle}
                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                    className="w-full bg-[#111215] border border-[#2A2D36] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#F4F5F7] placeholder-[#9CA3AF] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#F4F5F7] uppercase tracking-wider mb-1.5">
                    Categoria / Disciplina
                  </label>
                  <select
                    name="disciplina"
                    value={formData.disciplina}
                    onChange={(e) => setFormData({ ...formData, disciplina: e.target.value })}
                    className="w-full bg-[#111215] border border-[#2A2D36] focus:border-[#FFD100] rounded-xl px-3 py-2.5 text-xs text-[#F4F5F7] focus:outline-none transition-colors"
                  >
                    <option value="Rally2">Rally2 / R5 (FIA WRC2)</option>
                    <option value="Rally4">Rally4 (Campionat de Catalunya / ERC)</option>
                    <option value="Rally5">Rally5 (Copes de Promoció)</option>
                    <option value="Grup N / A">Grup N / Grup A / N5</option>
                    <option value="Historics">Històrics Pre-90 / Pre-2000</option>
                    <option value="Regularitat">Regularitat Sport</option>
                    <option value="Altres">Muntanya / Circuits / Altres</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#F4F5F7] uppercase tracking-wider mb-1.5">
                    Àrea d'Assessorament
                  </label>
                  <select
                    name="areaAssessorament"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full bg-[#111215] border border-[#2A2D36] focus:border-[#FFD100] rounded-xl px-3 py-2.5 text-xs text-[#F4F5F7] focus:outline-none transition-colors"
                  >
                    <option value="Preparació Integral / Xassís">Preparació Integral / Xassís</option>
                    <option value="Suspensions i Geometries">Suspensions i Geometries</option>
                    <option value="Reprogramació ECU i Banc 4x4">Reprogramació ECU i Banc 4x4</option>
                    <option value="Homologació FIA i Verificacions">Homologació FIA i Verificacions</option>
                    <option value="Selecció Gamma Accessible vs Pro">Selecció Gamma Accessible vs Pro</option>
                    <option value="Arcs de Seguretat Annex J">Arcs de Seguretat Annex J</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#F4F5F7] uppercase tracking-wider mb-1.5">
                  Què vols millorar o consultar? <span className="text-[#E10600]">*</span>
                </label>
                <textarea
                  name="consultaAssessorament"
                  required
                  rows={4}
                  placeholder="Explica'ns el teu objectiu, pressupost aproximat, tipus de superfície (asfalt/terra) o quins dubtes tècnics tens..."
                  value={formData.missatge}
                  onChange={(e) => setFormData({ ...formData, missatge: e.target.value })}
                  className="w-full bg-[#111215] border border-[#2A2D36] focus:border-[#E10600] rounded-xl p-3.5 text-xs text-[#F4F5F7] placeholder-[#9CA3AF] focus:outline-none transition-colors resize-y"
                />
              </div>

              {submitError && (
                <div className="p-3 rounded-xl bg-[#111215] border border-[#E10600] text-xs text-[#F4F5F7] flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-[11px] text-[#9CA3AF] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#FFD100] shrink-0" />
                  <span>Resposta directa d'un enginyer de ral·lis.</span>
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#E10600] hover:bg-[#C40500] disabled:opacity-60 disabled:cursor-not-allowed text-[#F4F5F7] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Enviant...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Sol·licitar Assessorament</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
