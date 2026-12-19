import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Lightbulb,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import type {
  CategoryKey,
  HypothesisChoice,
  HypothesisStatus,
  RecordedCategoryKey,
  RecordedResult,
  StepId,
} from '../types/lab';
import {
  CATEGORIES,
  getEntropyBarColor,
  getEntropyGlowShadow,
  getStatusBadgeClasses,
  RECORDED_KEYS,
} from '../utils/passwordEngine';
import { soundEngine } from '../utils/sound';

interface StepAnalysisProps {
  records: Record<RecordedCategoryKey, RecordedResult | null>;
  hypothesisQ1: HypothesisChoice;
  hypothesisReason: string;
  hypothesisVerified: HypothesisStatus;
  rules: string;
  summary: string;
  onChangeVerified: (status: HypothesisStatus) => void;
  onChangeRules: (value: string) => void;
  onChangeSummary: (value: string) => void;
  onDeleteRecord: (key: RecordedCategoryKey) => void;
  onResetAll: () => void;
  onTestCategory: (key: CategoryKey) => void;
  onGoToStep: (step: StepId) => void;
}

export const StepAnalysis: React.FC<StepAnalysisProps> = ({
  records,
  hypothesisQ1,
  hypothesisReason,
  hypothesisVerified,
  rules,
  summary,
  onChangeVerified,
  onChangeRules,
  onChangeSummary,
  onDeleteRecord,
  onResetAll,
  onTestCategory,
  onGoToStep,
}) => {
  const maxEntropy = Math.max(
    85,
    ...RECORDED_KEYS.map((key) => (records[key] ? records[key]!.entropy : 0))
  );

  const q1Label =
    hypothesisQ1 === 'A'
      ? '(A) Password pendek dengan simbol rumit (a@9!, 4 karakter)'
      : hypothesisQ1 === 'B'
        ? '(B) Password panjang huruf kecil saja (kucingtidur, 11 karakter)'
        : 'Belum dipilih';

  return (
    <div className="space-y-6">
      {/* Data Table Card */}
      <section className="cyber-card-glow rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-mono font-semibold text-sky-700 dark:text-cyan-300">
              Tahap 4 · Pengolahan Data
            </div>
            <h2
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Tabel Perbandingan Hasil Uji
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.play('warning');
                onResetAll();
              }}
              className="h-10 px-3.5 rounded-lg border border-rose-300 dark:border-rose-500/45 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-rose-700 dark:text-rose-200 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span>Reset Data</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.play('primary');
                onGoToStep(3);
              }}
              className="btn-cyber-glow h-10 px-4 rounded-lg text-xs font-bold flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Tambah / Ulangi Uji</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-sky-200 dark:border-cyan-500/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-sky-100/80 dark:bg-cyan-500/10 text-sky-900 dark:text-cyan-200 text-xs font-mono border-b border-sky-200 dark:border-cyan-500/25">
                <th className="py-3 px-3 font-semibold">Kategori</th>
                <th className="py-3 px-3 font-semibold whitespace-nowrap">Password</th>
                <th className="py-3 px-2 font-semibold text-center">L</th>
                <th className="py-3 px-2 font-semibold text-center">N</th>
                <th className="py-3 px-2.5 font-semibold text-center whitespace-nowrap">Entropi</th>
                <th className="py-3 px-2.5 font-semibold whitespace-nowrap">Perangkat</th>
                <th className="py-3 px-3 font-semibold">Estimasi Waktu</th>
                <th className="py-3 px-2.5 font-semibold text-center whitespace-nowrap">Keamanan</th>
                <th className="py-3 px-2.5 font-semibold text-center whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-100 dark:divide-cyan-500/15 bg-white dark:bg-[#040a17]/70 tabular-nums">
              {RECORDED_KEYS.map((key) => {
                const rec = records[key];
                const cat = CATEGORIES[key];
                if (!rec) {
                  return (
                    <tr key={key} className="text-slate-500">
                      <td className="py-3 px-3 font-semibold text-slate-700 dark:text-slate-300 text-xs sm:text-sm min-w-[140px]">
                        {cat.short}: {cat.name}
                      </td>
                      <td colSpan={7} className="py-3 px-3 text-xs italic">
                        Belum ada data untuk kategori ini.
                      </td>
                      <td className="py-3 px-2.5 text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.play('click');
                            onTestCategory(key);
                          }}
                          className="text-xs font-bold text-sky-700 dark:text-cyan-300 hover:text-sky-900 dark:hover:text-cyan-100 underline underline-offset-4 cursor-pointer"
                        >
                          Uji
                        </button>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr
                    key={key}
                    className="hover:bg-sky-50/70 dark:hover:bg-cyan-500/5 transition-colors"
                  >
                    <td className="py-3 px-3 font-semibold text-slate-900 dark:text-white text-xs sm:text-sm leading-snug min-w-[145px]">
                      {rec.categoryName}
                    </td>
                    <td className="py-3 px-3 font-mono text-xs text-sky-800 dark:text-cyan-200 font-semibold whitespace-nowrap">
                      {rec.password}
                    </td>
                    <td className="py-3 px-2 text-center font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                      {rec.L}
                    </td>
                    <td className="py-3 px-2 text-center font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                      {rec.N}
                    </td>
                    <td className="py-3 px-2.5 text-center font-mono text-xs sm:text-sm font-bold text-sky-700 dark:text-cyan-300 whitespace-nowrap">
                      {rec.entropy} bit
                    </td>
                    <td className="py-3 px-2.5 text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {rec.hardware}
                    </td>
                    <td className="py-3 px-3 text-xs font-semibold text-slate-900 dark:text-white leading-snug min-w-[130px] max-w-[200px]">
                      {rec.time}
                    </td>
                    <td className="py-3 px-2.5 text-center whitespace-nowrap">
                      <span
                        className={`inline-block text-[11px] font-semibold px-2 py-0.5 rounded border whitespace-nowrap ${getStatusBadgeClasses(
                          rec.strengthTone
                        )}`}
                      >
                        {rec.statusLabel}
                      </span>
                    </td>
                    <td className="py-3 px-2.5 text-center whitespace-nowrap">
                      <button
                        type="button"
                        aria-label={`Hapus data ${cat.short}`}
                        onClick={() => {
                          soundEngine.play('warning');
                          onDeleteRecord(key);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:text-rose-900 dark:hover:text-rose-200 cursor-pointer whitespace-nowrap"
                      >
                        <Trash2 className="w-3.5 h-3.5 shrink-0" />
                        <span>Hapus</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Chart + Hypothesis Reflection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="cyber-card rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-start gap-3">
            <span className="w-9 h-9 rounded-lg bg-sky-100 dark:bg-cyan-400/12 border border-sky-300 dark:border-cyan-400/35 text-sky-700 dark:text-cyan-300 flex items-center justify-center shrink-0">
              <BarChart3 className="w-5 h-5" />
            </span>
            <div>
              <h3
                className="font-bold text-slate-900 dark:text-white text-base sm:text-lg"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Grafik Batang Perbandingan Entropi (bit)
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Semakin besar nilai entropi (bit), semakin lama waktu yang dibutuhkan mesin peretas.
              </p>
            </div>
          </div>

          <div className="space-y-4 tabular-nums">
            {RECORDED_KEYS.map((key) => {
              const rec = records[key];
              const cat = CATEGORIES[key];
              const val = rec ? rec.entropy : 0;
              const pct = Math.min(100, (val / maxEntropy) * 100);
              return (
                <div key={key} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="text-slate-800 dark:text-slate-200 truncate">
                      {cat.short}: {cat.name}
                    </span>
                    <span
                      className={`font-mono shrink-0 ${
                        rec ? 'text-sky-700 dark:text-cyan-300' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {rec ? `${val} bit` : 'Belum diuji'}
                    </span>
                  </div>
                  <div className="w-full h-3.5 bg-slate-200/90 dark:bg-[#030814] rounded-full overflow-hidden border border-slate-300/80 dark:border-slate-800">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        rec ? getEntropyBarColor(val) : 'bg-slate-300 dark:bg-slate-800'
                      }`}
                      style={{
                        width: `${pct}%`,
                        boxShadow: rec ? getEntropyGlowShadow(val) : undefined,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="cyber-card rounded-2xl p-5 sm:p-6 space-y-4">
          <h3
            className="font-bold text-slate-900 dark:text-white text-base sm:text-lg"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Verifikasi Hipotesis Awal
          </h3>

          <div className="space-y-3 text-sm">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Pilihan Dugaan Awalmu
              </div>
              <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{q1Label}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20">
              <div className="text-xs text-slate-600 dark:text-slate-400">Alasan Awalmu</div>
              <div className="text-slate-800 dark:text-slate-200 mt-0.5 italic">
                &ldquo;{hypothesisReason || 'Belum diisi'}&rdquo;
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-[#050c1b] border border-sky-200 dark:border-cyan-500/25 space-y-2.5">
            <div className="text-xs font-semibold text-sky-800 dark:text-cyan-200">
              Apakah dugaan awalmu terbukti?
            </div>
            <div className="flex flex-wrap gap-4">
              {(['Terbukti', 'Tidak Terbukti'] as const).map((status) => (
                <label
                  key={status}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 cursor-pointer"
                >
                  <input
                    type="radio"
                    name="hyp-status"
                    value={status}
                    checked={hypothesisVerified === status}
                    onChange={() => {
                      soundEngine.play('toggle');
                      onChangeVerified(status);
                    }}
                    className="accent-sky-600 dark:accent-cyan-400 w-4 h-4"
                  />
                  <span>
                    {status === 'Terbukti'
                      ? 'Terbukti sesuai data eksperimen'
                      : 'Tidak terbukti (berbeda dari dugaan awal)'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-sky-100/80 dark:bg-cyan-500/10 border border-sky-300 dark:border-cyan-400/35 text-xs text-slate-800 dark:text-cyan-100 leading-relaxed flex gap-3">
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" />
            <div>
              <strong className="block mb-1 text-sky-900 dark:text-cyan-200">
                Fakta Matematis (a@9! vs kucingtidur)
              </strong>
              Password{' '}
              <code className="font-mono font-bold text-orange-700 dark:text-orange-300">a@9!</code>{' '}
              (4 karakter: huruf kecil + angka + simbol, N=68) hanya memiliki entropi{' '}
              <strong className="tabular-nums">24.3 bit</strong> (atau 26.2 bit jika seluruh N=94
              dipakai), sedangkan{' '}
              <code className="font-mono font-bold text-sky-800 dark:text-cyan-300">
                kucingtidur
              </code>{' '}
              (11 huruf kecil, N=26) memiliki entropi <strong className="tabular-nums">51.7 bit</strong>
              . Artinya, <strong>panjang karakter (L)</strong> memberi dampak eksponensial paling
              besar.
            </div>
          </div>
        </section>
      </div>

      {/* Rules & Conclusion */}
      <section className="cyber-card-glow rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <h3
            className="font-bold text-slate-900 dark:text-white text-base sm:text-lg"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Perumusan Aturan Password Aman &amp; Kesimpulan
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Tuliskan minimal 3–4 aturan membuat kata sandi yang aman berdasarkan hasil percobaanmu.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="conclusion-rules"
              className="block text-xs font-semibold text-sky-800 dark:text-cyan-200"
            >
              Rumuskan Aturan Password Aman (Minimal 3–4 Poin)
            </label>
            <textarea
              id="conclusion-rules"
              rows={4}
              value={rules}
              onChange={(e) => onChangeRules(e.target.value)}
              placeholder={
                '1. Gunakan panjang minimal 12 karakter...\n2. Kombinasikan huruf besar, huruf kecil, angka, dan simbol...\n3. Hindari kata umum, nama sendiri, atau tanggal lahir...\n4. Gunakan password berbeda untuk setiap akun...'
              }
              className="w-full rounded-xl border border-sky-200 dark:border-cyan-500/25 bg-white dark:bg-[#040a17] p-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-sky-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-sky-500/20 dark:focus:ring-cyan-400/25 outline-none transition"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="conclusion-summary"
              className="block text-xs font-semibold text-sky-800 dark:text-cyan-200"
            >
              Kesimpulan Praktikum
            </label>
            <textarea
              id="conclusion-summary"
              rows={4}
              value={summary}
              onChange={(e) => onChangeSummary(e.target.value)}
              placeholder="Tuliskan kesimpulanmu mengenai pengaruh panjang (L), variasi karakter (N), dan kecepatan perangkat terhadap ketahanan kata sandi..."
              className="w-full rounded-xl border border-sky-200 dark:border-cyan-500/25 bg-white dark:bg-[#040a17] p-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-sky-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-sky-500/20 dark:focus:ring-cyan-400/25 outline-none transition"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-sky-200/80 dark:border-cyan-500/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.play('click');
              onGoToStep(3);
            }}
            className="btn-cyber-outline h-11 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Kembali ke Eksperimen</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('primary');
              onGoToStep(5);
            }}
            className="btn-cyber-glow h-11 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Buka Laporan Akhir</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
