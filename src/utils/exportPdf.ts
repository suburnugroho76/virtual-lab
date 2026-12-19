import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type {
  HypothesisChoice,
  HypothesisStatus,
  RecordedCategoryKey,
  RecordedResult,
} from '../types/lab';
import { CATEGORIES, RECORDED_KEYS } from './passwordEngine';

export interface ReportPdfData {
  studentName: string;
  studentClass: string;
  studentGroup: string;
  hypothesisQ1: HypothesisChoice;
  hypothesisReason: string;
  hypothesisVerified: HypothesisStatus;
  records: Record<RecordedCategoryKey, RecordedResult | null>;
  rules: string;
  summary: string;
}

type RgbColor = [number, number, number];

function getStrengthPdfColors(
  tone: RecordedResult['strengthTone']
): { fill: RgbColor; text: RgbColor } {
  switch (tone) {
    case 'weak':
      return { fill: [254, 226, 226], text: [153, 27, 27] };
    case 'medium':
      return { fill: [254, 243, 199], text: [120, 53, 15] };
    case 'strong':
      return { fill: [209, 250, 229], text: [6, 78, 59] };
    case 'very-strong':
      return { fill: [224, 242, 254], text: [12, 74, 110] };
    default:
      return { fill: [241, 245, 249], text: [71, 85, 105] };
  }
}

function getEntropyPdfBarColor(entropy: number): RgbColor {
  if (entropy < 36) return [244, 63, 94]; // rose-500
  if (entropy < 60) return [251, 191, 36]; // amber-400
  if (entropy < 80) return [16, 185, 129]; // emerald-500
  return [14, 165, 233]; // sky-500
}

function sanitizeFilenameSlug(name: string): string {
  return name
    .trim()
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 48);
}

export function exportReportPdf(data: ReportPdfData): { filename: string } {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2; // 182 mm
  const navy: RgbColor = [11, 31, 77]; // #0b1f4d
  const sky: RgbColor = [2, 132, 199]; // #0284c7
  const slate700: RgbColor = [51, 65, 85];
  const slate800: RgbColor = [30, 41, 59];
  const slate400: RgbColor = [148, 163, 184];
  const slate300: RgbColor = [203, 213, 225];
  const slate200: RgbColor = [226, 232, 240];
  const slate50: RgbColor = [248, 250, 252];

  const today = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const shortDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  let y = 16;

  // --- Header ---
  const leftMaxW = 114;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...sky);
  const eyebrowLines = doc.splitTextToSize(
    'LAPORAN PRAKTIKUM LABORATORIUM VIRTUAL INFORMATIKA',
    leftMaxW
  ) as string[];
  doc.text(eyebrowLines, marginX, y);
  const eyebrowBottom = y + eyebrowLines.length * 3.4;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13.8);
  doc.setTextColor(...navy);
  const titleLines = doc.splitTextToSize(
    'Kekuatan Password & Simulasi Brute Force',
    leftMaxW
  ) as string[];
  const titleStartY = eyebrowBottom + 2.4;
  doc.text(titleLines, marginX, titleStartY);
  const leftBottom = titleStartY + (titleLines.length - 1) * 5.6 + 1.5;

  // Right identity block
  const rightX = pageWidth - marginX;
  const identityRows: Array<[string, string]> = [
    ['Nama Murid: ', data.studentName.trim() || '(Belum diisi)'],
    ['Kelas: ', data.studentClass.trim() || '(Belum diisi)'],
    ['Absen / Kelompok: ', data.studentGroup.trim() || '(Belum diisi)'],
    ['Tanggal: ', today],
  ];
  let idY = y;
  doc.setFontSize(7.8);
  for (const [label, value] of identityRows) {
    const combined = `${label}${value}`;
    const wrapped = doc.splitTextToSize(combined, 64) as string[];
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...slate700);
    doc.text(wrapped, rightX, idY, { align: 'right' });
    idY += wrapped.length * 3.7;
  }

  y = Math.max(leftBottom, idY) + 3;
  doc.setDrawColor(...navy);
  doc.setLineWidth(0.75);
  doc.line(marginX, y, rightX, y);
  y += 8;

  const drawSectionHeading = (title: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...navy);
    doc.text(title, marginX, y);
    y += 1.6;
    doc.setDrawColor(...slate200);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, rightX, y);
    y += 4.8;
  };

  // --- Section A: Hypothesis ---
  drawSectionHeading('A. HIPOTESIS AWAL & VERIFIKASI');

  const q1Text =
    data.hypothesisQ1 === 'A'
      ? '(A) Password pendek dengan simbol rumit (a@9!)'
      : data.hypothesisQ1 === 'B'
        ? '(B) Password panjang huruf kecil saja (kucingtidur)'
        : '-';
  const reasonText = data.hypothesisReason.trim() ? `"${data.hypothesisReason.trim()}"` : '"-"';
  const verifiedText = data.hypothesisVerified || 'Belum dipilih';

  const hypItems = [
    `1. Dugaan awal lebih kuat: ${q1Text}`,
    `2. Alasan dugaan awal: ${reasonText}`,
    `3. Status verifikasi hipotesis: ${verifiedText}`,
  ];
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...slate800);
  for (const item of hypItems) {
    const lines = doc.splitTextToSize(item, contentWidth - 2) as string[];
    doc.text(lines, marginX + 1, y);
    y += lines.length * 4.3 + 0.8;
  }
  y += 3.5;

  // --- Section B: Experiment Table ---
  drawSectionHeading('B. TABEL HASIL EKSPERIMEN');

  const rowTones: Array<RecordedResult['strengthTone'] | null> = [];
  const tableBody = RECORDED_KEYS.map((key) => {
    const rec = data.records[key];
    const cat = CATEGORIES[key];
    if (!rec) {
      rowTones.push(null);
      return [
        { content: `${cat.short}: ${cat.name}`, styles: { fontStyle: 'bold' as const, textColor: slate800 } },
        {
          content: 'Belum diuji',
          colSpan: 6,
          styles: { fontStyle: 'italic' as const, textColor: slate400 },
        },
      ];
    }
    rowTones.push(rec.strengthTone);
    return [
      { content: rec.categoryName, styles: { fontStyle: 'bold' as const, textColor: slate800 } },
      { content: rec.password, styles: { font: 'courier' as const, textColor: slate800 } },
      { content: String(rec.L), styles: { font: 'courier' as const, halign: 'center' as const } },
      { content: String(rec.N), styles: { font: 'courier' as const, halign: 'center' as const } },
      {
        content: `${rec.entropy} bit`,
        styles: { font: 'courier' as const, fontStyle: 'bold' as const, halign: 'center' as const },
      },
      { content: `${rec.time} (${rec.hardware})` },
      { content: rec.statusLabel, styles: { fontStyle: 'bold' as const, halign: 'center' as const } },
    ];
  });

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    head: [['Kategori', 'Password', 'L', 'N', 'Entropi', 'Estimasi Waktu Retas', 'Keamanan']],
    body: tableBody,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 7.8,
      cellPadding: { top: 2.3, right: 2.4, bottom: 2.3, left: 2.4 },
      lineColor: slate300,
      lineWidth: 0.25,
      textColor: slate800,
      valign: 'middle',
      overflow: 'linebreak',
    },
    headStyles: {
      fillColor: [241, 245, 249],
      textColor: navy,
      fontStyle: 'bold',
      fontSize: 7.8,
      lineColor: slate300,
      lineWidth: 0.25,
    },
    columnStyles: {
      0: { cellWidth: 33 },
      1: { cellWidth: 30 },
      2: { cellWidth: 9, halign: 'center' },
      3: { cellWidth: 9, halign: 'center' },
      4: { cellWidth: 19, halign: 'center' },
      5: { cellWidth: 56 },
      6: { cellWidth: 26, halign: 'center' },
    },
    didParseCell: (hookData) => {
      if (hookData.section === 'head' && [2, 3, 4, 6].includes(hookData.column.index)) {
        hookData.cell.styles.halign = 'center';
      }
      if (hookData.section === 'body' && hookData.column.index === 6) {
        const tone = rowTones[hookData.row.index];
        if (tone) {
          const colors = getStrengthPdfColors(tone);
          hookData.cell.styles.fillColor = colors.fill;
          hookData.cell.styles.textColor = colors.text;
          hookData.cell.styles.fontStyle = 'bold';
        }
      }
    },
  });

  const lastAutoTable = (doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable;
  y = (lastAutoTable?.finalY ?? y + 32) + 8;

  // --- Section C: Entropy Bar Chart ---
  const chartBoxH = 44;
  if (y + 10 + chartBoxH > pageHeight - 16) {
    doc.addPage();
    y = 18;
  }

  drawSectionHeading('C. GRAFIK PERBANDINGAN ENTROPI (BIT)');

  const maxEntropy = Math.max(
    85,
    ...RECORDED_KEYS.map((key) => (data.records[key] ? data.records[key]!.entropy : 0))
  );

  doc.setFillColor(...slate50);
  doc.setDrawColor(...slate200);
  doc.setLineWidth(0.3);
  doc.roundedRect(marginX, y, contentWidth, chartBoxH, 2.2, 2.2, 'FD');

  let barY = y + 5.6;
  const barX = marginX + 4.5;
  const barW = contentWidth - 9;
  const barH = 3.1;

  for (const key of RECORDED_KEYS) {
    const rec = data.records[key];
    const cat = CATEGORIES[key];
    const val = rec ? rec.entropy : 0;
    const pct = Math.min(1, val / maxEntropy);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...navy);
    doc.text(`${cat.short}: ${cat.name}`, barX, barY);

    doc.setFont('courier', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...navy);
    doc.text(rec ? `${val} bit` : 'Belum diuji', barX + barW, barY, { align: 'right' });

    const trackY = barY + 1.5;
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(...slate300);
    doc.setLineWidth(0.25);
    doc.roundedRect(barX, trackY, barW, barH, 1.5, 1.5, 'FD');

    if (rec && pct > 0) {
      const fillW = Math.max(2.6, barW * pct);
      doc.setFillColor(...getEntropyPdfBarColor(val));
      doc.roundedRect(barX, trackY, fillW, barH, 1.5, 1.5, 'F');
    }

    barY += 9.8;
  }

  y += chartBoxH + 8;

  // --- Section D: Rules & Conclusion ---
  const gap = 5;
  const boxW = (contentWidth - gap) / 2;
  const boxPad = 4;
  const rulesText = data.rules.trim() || '(Belum diisi oleh murid)';
  const summaryText = data.summary.trim() || '(Belum diisi oleh murid)';

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  const rulesLines = doc.splitTextToSize(rulesText, boxW - boxPad * 2) as string[];
  const summaryLines = doc.splitTextToSize(summaryText, boxW - boxPad * 2) as string[];
  const maxLines = Math.max(rulesLines.length, summaryLines.length, 2);
  const boxH = Math.max(24, 11 + maxLines * 4.0);

  if (y + 10 + boxH > pageHeight - 16) {
    doc.addPage();
    y = 18;
  }

  drawSectionHeading('D. RUMUSAN ATURAN PASSWORD AMAN & KESIMPULAN');

  // Left card: Rules
  doc.setFillColor(...slate50);
  doc.setDrawColor(...slate200);
  doc.setLineWidth(0.3);
  doc.roundedRect(marginX, y, boxW, boxH, 2.2, 2.2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...navy);
  doc.text('Aturan Membuat Password Aman:', marginX + boxPad, y + 5.6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(...slate800);
  doc.text(rulesLines, marginX + boxPad, y + 10.6);

  // Right card: Summary
  const rightCardX = marginX + boxW + gap;
  doc.setFillColor(...slate50);
  doc.setDrawColor(...slate200);
  doc.setLineWidth(0.3);
  doc.roundedRect(rightCardX, y, boxW, boxH, 2.2, 2.2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...navy);
  doc.text('Kesimpulan Praktikum:', rightCardX + boxPad, y + 5.6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(...slate800);
  doc.text(summaryLines, rightCardX + boxPad, y + 10.6);

  y += boxH + 10;

  // --- Signature Footer (Generalized, no teacher name / school / city) ---
  if (y + 38 > pageHeight - 14) {
    doc.addPage();
    y = 22;
  }

  doc.setDrawColor(...slate200);
  doc.setLineWidth(0.35);
  doc.line(marginX, y, rightX, y);
  y += 9;

  const leftCenter = marginX + contentWidth * 0.25;
  const rightCenter = marginX + contentWidth * 0.75;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...slate700);
  doc.text('Mengetahui,', leftCenter, y, { align: 'center' });
  doc.text('Guru Pengampu Informatika', leftCenter, y + 4.4, { align: 'center' });

  doc.text(shortDate, rightCenter, y, { align: 'center' });
  doc.text('Praktikan / Murid', rightCenter, y + 4.4, { align: 'center' });

  const sigLineY = y + 24;

  // Teacher blank dotted signature
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.4);
  doc.setTextColor(...slate400);
  doc.text('........................', leftCenter, sigLineY, { align: 'center' });

  // Student signature
  const trimmedName = data.studentName.trim();
  if (trimmedName) {
    doc.setDrawColor(...slate400);
    doc.setLineWidth(0.3);
    const nameWidth = Math.max(46, Math.min(76, doc.getTextWidth(trimmedName) + 12));
    doc.line(rightCenter - nameWidth / 2, sigLineY - 3.6, rightCenter + nameWidth / 2, sigLineY - 3.6);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(...navy);
    doc.text(trimmedName, rightCenter, sigLineY + 0.2, { align: 'center' });
  } else {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.4);
    doc.setTextColor(...slate400);
    doc.text('........................', rightCenter, sigLineY, { align: 'center' });
  }

  const slug = sanitizeFilenameSlug(trimmedName);
  const filename = slug
    ? `Laporan-Praktikum-Password-${slug}.pdf`
    : 'Laporan-Praktikum-Password.pdf';

  doc.save(filename);
  return { filename };
}
