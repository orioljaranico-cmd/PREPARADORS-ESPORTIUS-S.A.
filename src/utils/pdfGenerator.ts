import { jsPDF } from 'jspdf';
import type { ProductItem } from '../data/catalogTypes';

export interface FormPdfField {
  label: string;
  value: string;
}

export interface FormPdfPayload {
  title: string;
  subtitle: string;
  referenceCode: string;
  submittedAt: string;
  formType: string;
  fields: FormPdfField[];
  messageLabel: string;
  messageBody: string;
  fileName: string;
}

interface LoadedImage {
  dataUrl: string;
  width: number;
  height: number;
}

function sanitizePdfText(input: string): string {
  return (input || '')
    .replace(/€/g, 'EUR')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/✓/g, 'OK')
    .replace(/\u2026/g, '...')
    .replace(/\u0160/g, 'S')
    .replace(/\u0161/g, 's')
    .replace(/\r\n/g, '\n');
}

async function loadImageAsDataUrl(src: string, outputMime: 'image/png' | 'image/jpeg' = 'image/png'): Promise<LoadedImage | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx || canvas.width === 0 || canvas.height === 0) {
          resolve(null);
          return;
        }
        if (outputMime === 'image/jpeg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);
        const dataUrl =
          outputMime === 'image/jpeg'
            ? canvas.toDataURL('image/jpeg', 0.92)
            : canvas.toDataURL('image/png');
        resolve({
          dataUrl,
          width: canvas.width,
          height: canvas.height,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawCorporateHeader(
  doc: jsPDF,
  logo: LoadedImage | null,
  badgeTitle: string,
  badgeValue: string
) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const marginX = 16;

  // Top racing red stripe
  doc.setFillColor(225, 6, 0); // #E10600
  doc.rect(0, 0, pageWidth, 3.5, 'F');

  // Solid dark header block
  doc.setFillColor(17, 18, 21); // #111215
  doc.rect(0, 3.5, pageWidth, 36, 'F');

  // Bottom yellow accent stripe under header
  doc.setFillColor(255, 209, 0); // #FFD100
  doc.rect(0, 39.5, pageWidth, 1.2, 'F');

  let textStartX = marginX;

  if (logo) {
    const maxLogoH = 24;
    const maxLogoW = 34;
    const ratio = Math.min(maxLogoW / logo.width, maxLogoH / logo.height);
    const drawW = logo.width * ratio;
    const drawH = logo.height * ratio;
    const logoY = 3.5 + (36 - drawH) / 2;
    doc.addImage(logo.dataUrl, 'PNG', marginX, logoY, drawW, drawH);
    textStartX = marginX + drawW + 5;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(244, 245, 247);
  doc.text('PREPARADORS ESPORTIUS S.A.', textStartX, 15.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 209, 0);
  doc.text('MOTORSPORT & FIA HOMOLOGATION · MONTMELO', textStartX, 21);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(156, 163, 175);
  doc.text('Carrer del Motorsport, Nau 14 · 08160 Montmelo (Barcelona)', textStartX, 26.5);
  doc.text('contacte@preparadorsesportius.cat · +34 938 456 789', textStartX, 31);

  // Right badge
  const badgeW = 54;
  const badgeH = 20;
  const badgeX = pageWidth - marginX - badgeW;
  const badgeY = 11.5;

  doc.setFillColor(28, 30, 36);
  doc.setDrawColor(255, 209, 0);
  doc.setLineWidth(0.5);
  doc.roundedRect(badgeX, badgeY, badgeW, badgeH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(255, 209, 0);
  doc.text(sanitizePdfText(badgeTitle), badgeX + badgeW / 2, badgeY + 6.5, { align: 'center' });

  doc.setFont('courier', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(244, 245, 247);
  doc.text(sanitizePdfText(badgeValue), badgeX + badgeW / 2, badgeY + 14.5, { align: 'center' });
}

function drawFooterOnAllPages(doc: jsPDF, leftNote: string) {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const totalPages = doc.getNumberOfPages();

  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.3);
    doc.line(marginX, pageHeight - 14, pageWidth - marginX, pageHeight - 14);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(107, 114, 128);
    doc.text(sanitizePdfText(leftNote), marginX, pageHeight - 8.5);
    doc.text(`Pagina ${i} de ${totalPages}`, pageWidth - marginX, pageHeight - 8.5, {
      align: 'right',
    });
  }
}

export async function generateFormPdf(payload: FormPdfPayload): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;

  const logo = await loadImageAsDataUrl('/assets/aistudio/logo_final_nobg.png', 'image/png');

  drawCorporateHeader(doc, logo, 'CODI DE REFERENCIA', payload.referenceCode);

  let y = 51;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(17, 18, 21);
  doc.text(sanitizePdfText(payload.title.toUpperCase()), marginX, y);
  y += 5.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(75, 85, 99);
  const subtitleLines = doc.splitTextToSize(sanitizePdfText(payload.subtitle), contentWidth);
  doc.text(subtitleLines, marginX, y);
  y += subtitleLines.length * 4.5 + 4;

  // Metadata Strip
  doc.setFillColor(244, 245, 247);
  doc.setDrawColor(209, 213, 219);
  doc.setLineWidth(0.3);
  doc.roundedRect(marginX, y, contentWidth, 16, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(107, 114, 128);
  doc.text('DATA DE REGISTRE', marginX + 4, y + 5.5);
  doc.text('TIPUS DE FORMULARI', marginX + contentWidth / 2 + 2, y + 5.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(17, 18, 21);
  doc.text(sanitizePdfText(payload.submittedAt), marginX + 4, y + 11.5);
  doc.text(sanitizePdfText(payload.formType), marginX + contentWidth / 2 + 2, y + 11.5);

  y += 24;

  const drawSectionHeading = (label: string, currentY: number): number => {
    doc.setFillColor(225, 6, 0);
    doc.rect(marginX, currentY - 3.8, 2.5, 5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(17, 18, 21);
    doc.text(sanitizePdfText(label), marginX + 5, currentY);
    return currentY + 5;
  };

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 24) {
      doc.addPage();
      drawCorporateHeader(doc, logo, 'CODI DE REFERENCIA', payload.referenceCode);
      y = 50;
    }
  };

  y = drawSectionHeading('DADES REGISTRADES DEL FORMULARI', y);

  const labelColW = 58;
  const valueColW = contentWidth - labelColW - 8;

  payload.fields.forEach((field, index) => {
    const cleanLabel = sanitizePdfText(field.label);
    const cleanValue = sanitizePdfText(field.value || 'No especificat');
    const valueLines = doc.splitTextToSize(cleanValue, valueColW);
    const rowHeight = Math.max(9, valueLines.length * 4.5 + 4.5);

    ensureSpace(rowHeight + 2);

    if (index % 2 === 0) {
      doc.setFillColor(249, 250, 251);
    } else {
      doc.setFillColor(255, 255, 255);
    }
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.25);
    doc.rect(marginX, y, contentWidth, rowHeight, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(75, 85, 99);
    doc.text(cleanLabel, marginX + 3.5, y + 5.8);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(17, 18, 21);
    doc.text(valueLines, marginX + labelColW + 4, y + 5.8);

    y += rowHeight;
  });

  y += 10;

  if (payload.messageBody && payload.messageBody.trim().length > 0) {
    ensureSpace(24);
    y = drawSectionHeading(payload.messageLabel.toUpperCase(), y);

    const cleanMsg = sanitizePdfText(payload.messageBody);
    const msgLines = doc.splitTextToSize(cleanMsg, contentWidth - 10);
    const lineHeight = 4.8;

    let lineIdx = 0;
    while (lineIdx < msgLines.length) {
      const availableHeight = pageHeight - 28 - y;
      const maxLinesHere = Math.max(1, Math.floor((availableHeight - 8) / lineHeight));
      const chunk = msgLines.slice(lineIdx, lineIdx + maxLinesHere);
      const boxHeight = chunk.length * lineHeight + 8;

      doc.setFillColor(248, 249, 250);
      doc.setDrawColor(209, 213, 219);
      doc.setLineWidth(0.3);
      doc.roundedRect(marginX, y, contentWidth, boxHeight, 2, 2, 'FD');

      doc.setFillColor(225, 6, 0);
      doc.rect(marginX, y, 1.8, boxHeight, 'F');

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.2);
      doc.setTextColor(31, 41, 55);
      doc.text(chunk, marginX + 5.5, y + 6);

      lineIdx += chunk.length;
      y += boxHeight + 4;

      if (lineIdx < msgLines.length) {
        doc.addPage();
        drawCorporateHeader(doc, logo, 'CODI DE REFERENCIA', payload.referenceCode);
        y = 50;
      }
    }
  }

  ensureSpace(24);
  y += 2;
  doc.setFillColor(255, 251, 235);
  doc.setDrawColor(255, 209, 0);
  doc.setLineWidth(0.4);
  doc.roundedRect(marginX, y, contentWidth, 16, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(17, 18, 21);
  doc.text('DOCUMENT INFORMATIU DE REGISTRE PER AL CLIENT', marginX + 4, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(75, 85, 99);
  doc.text(
    "Conserva aquest resguard amb el codi de referencia per a fer el seguiment amb el nostre equip d'enginyeria.",
    marginX + 4,
    y + 11.5
  );

  drawFooterOnAllPages(
    doc,
    'PreparadorsEsportius S.A. · Homologacions FIA, Reprogramacions ECU i Taller de Competicio'
  );

  doc.save(payload.fileName);
}

export async function generateProductPdf(product: ProductItem): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2; // 178

  const [logo, productPhoto] = await Promise.all([
    loadImageAsDataUrl('/assets/aistudio/logo_final_nobg.png', 'image/png'),
    loadImageAsDataUrl(product.image, 'image/jpeg'),
  ]);

  const downloadedAt = new Date().toLocaleDateString('ca-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  drawCorporateHeader(doc, logo, 'REFERENCIA SKU', product.sku);

  let y = 48;

  // Top Meta Strip (Category, Brand, Tier, Download Date)
  doc.setFillColor(244, 245, 247);
  doc.setDrawColor(209, 213, 219);
  doc.setLineWidth(0.3);
  doc.roundedRect(marginX, y, contentWidth, 13, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(225, 6, 0);
  doc.text(
    sanitizePdfText(`${product.brand.toUpperCase()}  ·  ${product.categoryLabel.toUpperCase()}  ·  ${product.tierLabel.toUpperCase()}`),
    marginX + 4,
    y + 5.2
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(75, 85, 99);
  doc.text(sanitizePdfText(`Data de descarrega: ${downloadedAt}`), marginX + 4, y + 10.2);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(17, 18, 21);
  doc.text('TARIFA ACTUALITZADA 2026', pageWidth - marginX - 4, y + 7.8, { align: 'right' });

  y += 19;

  // Product Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14.5);
  doc.setTextColor(17, 18, 21);
  const titleLines = doc.splitTextToSize(sanitizePdfText(product.name), contentWidth);
  doc.text(titleLines, marginX, y);
  y += titleLines.length * 6 + 3;

  // 2-Column Hero Block: Left = Real Product Photo, Right = Offer Price & Key FIA Badges
  const photoBoxW = 72;
  const photoBoxH = 54;
  const rightColX = marginX + photoBoxW + 6;
  const rightColW = contentWidth - photoBoxW - 6;

  // Photo Frame
  doc.setFillColor(248, 249, 250);
  doc.setDrawColor(209, 213, 219);
  doc.setLineWidth(0.35);
  doc.roundedRect(marginX, y, photoBoxW, photoBoxH, 2, 2, 'FD');

  if (productPhoto) {
    const pad = 2;
    const maxW = photoBoxW - pad * 2;
    const maxH = photoBoxH - pad * 2;
    const ratio = Math.min(maxW / productPhoto.width, maxH / productPhoto.height);
    const drawW = productPhoto.width * ratio;
    const drawH = productPhoto.height * ratio;
    const imgX = marginX + (photoBoxW - drawW) / 2;
    const imgY = y + (photoBoxH - drawH) / 2;
    doc.addImage(productPhoto.dataUrl, 'JPEG', imgX, imgY, drawW, drawH);
  } else {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(107, 114, 128);
    doc.text('Fotografia no disponible', marginX + photoBoxW / 2, y + photoBoxH / 2, { align: 'center' });
  }

  // Right Col Top: Dark Price Card
  const priceNoVat = product.priceEstimate;
  const priceWithVat = Math.round(priceNoVat * 1.21 * 100) / 100;

  doc.setFillColor(17, 18, 21);
  doc.setDrawColor(225, 6, 0);
  doc.setLineWidth(0.6);
  doc.roundedRect(rightColX, y, rightColW, 25, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 209, 0);
  doc.text("PREU D'OFERTA (SENSE IVA) · TARIFA 2026", rightColX + 4, y + 6);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(244, 245, 247);
  doc.text(
    sanitizePdfText(`${priceNoVat.toLocaleString('ca-ES')} EUR`),
    rightColX + 4,
    y + 14.5
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(156, 163, 175);
  doc.text(
    sanitizePdfText(`Total orientatiu amb IVA (21%): ${priceWithVat.toLocaleString('ca-ES')} EUR`),
    rightColX + 4,
    y + 21
  );

  // Right Col Bottom: Core Homologation Summary Box
  const infoBoxY = y + 27.5;
  const infoBoxH = photoBoxH - 27.5;
  doc.setFillColor(249, 250, 251);
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.3);
  doc.roundedRect(rightColX, infoBoxY, rightColW, infoBoxH, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(75, 85, 99);
  doc.text('NORMA FIA:', rightColX + 3.5, infoBoxY + 5.5);
  doc.text('REF. HOMOLOGACIO:', rightColX + 3.5, infoBoxY + 11.5);
  doc.text('VIGENCIA:', rightColX + 3.5, infoBoxY + 17.5);
  doc.text('CARRER / ITV:', rightColX + 3.5, infoBoxY + 23.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(17, 18, 21);
  doc.text(sanitizePdfText(product.fiaStandard).slice(0, 34), rightColX + 36, infoBoxY + 5.5);
  doc.setFont('helvetica', 'normal');
  doc.text(sanitizePdfText(product.homologationNumber).slice(0, 34), rightColX + 36, infoBoxY + 11.5);
  doc.text(sanitizePdfText(product.validity).slice(0, 34), rightColX + 36, infoBoxY + 17.5);
  doc.text(sanitizePdfText(product.streetLegalLabel).slice(0, 34), rightColX + 36, infoBoxY + 23.5);

  y += photoBoxH + 7;

  // 2026 Price Update Disclaimer Strip
  doc.setFillColor(255, 251, 235);
  doc.setDrawColor(255, 209, 0);
  doc.setLineWidth(0.45);
  doc.roundedRect(marginX, y, contentWidth, 14, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(17, 18, 21);
  doc.text('AVIS DE VIGENCIA DE PREUS 2026', marginX + 4, y + 5.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.setTextColor(75, 85, 99);
  doc.text(
    sanitizePdfText(
      `Preus actualitzats al 2026 (consulta del ${downloadedAt}). Imports subjectes a possibles revisions de tarifa de fabricant.`
    ),
    marginX + 4,
    y + 10.5
  );

  y += 21;

  const drawSectionHeading = (label: string, currentY: number): number => {
    doc.setFillColor(225, 6, 0);
    doc.rect(marginX, currentY - 3.8, 2.5, 5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(17, 18, 21);
    doc.text(sanitizePdfText(label), marginX + 5, currentY);
    return currentY + 5;
  };

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 22) {
      doc.addPage();
      drawCorporateHeader(doc, logo, 'REFERENCIA SKU', product.sku);
      y = 48;
    }
  };

  // Full Technical Description
  ensureSpace(24);
  y = drawSectionHeading('DESCRIPCIO TECNICA', y);
  const descLines = doc.splitTextToSize(sanitizePdfText(product.fullDesc), contentWidth - 8);
  const descBoxH = descLines.length * 4.5 + 7;
  ensureSpace(descBoxH + 4);

  doc.setFillColor(248, 249, 250);
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.25);
  doc.roundedRect(marginX, y, contentWidth, descBoxH, 2, 2, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(31, 41, 55);
  doc.text(descLines, marginX + 4, y + 5.5);
  y += descBoxH + 8;

  // Materials, Weight & Key Technical Specs Table
  ensureSpace(24);
  y = drawSectionHeading('ESPECIFICACIONS I CARACTERISTIQUES TECNIQUES', y);

  const allSpecRows: { label: string; value: string }[] = [
    { label: 'Marca / Fabricant', value: product.brand },
    { label: 'Codi SKU', value: product.sku },
    { label: 'Categoria', value: `${product.categoryLabel} (${product.tierLabel})` },
    { label: 'Materials i Construccio', value: product.material },
    { label: 'Pes Verificat', value: product.weight },
    ...product.technicalSpecs,
  ];

  const labelColW = 58;
  const valueColW = contentWidth - labelColW - 8;

  allSpecRows.forEach((row, idx) => {
    const cleanLabel = sanitizePdfText(row.label);
    const cleanValue = sanitizePdfText(row.value || '-');
    const valLines = doc.splitTextToSize(cleanValue, valueColW);
    const rowH = Math.max(8, valLines.length * 4.2 + 4);

    ensureSpace(rowH + 2);

    doc.setFillColor(idx % 2 === 0 ? 249 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 251 : 255);
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.25);
    doc.rect(marginX, y, contentWidth, rowH, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(75, 85, 99);
    doc.text(cleanLabel, marginX + 3.5, y + 5.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 18, 21);
    doc.text(valLines, marginX + labelColW + 4, y + 5.2);

    y += rowH;
  });

  y += 8;

  // Compatibility, Disciplines & Shipping Table
  ensureSpace(28);
  y = drawSectionHeading('COMPATIBILITAT, DISCIPLINES I ENVIAMENT', y);

  const logisticsRows: { label: string; value: string }[] = [
    {
      label: product.isUniversal ? 'Aplicacio / Us Universal' : 'Vehicles Compatibles',
      value: product.compatibility.join(' · '),
    },
    { label: 'Disciplines Aptes', value: product.disciplines.join(' · ') },
    {
      label: 'Termini i Agencia',
      value: `${product.shipping.deliveryTime} (${product.shipping.carrier})`,
    },
    {
      label: 'Cost d\'Enviament',
      value: `${product.shipping.cost} EUR${
        product.shipping.freeFrom ? ` (Gratuit a partir de ${product.shipping.freeFrom} EUR)` : ''
      }`,
    },
    {
      label: 'Disponibilitat Taller',
      value: product.inStockParcAssistencia
        ? 'En estoc al taller i parc d\'assistencia'
        : 'Fabricacio / Comanda directa a fabrica',
    },
  ];

  logisticsRows.forEach((row, idx) => {
    const cleanLabel = sanitizePdfText(row.label);
    const cleanValue = sanitizePdfText(row.value || '-');
    const valLines = doc.splitTextToSize(cleanValue, valueColW);
    const rowH = Math.max(8, valLines.length * 4.2 + 4);

    ensureSpace(rowH + 2);

    doc.setFillColor(idx % 2 === 0 ? 249 : 255, idx % 2 === 0 ? 250 : 255, idx % 2 === 0 ? 251 : 255);
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(0.25);
    doc.rect(marginX, y, contentWidth, rowH, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(75, 85, 99);
    doc.text(cleanLabel, marginX + 3.5, y + 5.2);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(17, 18, 21);
    doc.text(valLines, marginX + labelColW + 4, y + 5.2);

    y += rowH;
  });

  drawFooterOnAllPages(
    doc,
    `Fitxa Tecnica ${product.sku} · Preus actualitzats 2026 · Descarregat: ${downloadedAt}`
  );

  const safeSku = product.sku.replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`FitxaTecnica_${safeSku}_2026.pdf`);
}

export interface FullCatalogPdfCategory {
  number: string;
  label: string;
  shortDesc: string;
  products: ProductItem[];
}

export interface FullCatalogPdfOptions {
  coverTitle: string;
  coverSubtitle: string;
  editionLabel: string;
  indexTitle: string;
  backTitle: string;
  backAddress: string;
  backContact: string;
  fileName: string;
  categories: FullCatalogPdfCategory[];
}

export async function generateFullCatalogPdf(options: FullCatalogPdfOptions): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2;
  const logo = await loadImageAsDataUrl('/assets/aistudio/logo_final_nobg.png', 'image/png');

  // --- PAGE 1: COVER ---
  doc.setFillColor(17, 18, 21);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  doc.setFillColor(225, 6, 0);
  doc.rect(0, 0, pageWidth, 8, 'F');
  doc.setFillColor(255, 209, 0);
  doc.rect(0, 8, pageWidth, 2, 'F');

  if (logo) {
    const ratio = Math.min(48 / logo.width, 32 / logo.height);
    doc.addImage(logo.dataUrl, 'PNG', marginX, 24, logo.width * ratio, logo.height * ratio);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(255, 209, 0);
  doc.text('PREPARADORS ESPORTIUS S.A.', marginX, 72);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(28);
  doc.setTextColor(255, 255, 255);
  const coverLines = doc.splitTextToSize(sanitizePdfText(options.coverTitle.toUpperCase()), contentWidth);
  doc.text(coverLines, marginX, 94);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(209, 213, 219);
  const subLines = doc.splitTextToSize(sanitizePdfText(options.coverSubtitle), contentWidth);
  doc.text(subLines, marginX, 122);

  doc.setFillColor(225, 6, 0);
  doc.rect(marginX, 146, 56, 1.5, 'F');

  const totalProducts = options.categories.reduce((acc, c) => acc + c.products.length, 0);
  doc.setFont('courier', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(255, 209, 0);
  doc.text(sanitizePdfText(`${options.editionLabel} · ${totalProducts} PRODUCTS · 12 CHAPTERS`), marginX, 160);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(156, 163, 175);
  doc.text(sanitizePdfText(options.backAddress), marginX, pageHeight - 28);
  doc.text(sanitizePdfText(options.backContact), marginX, pageHeight - 22);

  // --- PAGE 2: INDEX ---
  doc.addPage();
  drawCorporateHeader(doc, logo, 'EDITION', '2026');
  let y = 52;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(17, 18, 21);
  doc.text(sanitizePdfText(options.indexTitle.toUpperCase()), marginX, y);
  y += 10;

  options.categories.forEach((cat, idx) => {
    doc.setFillColor(idx % 2 === 0 ? 248 : 255, idx % 2 === 0 ? 249 : 255, idx % 2 === 0 ? 250 : 255);
    doc.setDrawColor(225, 228, 232);
    doc.rect(marginX, y, contentWidth, 14, 'FD');

    doc.setFillColor(225, 6, 0);
    doc.rect(marginX, y, 10, 14, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(cat.number, marginX + 5, y + 8.5, { align: 'center' });

    doc.setTextColor(17, 18, 21);
    doc.setFontSize(10);
    doc.text(sanitizePdfText(cat.label), marginX + 14, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(75, 85, 99);
    doc.text(sanitizePdfText(cat.shortDesc), marginX + 14, y + 11);

    doc.setFont('courier', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(180, 83, 9);
    doc.text(`${cat.products.length} ref.`, pageWidth - marginX - 4, y + 8.5, { align: 'right' });

    y += 16;
  });

  // --- CATEGORY PRODUCT PAGES ---
  for (const cat of options.categories) {
    doc.addPage();
    drawCorporateHeader(doc, logo, 'CHAPTER', cat.number);
    y = 48;

    doc.setFillColor(17, 18, 21);
    doc.rect(marginX, y, contentWidth, 13, 'F');
    doc.setFillColor(225, 6, 0);
    doc.rect(marginX, y, 3, 13, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(255, 255, 255);
    doc.text(sanitizePdfText(`${cat.number}. ${cat.label.toUpperCase()}`), marginX + 6, y + 8.2);
    y += 17;

    for (let i = 0; i < cat.products.length; i++) {
      const p = cat.products[i];
      const descLines = doc.splitTextToSize(sanitizePdfText(p.shortDesc), contentWidth - 40);
      const rowH = Math.max(18, 12 + descLines.length * 3.6);

      if (y + rowH > pageHeight - 20) {
        doc.addPage();
        drawCorporateHeader(doc, logo, 'CHAPTER', cat.number);
        y = 48;
      }

      doc.setFillColor(i % 2 === 0 ? 255 : 248, i % 2 === 0 ? 255 : 249, i % 2 === 0 ? 255 : 251);
      doc.setDrawColor(220, 224, 230);
      doc.setLineWidth(0.25);
      doc.rect(marginX, y, contentWidth, rowH, 'FD');

      doc.setFont('courier', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(225, 6, 0);
      doc.text(sanitizePdfText(`${p.brand} · ${p.sku} · ${p.fiaStandard}`), marginX + 3, y + 4.8);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(17, 18, 21);
      doc.text(sanitizePdfText(p.name).slice(0, 72), marginX + 3, y + 9.2);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.6);
      doc.setTextColor(75, 85, 99);
      doc.text(descLines, marginX + 3, y + 13.4);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(17, 18, 21);
      doc.text(sanitizePdfText(`${p.priceEstimate.toLocaleString('ca-ES')} EUR`), pageWidth - marginX - 3, y + 9, {
        align: 'right',
      });

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.8);
      doc.setTextColor(107, 114, 128);
      doc.text(sanitizePdfText(p.fiaStandard).slice(0, 22), pageWidth - marginX - 3, y + 13.5, {
        align: 'right',
      });

      y += rowH + 2;
    }
  }

  // --- FINAL PAGE: BACK COVER ---
  doc.addPage();
  doc.setFillColor(17, 18, 21);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
  doc.setFillColor(225, 6, 0);
  doc.rect(0, pageHeight - 8, pageWidth, 8, 'F');
  if (logo) {
    const ratio = Math.min(44 / logo.width, 30 / logo.height);
    doc.addImage(logo.dataUrl, 'PNG', pageWidth / 2 - (logo.width * ratio) / 2, 70, logo.width * ratio, logo.height * ratio);
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(255, 255, 255);
  doc.text('PREPARADORS ESPORTIUS S.A.', pageWidth / 2, 118, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(255, 209, 0);
  doc.text(sanitizePdfText(options.backTitle), pageWidth / 2, 128, { align: 'center' });
  doc.setTextColor(209, 213, 219);
  doc.setFontSize(9.5);
  doc.text(sanitizePdfText(options.backAddress), pageWidth / 2, 145, { align: 'center' });
  doc.text(sanitizePdfText(options.backContact), pageWidth / 2, 152, { align: 'center' });

  doc.save(options.fileName);
}
