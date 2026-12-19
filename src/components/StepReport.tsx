import React, { useMemo, useState } from 'react';
import { ArrowLeft, Download, Loader2, Printer } from 'lucide-react';
import type {
  HypothesisChoice,
  HypothesisStatus,
  RecordedResult,
  RecordedCategoryKey,
  StepId,
  ToastMessage,
} from '../types/lab';
import {
  CATEGORIES,
  getEntropyBarColor,
  getPrintBadgeClasses,
  RECORDED_KEYS,
} from '../utils/passwordEngine';
import { exportReportPdf } from '../utils/exportPdf';
import { soundEngine } from '../utils/sound';

interface StepReportProps {
  studentName: string;
  studentClass: string;
  studentGroup: string;
  hypothesisQ1: HypothesisChoice;
  hypothesisReason: string;
  hypothesisVerified: HypothesisStatus;
  records: Record<RecordedCategoryKey, RecordedResult | null>;
  rules: string;
  summary: string;
  onGoToStep: (step: StepId) => void;
  onNotify: (text: string, type: ToastMessage['type']) => void;
}

export const StepReport: React.FC<StepReportProps> = ({
  studentName,
  studentClass,
  studentGroup,
  hypothesisQ1,
  hypothesisReason,
  hypothesisVerified,
  records,
  rules,
  summary,
  onGoToStep,
  onNotify,
}) => {
  const [isExporting, setIsExporting] = useState(false);

  const inIframe = useMemo(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  }, []);

  const handleDownloadPdf = () => {
    if (isExporting) return;
    soundEngine.play('primary');
    setIsExporting(true);
    try {
      const { filename } = exportReportPdf({
        studentName,
        studentClass,
        studentGroup,
        hypothesisQ1,
        hypothesisReason,
        hypothesisVerified,
        records,
        rules,
        summary,
      });
      soundEngine.play('success');
      onNotify(`Laporan PDF berhasil diunduh: ${filename}`, 'success');
    } catch {
      soundEngine.play('error');
      onNotify('Gagal membuat file PDF. Silakan coba lagi.', 'danger');
    } finally {
      window.setTimeout(() => setIsExporting(false), 300);
    }
  };

  const handlePrint = () => {
    soundEngine.play('click');
    if (inIframe) {
      onNotify(
        'Dialog cetak dapat diblokir di mode pratinjau. Gunakan tombol Unduh PDF (A4) untuk menyimpan langsung.',
        'info'
      );
    }
    try {
      window.print();
    } catch {
      onNotify(
        'Browser tidak dapat membuka dialog cetak di pratinjau ini. Silakan klik Unduh PDF (A4).',
        'warning'
      );
    }
  };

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

  const maxEntropy = Math.max(
    85,
    ...RECORDED_KEYS.map((key) => (records[key] ? records[key]!.entropy : 0))
  );

  const q1Text =
    hypothesisQ1 === 'A'
      ? '(A) Password pendek dengan simbol rumit (a@9!)'
      : hypothesisQ1 === 'B'
        ? '(B) Password panjang huruf kecil saja (kucingtidur)'
        : '-';

  return (
    <div className="space-y-6">
      {/* Cyber Print Toolbar */}
      <div className="cyber-card-glow rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 no-print">
        <div>
          <h2
            className="font-bold text-slate-900 dark:text-white text-base sm:text-lg"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Pratinjau Laporan Praktikum (A4)
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
            Pastikan Identitas Murid, data percobaan, dan kesimpulan sudah lengkap. Klik{' '}
            <strong className="text-slate-800 dark:text-slate-200">Unduh PDF (A4)</strong> untuk
            langsung menyimpan file PDF{inIframe ? ' (disarankan di pratinjau ini)' : ''}.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.play('click');
              onGoToStep(4);
            }}
            className="btn-cyber-outline h-11 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Edit Analisis</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="btn-cyber-outline h-11 px-4 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>Cetak</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isExporting}
            className="btn-cyber-glow h-11 px-5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 whitespace-nowrap cursor-pointer disabled:opacity-70 disabled:cursor-wait"
          >
            {isExporting ? (
              <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
            ) : (
              <Download className="w-4 h-4 shrink-0" />
            )}
            <span>{isExporting ? 'Menyiapkan PDF...' : 'Unduh PDF (A4)'}</span>
          </button>
        </div>
      </div>

      {/* Formal White A4 Print Document Preview */}
      <article
        id="report-container"
        className="bg-white text-slate-900 rounded-2xl border-2 border-slate-300 dark:border-cyan-400/35 shadow-[0_14px_38px_rgba(15,23,42,0.12)] dark:shadow-[0_18px_50px_rgba(0,0,0,0.45)] p-6 sm:p-10 max-w-4xl mx-auto space-y-6"
      >
        <header className="border-b-2 border-[#0b1f4d] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-bold tracking-wider text-[#0284c7] uppercase">
              Laporan Praktikum Laboratorium Virtual Informatika
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0b1f4d] mt-1">
              Kekuatan Password &amp; Simulasi Brute Force
            </h1>
          </div>
          <div className="text-xs text-slate-700 sm:text-right space-y-0.5 shrink-0">
            <div>
              <strong>Nama Murid:</strong> {studentName || '(Belum diisi)'}
            </div>
            <div>
              <strong>Kelas:</strong> {studentClass || '(Belum diisi)'}
            </div>
            <div>
              <strong>Absen / Kelompok:</strong> {studentGroup || '(Belum diisi)'}
            </div>
            <div>
              <strong>Tanggal:</strong> {today}
            </div>
          </div>
        </header>

        <section className="print-break-inside space-y-1.5">
          <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0b1f4d] border-b border-slate-200 pb-1">
            A. Hipotesis Awal &amp; Verifikasi
          </h3>
          <div className="text-xs sm:text-sm text-slate-800 space-y-1 pl-1">
            <div>
              1. Dugaan awal lebih kuat: <strong>{q1Text}</strong>
            </div>
            <div>
              2. Alasan dugaan awal: <em>&ldquo;{hypothesisReason || '-'}&rdquo;</em>
            </div>
            <div>
              3. Status verifikasi hipotesis:{' '}
              <strong>{hypothesisVerified || 'Belum dipilih'}</strong>
            </div>
          </div>
        </section>

        <section className="print-break-inside space-y-2">
          <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0b1f4d] border-b border-slate-200 pb-1">
            B. Tabel Hasil Eksperimen
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs border border-slate-300 tabular-nums">
              <thead>
                <tr className="bg-slate-100 text-[#0b1f4d]">
                  <th className="p-2 border border-slate-300 font-bold">Kategori</th>
                  <th className="p-2 border border-slate-300 font-bold">Password</th>
                  <th className="p-2 border border-slate-300 font-bold text-center">L</th>
                  <th className="p-2 border border-slate-300 font-bold text-center">N</th>
                  <th className="p-2 border border-slate-300 font-bold text-center">Entropi</th>
                  <th className="p-2 border border-slate-300 font-bold">Estimasi Waktu Retas</th>
                  <th className="p-2 border border-slate-300 font-bold text-center">Keamanan</th>
                </tr>
              </thead>
              <tbody>
                {RECORDED_KEYS.map((key) => {
                  const rec = records[key];
                  const cat = CATEGORIES[key];
                  if (!rec) {
                    return (
                      <tr key={key}>
                        <td className="p-2 border border-slate-300 font-bold">
                          {cat.short}: {cat.name}
                        </td>
                        <td
                          colSpan={6}
                          className="p-2 border border-slate-300 italic text-slate-400"
                        >
                          Belum diuji
                        </td>
                      </tr>
                    );
                  }
                  return (
                    <tr key={key}>
                      <td className="p-2 border border-slate-300 font-bold">{rec.categoryName}</td>
                      <td className="p-2 border border-slate-300 font-mono">{rec.password}</td>
                      <td className="p-2 border border-slate-300 text-center font-mono">{rec.L}</td>
                      <td className="p-2 border border-slate-300 text-center font-mono">{rec.N}</td>
                      <td className="p-2 border border-slate-300 text-center font-mono font-bold whitespace-nowrap">
                        {rec.entropy} bit
                      </td>
                      <td className="p-2 border border-slate-300">
                        {rec.time} ({rec.hardware})
                      </td>
                      <td className="p-2 border border-slate-300 text-center whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-0.5 rounded border font-bold whitespace-nowrap ${getPrintBadgeClasses(
                            rec.strengthTone
                          )}`}
                        >
                          {rec.statusLabel}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section className="print-break-inside space-y-2.5">
          <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0b1f4d] border-b border-slate-200 pb-1">
            C. Grafik Perbandingan Entropi (bit)
          </h3>
          <div className="space-y-2.5 p-4 rounded-xl bg-slate-50 border border-slate-200 tabular-nums">
            {RECORDED_KEYS.map((key) => {
              const rec = records[key];
              const cat = CATEGORIES[key];
              const val = rec ? rec.entropy : 0;
              const pct = Math.min(100, (val / maxEntropy) * 100);
              return (
                <div key={key}>
                  <div className="flex justify-between text-[11px] font-bold mb-1">
                    <span className="text-[#0b1f4d]">
                      {cat.short}: {cat.name}
                    </span>
                    <span className="font-mono text-[#0b1f4d]">
                      {rec ? `${val} bit` : 'Belum diuji'}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-white rounded-full overflow-hidden border border-slate-300">
                    <div
                      className={`h-full rounded-full ${rec ? getEntropyBarColor(val) : 'bg-slate-200'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="print-break-inside space-y-2.5">
          <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#0b1f4d] border-b border-slate-200 pb-1">
            D. Rumusan Aturan Password Aman &amp; Kesimpulan
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-bold text-[#0b1f4d] mb-1">Aturan Membuat Password Aman:</div>
              <div className="text-slate-800 whitespace-pre-line">
                {rules.trim() || '(Belum diisi oleh murid)'}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-bold text-[#0b1f4d] mb-1">Kesimpulan Praktikum:</div>
              <div className="text-slate-800 whitespace-pre-line">
                {summary.trim() || '(Belum diisi oleh murid)'}
              </div>
            </div>
          </div>
        </section>

        <footer className="pt-6 mt-6 border-t border-slate-200 grid grid-cols-2 gap-6 text-xs text-slate-700 print-break-inside">
          <div className="text-center">
            <div className="mb-14">
              Mengetahui,
              <br />
              Guru Pengampu Informatika
            </div>
            <div className="inline-block px-6 min-w-[160px] tracking-widest text-slate-400 font-bold">
              ........................
            </div>
          </div>
          <div className="text-center">
            <div className="mb-14">
              {shortDate}
              <br />
              Praktikan / Murid
            </div>
            <div
              className={`font-bold inline-block px-6 min-w-[160px] ${
                studentName
                  ? 'text-[#0b1f4d] border-t border-slate-400 pt-1'
                  : 'tracking-widest text-slate-400'
              }`}
            >
              {studentName || '........................'}
            </div>
          </div>
        </footer>
      </article>
    </div>
  );
};
