import React, { useState } from 'react';
import {
  X,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  FileDown
} from 'lucide-react';
import { generateFormPdf } from '../utils/pdfGenerator';
import { useLanguage } from '../i18n/LanguageContext';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvkajwbz';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const AssessoramentModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { lang, t } = useLanguage();
  const dateLocale =
    lang === 'es' ? 'es-ES' : lang === 'fr' ? 'fr-FR' : lang === 'en' ? 'en-GB' : 'ca-ES';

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
          telefon: formData.telefon || '-',
          vehicle: formData.vehicle || '-',
          disciplina: formData.disciplina,
          areaAssessorament: formData.area,
          consultaAssessorament: formData.missatge,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const errorMsg =
          data?.errors?.map((err: { message?: string }) => err.message).filter(Boolean).join(', ') ||
          t.assessoramentModal.errorDefault;
        setSubmitError(errorMsg);
        return;
      }

      setSubmittedData({
        refCode,
        date: new Date().toLocaleDateString(dateLocale, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        nom: formData.nom,
        correu: formData.correu,
        telefon: formData.telefon || '-',
        vehicle: formData.vehicle || '-',
        disciplina: formData.disciplina,
        area: formData.area,
        missatge: formData.missatge,
      });
    } catch {
      setSubmitError(t.assessoramentModal.errorConnection);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!submittedData || isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    try {
      await generateFormPdf({
        title: t.assessoramentModal.title,
        subtitle: t.assessoramentModal.subtitle,
        referenceCode: submittedData.refCode,
        submittedAt: submittedData.date,
        formType: t.assessoramentModal.title,
        fields: [
          { label: t.assessoramentModal.fieldName, value: submittedData.nom },
          { label: t.assessoramentModal.fieldEmail, value: submittedData.correu },
          { label: t.assessoramentModal.fieldPhone, value: submittedData.telefon },
          { label: t.assessoramentModal.fieldVehicle, value: submittedData.vehicle },
          { label: t.assessoramentModal.fieldDiscipline, value: submittedData.disciplina },
          { label: t.assessoramentModal.fieldArea, value: submittedData.area },
        ],
        messageLabel: t.assessoramentModal.fieldMessage,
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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/55 flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-2xl bg-[#F4F5F7] border border-[#CBD2DC] rounded-2xl shadow-2xl overflow-hidden text-[#111215]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="assessorament-modal-title"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#CBD2DC] flex items-start justify-between gap-4 bg-[#E4E7EC]">
          <div>
            <h3 id="assessorament-modal-title" className="text-lg sm:text-xl font-bold font-heading text-[#111215]">
              {t.assessoramentModal.title}
            </h3>
            <p className="text-xs text-[#4B5563] mt-1">
              {t.assessoramentModal.subtitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#4B5563] hover:text-[#111215] rounded-lg hover:bg-[#D5DAE2] transition-colors shrink-0 cursor-pointer"
            aria-label={t.assessoramentModal.closeAria}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[78vh] overflow-y-auto">
          {submittedData ? (
            <div className="p-6 rounded-xl bg-[#E4E7EC] border border-[#CBD2DC] space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-[#FFD100] text-[#111215] rounded-xl">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#111215] bg-[#FFD100] px-2 py-0.5 rounded font-bold">
                    {t.assessoramentModal.successBadge}
                  </span>
                  <h4 className="text-lg font-bold text-[#111215] font-heading mt-1">
                    {t.assessoramentModal.successThanks} {submittedData.nom}!
                  </h4>
                </div>
              </div>

              <div className="p-3.5 bg-[#FFFFFF] rounded-lg border border-[#CBD2DC] text-xs font-mono space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">{t.assessoramentModal.refLabel}</span>
                  <span className="text-[#E10600] font-bold">{submittedData.refCode}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">{t.assessoramentModal.dateLabel}</span>
                  <span className="text-[#111215]">{submittedData.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">{t.assessoramentModal.areaLabel}</span>
                  <span className="text-[#111215]">{submittedData.area}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#4B5563]">{t.assessoramentModal.vehicleLabel}</span>
                  <span className="text-[#111215]">{submittedData.vehicle}</span>
                </div>
              </div>

              <p className="text-xs text-[#4B5563]">
                {t.assessoramentModal.successDesc}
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
                      <span>{t.assessoramentModal.generatingPdf}</span>
                    </>
                  ) : (
                    <>
                      <FileDown className="w-4 h-4" />
                      <span>{t.assessoramentModal.downloadPdf}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-4 py-2.5 bg-[#E10600] hover:bg-[#C40500] text-[#FFFFFF] text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  {t.assessoramentModal.closeBtn}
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
                  <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                    {t.assessoramentModal.fieldName} <span className="text-[#E10600]">*</span>
                  </label>
                  <input
                    type="text"
                    name="nom"
                    required
                    placeholder={t.assessoramentModal.placeholderName}
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                    {t.assessoramentModal.fieldEmail} <span className="text-[#E10600]">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder={t.assessoramentModal.placeholderEmail}
                    value={formData.correu}
                    onChange={(e) => setFormData({ ...formData, correu: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                    {t.assessoramentModal.fieldPhone}
                  </label>
                  <input
                    type="tel"
                    name="telefon"
                    placeholder={t.assessoramentModal.placeholderPhone}
                    value={formData.telefon}
                    onChange={(e) => setFormData({ ...formData, telefon: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                    {t.assessoramentModal.fieldVehicle}
                  </label>
                  <input
                    type="text"
                    name="vehicle"
                    placeholder={t.assessoramentModal.placeholderVehicle}
                    value={formData.vehicle}
                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                    {t.assessoramentModal.fieldDiscipline}
                  </label>
                  <select
                    name="disciplina"
                    value={formData.disciplina}
                    onChange={(e) => setFormData({ ...formData, disciplina: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3 py-2.5 text-xs text-[#111215] focus:outline-none transition-colors"
                  >
                    {t.assessoramentModal.disciplines.map((d) => (
                      <option key={d.value} value={d.value}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                    {t.assessoramentModal.fieldArea}
                  </label>
                  <select
                    name="areaAssessorament"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3 py-2.5 text-xs text-[#111215] focus:outline-none transition-colors"
                  >
                    {t.assessoramentModal.areas.map((a) => (
                      <option key={a.value} value={a.value}>
                        {a.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                  {t.assessoramentModal.fieldMessage} <span className="text-[#E10600]">*</span>
                </label>
                <textarea
                  name="consultaAssessorament"
                  required
                  rows={4}
                  placeholder={t.assessoramentModal.placeholderMessage}
                  value={formData.missatge}
                  onChange={(e) => setFormData({ ...formData, missatge: e.target.value })}
                  className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl p-3.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors resize-y"
                />
              </div>

              {submitError && (
                <div className="p-3 rounded-xl bg-[#E4E7EC] border border-[#E10600] text-xs text-[#111215] flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="pt-1 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-[11px] text-[#4B5563] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#B45309] shrink-0" />
                  <span>{t.assessoramentModal.engineerNote}</span>
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#E10600] hover:bg-[#C40500] disabled:opacity-60 disabled:cursor-not-allowed text-[#FFFFFF] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t.assessoramentModal.submittingBtn}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{t.assessoramentModal.submitBtn}</span>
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
