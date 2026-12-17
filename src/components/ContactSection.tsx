import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  FileCheck2, 
  Building2, 
  AlertCircle,
  Copy,
  Check,
  Loader2,
  FileDown,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  AlertTriangle
} from 'lucide-react';
import { generateFormPdf } from '../utils/pdfGenerator';
import { TermsOfUseModal } from './TermsOfUseModal';
import { PrivacyConfidentialityModal } from './PrivacyConfidentialityModal';
import { useLanguage } from '../i18n/LanguageContext';
import { translateProduct } from '../i18n/translateProduct';
import type { CartItem } from './QuoteCartDrawer';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvkajwbz';

interface SubmittedCartItem {
  id: string;
  sku: string;
  name: string;
  shortDesc: string;
  fiaStandard: string;
  image: string;
  quantity: number;
  unitPrice: number;
}

interface Props {
  cartItems?: CartItem[];
  onUpdateCartQty?: (productId: string, delta: number) => void;
  onRemoveCartItem?: (productId: string) => void;
  onClearCart?: () => void;
  onExploreCatalog?: () => void;
}

export const ContactSection: React.FC<Props> = ({
  cartItems = [],
  onUpdateCartQty,
  onRemoveCartItem,
  onClearCart,
  onExploreCatalog,
}) => {
  const { lang, t } = useLanguage();
  const dateLocale =
    lang === 'es' ? 'es-ES' : lang === 'fr' ? 'fr-FR' : lang === 'en' ? 'en-GB' : 'ca-ES';
  const numberLocale =
    lang === 'en' ? 'en-GB' : lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : 'ca-ES';

  const [formData, setFormData] = useState({
    nom: '',
    empresa: '',
    correu: '',
    telefon: '',
    disciplina: 'Rally4',
    tipusConsulta: 'Comanda Accessoris FIA',
    consulta: ''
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
    items: SubmittedCartItem[];
    subtotal: number;
    iva: number;
    total: number;
  } | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [isTermsModalOpen, setIsTermsModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  const hasCartItems = cartItems.length > 0;
  const totalQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.priceEstimate * item.quantity, 0);
  const iva = subtotal * 0.21;
  const total = subtotal + iva;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.nom || !formData.correu || (!hasCartItems && !formData.consulta.trim()) || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    const randomTicket = `FIA-PE-${Math.floor(100000 + Math.random() * 900000)}`;

    const confirmedItems: SubmittedCartItem[] = cartItems.map((item) => {
      const localized = translateProduct(item.product, lang);
      return {
        id: item.product.id,
        sku: localized.sku,
        name: localized.name,
        shortDesc: localized.shortDesc,
        fiaStandard: localized.fiaStandard,
        image: localized.image,
        quantity: item.quantity,
        unitPrice: localized.priceEstimate,
      };
    });

    const itemsSummaryText = confirmedItems
      .map(
        (item) =>
          `- ${item.quantity}x ${item.name} [SKU: ${item.sku} | ${item.fiaStandard}] (${(
            item.unitPrice * item.quantity
          ).toLocaleString(numberLocale)} €) — ${item.shortDesc}`
      )
      .join('\n');

    const commentsText = formData.consulta.trim();
    const combinedConsulta = hasCartItems
      ? `${itemsSummaryText}\n\n${t.contact.totalLabel} ${total.toLocaleString(numberLocale)} €${
          commentsText ? `\n\n${t.contact.additionalCommentsTitle}\n${commentsText}` : ''
        }`
      : commentsText;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          tipusFormulari: 'Formulari de Sol·licitud Operativa i Comandes',
          _subject: `[${randomTicket}] ${hasCartItems ? 'Nova comanda confirmada' : 'Nova consulta operativa'} de ${formData.nom}`,
          _replyto: formData.correu,
          ticketId: randomTicket,
          nom: formData.nom,
          empresa: formData.empresa || 'Particular / Pilot Privat',
          email: formData.correu,
          telefon: formData.telefon || '-',
          disciplina: formData.disciplina,
          tipusConsulta: formData.tipusConsulta,
          productesConfirmats: hasCartItems ? itemsSummaryText : '-',
          totalEstimatIVA: hasCartItems ? `${total.toLocaleString(numberLocale)} EUR` : '-',
          comentarisAddicionals: commentsText || '-',
          consulta: combinedConsulta,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        const errorMsg =
          data?.errors?.map((err: { message?: string }) => err.message).filter(Boolean).join(', ') ||
          t.contact.errorDefault;
        setSubmitError(errorMsg);
        return;
      }

      setSubmittedTicket({
        ticketId: randomTicket,
        date: new Date().toLocaleDateString(dateLocale, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        nom: formData.nom,
        empresa: formData.empresa || 'Particular / Pilot Privat',
        correu: formData.correu,
        telefon: formData.telefon || '-',
        disciplina: formData.disciplina,
        tipusConsulta: formData.tipusConsulta,
        consulta: commentsText,
        items: confirmedItems,
        subtotal,
        iva,
        total,
      });

      if (hasCartItems && onClearCart) {
        onClearCart();
      }
    } catch {
      setSubmitError(t.contact.errorConnection);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!submittedTicket || isGeneratingPdf) return;
    setIsGeneratingPdf(true);

    const itemsBody =
      submittedTicket.items.length > 0
        ? submittedTicket.items
            .map(
              (item) =>
                `• ${item.quantity}x ${item.name} (${item.fiaStandard} | ${item.sku}) - ${(
                  item.unitPrice * item.quantity
                ).toLocaleString(numberLocale)} EUR\n  ${item.shortDesc}`
            )
            .join('\n\n') +
          `\n\n${t.contact.subtotalLabel} ${submittedTicket.subtotal.toLocaleString(numberLocale)} EUR` +
          `\n${t.contact.vatLabel} ${submittedTicket.iva.toLocaleString(numberLocale)} EUR` +
          `\n${t.contact.totalLabel} ${submittedTicket.total.toLocaleString(numberLocale)} EUR`
        : '';

    const messageBody = [
      itemsBody,
      submittedTicket.consulta
        ? `${submittedTicket.items.length > 0 ? `${t.contact.additionalCommentsTitle}\n` : ''}${submittedTicket.consulta}`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      await generateFormPdf({
        title: t.contact.formTitle,
        subtitle: t.contact.formSubtitle,
        referenceCode: submittedTicket.ticketId,
        submittedAt: submittedTicket.date,
        formType: t.contact.title,
        fields: [
          { label: t.contact.fieldName, value: submittedTicket.nom },
          { label: t.contact.fieldCompany, value: submittedTicket.empresa },
          { label: t.contact.fieldEmail, value: submittedTicket.correu },
          { label: t.contact.fieldPhone, value: submittedTicket.telefon },
          { label: t.contact.fieldCategory, value: submittedTicket.disciplina },
          { label: t.contact.fieldRequestType, value: submittedTicket.tipusConsulta },
        ],
        messageLabel:
          submittedTicket.items.length > 0 ? t.contact.confirmedProductsTitle : t.contact.fieldInquiry,
        messageBody,
        fileName: `PreparadorsEsportius_${submittedTicket.ticketId}.pdf`,
      });
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(t.contact.addressLines.join(', '));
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
            <span>{t.contact.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tight text-[#111215] uppercase">
            {t.contact.title}
          </h2>
          <p className="text-[#4B5563] text-sm sm:text-base mt-2">
            {t.contact.subtitle}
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
                  {t.contact.hqBadge}
                </span>
                <h3 className="text-xl font-bold font-heading text-[#111215] mt-2">
                  PreparadorsEsportius S.A.
                </h3>
                <p className="text-xs text-[#4B5563] mt-1">
                  {t.contact.hqSubtitle}
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 text-sm">
                <div className="p-2.5 bg-[#F4F5F7] border border-[#CBD2DC] rounded-xl text-[#E10600] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#4B5563] block mb-0.5">
                    {t.contact.addressLabel}
                  </span>
                  <p className="text-[#111215] leading-snug">
                    {t.contact.addressLines.map((line, i) => (
                      <React.Fragment key={i}>
                        {line}
                        {i < t.contact.addressLines.length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </p>
                  <button
                    onClick={handleCopyAddress}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs text-[#B45309] font-semibold hover:underline transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#B45309]" />
                        <span className="text-[#B45309]">{t.contact.copiedAddress}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.contact.copyAddress}</span>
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
                    {t.contact.phonesLabel}
                  </span>
                  <div className="space-y-1">
                    <p className="text-[#4B5563] font-mono text-xs sm:text-sm break-words">
                      {t.contact.officePhoneLabel} <strong className="text-[#111215]">+34 938 456 789</strong>
                    </p>
                    <p className="text-[#E10600] font-mono text-xs flex items-start gap-1.5 font-medium">
                      <span>{t.contact.emergencyPhone}</span>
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
                    {t.contact.emailLabel}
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
                    {t.contact.hoursLabel}
                  </span>
                  <p className="text-[#111215] text-xs">
                    {t.contact.hoursLine1Before} <strong>{t.contact.hoursLine1Bold}</strong> {t.contact.hoursLine1After}
                  </p>
                  <p className="text-[#4B5563] text-xs mt-0.5">
                    {t.contact.hoursLine2}
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Map Preview Card */}
            <div className="p-4 bg-[#E4E7EC] rounded-2xl border border-[#CBD2DC]">
              <div className="flex items-center justify-between text-xs text-[#4B5563] mb-2">
                <span className="font-semibold text-[#111215] flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#B45309]" />
                  {t.contact.mapTitle}
                </span>
                <span className="text-[10px] font-mono font-bold text-[#B45309]">{t.contact.mapBadge}</span>
              </div>
              <div className="h-28 w-full rounded-xl bg-[#F4F5F7] border border-[#CBD2DC] flex items-center justify-center relative overflow-hidden text-center p-3">
                <div className="relative z-10 text-xs text-[#111215]">
                  <p className="font-mono text-[#B45309] font-bold">41°34'12.4"N 2°15'40.8"E</p>
                  <p className="text-[11px] text-[#4B5563] mt-0.5">{t.contact.mapDesc}</p>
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
                    {t.contact.formTitle}
                  </h3>
                </div>
                <p className="text-xs text-[#4B5563]">
                  {t.contact.formSubtitle}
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
                        {t.contact.successBadge}
                      </span>
                      <h4 className="text-lg font-bold text-[#111215] font-heading mt-1">
                        {t.contact.successThanks} {submittedTicket.nom}!
                      </h4>
                    </div>
                  </div>

                  <div className="p-4 bg-[#FFFFFF] rounded-lg border border-[#CBD2DC] space-y-2 text-xs font-mono">
                    <div className="flex justify-between border-b border-[#CBD2DC] pb-2">
                      <span className="text-[#4B5563]">{t.contact.ticketCodeLabel}</span>
                      <span className="text-[#E10600] font-bold">{submittedTicket.ticketId}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#CBD2DC] pb-2">
                      <span className="text-[#4B5563]">{t.contact.regDateLabel}</span>
                      <span className="text-[#111215]">{submittedTicket.date}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#CBD2DC] pb-2">
                      <span className="text-[#4B5563]">{t.contact.teamLabel}</span>
                      <span className="text-[#111215]">{submittedTicket.empresa}</span>
                    </div>

                    {submittedTicket.items.length > 0 && (
                      <div className="pt-2 space-y-2 font-sans">
                        <span className="text-[#4B5563] font-mono block">
                          {t.contact.confirmedProductsTitle}
                        </span>
                        <div className="space-y-2">
                          {submittedTicket.items.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-start gap-3 p-2.5 rounded-lg bg-[#F4F5F7] border border-[#CBD2DC]"
                            >
                              <img
                                src={item.image}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-12 h-12 rounded-md object-cover border border-[#CBD2DC] bg-[#FFFFFF] shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <p className="text-xs font-bold text-[#111215] leading-snug">
                                    {item.name}
                                  </p>
                                  <span className="text-xs font-mono font-bold text-[#111215] shrink-0">
                                    {(item.unitPrice * item.quantity).toLocaleString(numberLocale)} €
                                  </span>
                                </div>
                                <p className="text-[11px] text-[#4B5563] line-clamp-2 mt-0.5">
                                  {item.shortDesc}
                                </p>
                                <div className="flex items-center justify-between text-[10px] font-mono text-[#B45309] mt-1">
                                  <span>{item.fiaStandard} · {item.sku}</span>
                                  <span className="text-[#111215] font-bold">
                                    {t.contact.qtyLabel}: {item.quantity}
                                  </span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="pt-2 border-t border-[#CBD2DC] space-y-1 text-xs font-mono">
                          <div className="flex justify-between text-[#4B5563]">
                            <span>{t.contact.subtotalLabel}</span>
                            <span>{submittedTicket.subtotal.toLocaleString(numberLocale)} €</span>
                          </div>
                          <div className="flex justify-between text-[#4B5563]">
                            <span>{t.contact.vatLabel}</span>
                            <span>{submittedTicket.iva.toLocaleString(numberLocale)} €</span>
                          </div>
                          <div className="flex justify-between text-[#111215] font-bold text-sm pt-1 border-t border-[#CBD2DC]">
                            <span>{t.contact.totalLabel}</span>
                            <span className="text-[#E10600]">
                              {submittedTicket.total.toLocaleString(numberLocale)} €
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {(submittedTicket.consulta || submittedTicket.items.length === 0) && (
                      <div className="pt-1">
                        <span className="text-[#4B5563] block mb-1">
                          {submittedTicket.items.length > 0
                            ? t.contact.additionalCommentsTitle
                            : t.contact.summaryLabel}
                        </span>
                        <p className="text-[#111215] font-sans italic bg-[#F4F5F7] p-2.5 rounded border border-[#CBD2DC]">
                          {submittedTicket.consulta
                            ? `"${submittedTicket.consulta}"`
                            : t.contact.noAdditionalComments}
                        </p>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-[#4B5563]">
                    {t.contact.successDesc}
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
                          <span>{t.contact.generatingPdf}</span>
                        </>
                      ) : (
                        <>
                          <FileDown className="w-4 h-4" />
                          <span>{t.contact.downloadPdf}</span>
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
                      {t.contact.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                /* Form */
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
                        {t.contact.fieldName} <span className="text-[#E10600]">*</span>
                      </label>
                      <input
                        type="text"
                        name="nom"
                        required
                        placeholder={t.contact.placeholderName}
                        value={formData.nom}
                        onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                        {t.contact.fieldCompany} <span className="text-[#E10600]">*</span>
                      </label>
                      <input
                        type="text"
                        name="empresa"
                        required
                        placeholder={t.contact.placeholderCompany}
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
                        {t.contact.fieldEmail} <span className="text-[#E10600]">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder={t.contact.placeholderEmail}
                        value={formData.correu}
                        onChange={(e) => setFormData({ ...formData, correu: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3.5 py-2.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                        {t.contact.fieldPhone}
                      </label>
                      <input
                        type="tel"
                        name="telefon"
                        placeholder={t.contact.placeholderPhone}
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
                        {t.contact.fieldCategory}
                      </label>
                      <select
                        name="disciplina"
                        value={formData.disciplina}
                        onChange={(e) => setFormData({ ...formData, disciplina: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3 py-2.5 text-xs text-[#111215] focus:outline-none transition-colors"
                      >
                        {t.contact.disciplines.map((d) => (
                          <option key={d.value} value={d.value}>
                            {d.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                        {t.contact.fieldRequestType}
                      </label>
                      <select
                        name="tipusConsulta"
                        value={formData.tipusConsulta}
                        onChange={(e) => setFormData({ ...formData, tipusConsulta: e.target.value })}
                        className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl px-3 py-2.5 text-xs text-[#111215] focus:outline-none transition-colors"
                      >
                        {t.contact.requestTypes.map((r) => (
                          <option key={r.value} value={r.value}>
                            {r.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Visual Cart Confirmation Block below Category/Discipline and above Additional Comments */}
                  {hasCartItems && (
                    <div className="bg-[#FFFFFF] border border-[#CBD2DC] rounded-xl p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#CBD2DC]">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-xs sm:text-sm font-bold font-heading text-[#111215] uppercase">
                              {t.contact.cartSummaryTitle}
                            </h4>
                            <span className="px-2 py-0.5 rounded bg-[#E4E7EC] border border-[#CBD2DC] text-[10px] font-mono font-bold text-[#111215]">
                              {totalQty}{' '}
                              {totalQty === 1
                                ? t.contact.cartItemsSingular
                                : t.contact.cartItemsPlural}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#4B5563]">
                            {t.contact.cartSummarySubtitle}
                          </p>
                        </div>

                        {onExploreCatalog && (
                          <button
                            type="button"
                            onClick={onExploreCatalog}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B45309] hover:text-[#E10600] transition-colors cursor-pointer"
                          >
                            <span>{t.contact.addMoreProducts}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="space-y-2.5 max-h-80 overflow-y-auto pr-0.5">
                        {cartItems.map((item) => {
                          const localized = translateProduct(item.product, lang);
                          return (
                            <div
                              key={item.product.id}
                              className="p-3 rounded-xl bg-[#F4F5F7] border border-[#CBD2DC] flex items-start gap-3"
                            >
                              <img
                                src={localized.image}
                                alt={localized.name}
                                referrerPolicy="no-referrer"
                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover border border-[#CBD2DC] bg-[#FFFFFF] shrink-0"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between gap-2">
                                  <div className="min-w-0">
                                    <span className="text-[10px] font-mono font-bold text-[#B45309] block truncate">
                                      {localized.fiaStandard} · {localized.sku}
                                    </span>
                                    <h5 className="text-xs sm:text-sm font-bold text-[#111215] leading-snug">
                                      {localized.name}
                                    </h5>
                                  </div>
                                  {onRemoveCartItem && (
                                    <button
                                      type="button"
                                      onClick={() => onRemoveCartItem(item.product.id)}
                                      className="p-1 text-[#4B5563] hover:text-[#E10600] rounded transition-colors shrink-0 cursor-pointer"
                                      aria-label={t.contact.removeItemAria}
                                      title={t.contact.removeItemAria}
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </div>

                                <p className="text-[11px] text-[#4B5563] leading-relaxed mt-1 line-clamp-2">
                                  {localized.shortDesc}
                                </p>

                                <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-[#CBD2DC]">
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#4B5563]">
                                      {t.contact.qtyLabel}:
                                    </span>
                                    <div className="inline-flex items-center gap-1.5 bg-[#FFFFFF] border border-[#CBD2DC] rounded-lg px-1.5 py-0.5 text-xs">
                                      {onUpdateCartQty && (
                                        <button
                                          type="button"
                                          onClick={() => onUpdateCartQty(item.product.id, -1)}
                                          className="text-[#4B5563] hover:text-[#111215] p-0.5 cursor-pointer"
                                          aria-label="-"
                                        >
                                          <Minus className="w-3 h-3" />
                                        </button>
                                      )}
                                      <span className="font-mono tabular-nums font-bold text-[#111215] min-w-[1.25rem] text-center">
                                        {item.quantity}
                                      </span>
                                      {onUpdateCartQty && (
                                        <button
                                          type="button"
                                          onClick={() => onUpdateCartQty(item.product.id, 1)}
                                          className="text-[#4B5563] hover:text-[#111215] p-0.5 cursor-pointer"
                                          aria-label="+"
                                        >
                                          <Plus className="w-3 h-3" />
                                        </button>
                                      )}
                                    </div>
                                  </div>

                                  <div className="text-right">
                                    <span className="text-xs sm:text-sm font-bold font-mono tabular-nums text-[#111215]">
                                      {(localized.priceEstimate * item.quantity).toLocaleString(numberLocale)} €
                                    </span>
                                    {item.quantity > 1 && (
                                      <span className="block text-[10px] font-mono text-[#4B5563]">
                                        ({localized.priceEstimate.toLocaleString(numberLocale)} € / u.)
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-2.5 border-t border-[#CBD2DC] space-y-1 text-xs">
                        <div className="flex justify-between text-[#4B5563]">
                          <span>{t.contact.subtotalLabel}</span>
                          <span className="font-mono tabular-nums">
                            {subtotal.toLocaleString(numberLocale)} €
                          </span>
                        </div>
                        <div className="flex justify-between text-[#4B5563]">
                          <span>{t.contact.vatLabel}</span>
                          <span className="font-mono tabular-nums">
                            {iva.toLocaleString(numberLocale)} €
                          </span>
                        </div>
                        <div className="flex justify-between text-[#111215] font-bold text-sm pt-1 border-t border-[#CBD2DC]">
                          <span>{t.contact.totalLabel}</span>
                          <span className="font-mono tabular-nums text-[#E10600]">
                            {total.toLocaleString(numberLocale)} €
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Field: Comentaris addicionals / Consulta Operativa */}
                  <div>
                    <label className="block text-xs font-semibold text-[#111215] uppercase tracking-wider mb-1.5">
                      {hasCartItems ? (
                        <>
                          {t.contact.commentsLabel}{' '}
                          <span className="text-[#4B5563] font-normal normal-case">
                            {t.contact.optionalTag}
                          </span>
                        </>
                      ) : (
                        <>
                          {t.contact.fieldInquiry} <span className="text-[#E10600]">*</span>
                        </>
                      )}
                    </label>
                    <textarea
                      name="consulta"
                      required={!hasCartItems}
                      rows={hasCartItems ? 3 : 4}
                      placeholder={hasCartItems ? t.contact.commentsPlaceholder : t.contact.placeholderInquiry}
                      value={formData.consulta}
                      onChange={(e) => setFormData({ ...formData, consulta: e.target.value })}
                      className="w-full bg-[#FFFFFF] border border-[#CBD2DC] focus:border-[#E10600] rounded-xl p-3.5 text-xs text-[#111215] placeholder-[#6B7280] focus:outline-none transition-colors resize-y"
                    />
                  </div>

                  {/* Formal Operating Warning Box above Terms Checkbox */}
                  <div className="bg-[#FFFFFF] border border-[#CBD2DC] border-l-4 border-l-[#E10600] rounded-xl p-3.5 sm:p-4 space-y-2">
                    <div className="flex items-center gap-2 text-[#111215]">
                      <AlertTriangle className="w-4 h-4 text-[#E10600] shrink-0" />
                      <h4 className="text-xs font-bold uppercase tracking-wider font-heading">
                        {t.contact.operatingWarningTitle}
                      </h4>
                    </div>
                    <div className="space-y-1.5 text-[11px] leading-relaxed text-[#374151]">
                      <p>{t.contact.operatingWarningP1}</p>
                      <p>{t.contact.operatingWarningP2}</p>
                      <p className="font-medium text-[#111215]">{t.contact.operatingWarningP3}</p>
                    </div>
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
                        {t.contact.consentBeforeTerms}{' '}
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsTermsModalOpen(true)}
                        className="font-bold underline text-[#111215] hover:text-[#E10600] transition-colors cursor-pointer"
                      >
                        {t.contact.termsLink}
                      </button>
                      <label htmlFor="acceptPolicy" className="cursor-pointer">
                        {' '}{t.contact.consentBetween}{' '}
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsPrivacyModalOpen(true)}
                        className="font-bold underline text-[#111215] hover:text-[#E10600] transition-colors cursor-pointer"
                      >
                        {t.contact.privacyLink}
                      </button>
                      <label htmlFor="acceptPolicy" className="cursor-pointer">
                        {' '}{t.contact.consentAfter}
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
                        <span>{t.contact.submittingBtn}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>
                          {hasCartItems ? t.contact.confirmOrderBtn : t.contact.submitBtn}
                        </span>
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
