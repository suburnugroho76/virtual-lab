import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Binary,
  Cpu,
  Gauge,
  KeyRound,
  ShieldAlert,
} from 'lucide-react';
import type { StepId } from '../types/lab';
import { HARDWARE } from '../utils/passwordEngine';
import { soundEngine } from '../utils/sound';

const ENTROPY_IMG = '/src/assets/images/cyber_entropy_core_1797647046107.jpg';
const CLUSTER_IMG = '/src/assets/images/cyber_compute_cluster_1797647047285.jpg';

interface StepTheoryProps {
  onGoToStep: (step: StepId) => void;
}

export const StepTheory: React.FC<StepTheoryProps> = ({ onGoToStep }) => {
  const [entropyImgErr, setEntropyImgErr] = useState(false);
  const [clusterImgErr, setClusterImgErr] = useState(false);

  return (
    <div className="space-y-8">
      {/* Intro & Visual Core Split */}
      <section className="cyber-card-glow rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-mono font-semibold text-sky-700 dark:text-cyan-300">
            Tahap 2 · Landasan Teori
          </div>
          <h2
            className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            Konsep Matematika Keamanan Password
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            Kekuatan sebuah kata sandi tidak dinilai dari seberapa unik kelihatannya bagi manusia,
            melainkan dari seberapa besar{' '}
            <strong className="text-sky-800 dark:text-cyan-200">ruang kombinasi</strong> dan{' '}
            <strong className="text-sky-800 dark:text-cyan-200">entropi</strong> yang harus
            dipecahkan oleh komputer.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 font-mono text-xs sm:text-sm">
            <div className="rounded-xl bg-sky-50/80 dark:bg-[#050c1b] border border-sky-200 dark:border-cyan-500/25 p-4">
              <div className="text-slate-600 dark:text-slate-400 text-xs mb-1">
                Rumus Ruang Kunci
              </div>
              <div className="text-sky-700 dark:text-cyan-300 font-bold text-base">
                Kombinasi = N^L
              </div>
            </div>
            <div className="rounded-xl bg-sky-50/80 dark:bg-[#050c1b] border border-sky-200 dark:border-cyan-500/25 p-4">
              <div className="text-slate-600 dark:text-slate-400 text-xs mb-1">
                Rumus Entropi (bit)
              </div>
              <div className="text-sky-700 dark:text-cyan-300 font-bold text-base">
                E = L × log₂(N)
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative rounded-xl overflow-hidden border border-sky-300/80 dark:border-cyan-400/30 bg-[#050b16] aspect-[4/3] shadow-md dark:shadow-none">
            {!entropyImgErr ? (
              <img
                src={ENTROPY_IMG}
                alt="Visualisasi inti kubus entropi kriptografi bernuansa neon cyan"
                referrerPolicy="no-referrer"
                onError={() => setEntropyImgErr(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#07182d] to-[#040914]">
                <KeyRound className="w-16 h-16 text-cyan-400/75" />
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040914] via-[#040914]/60 to-transparent p-3.5 text-xs font-mono text-cyan-200">
              Lapisan Enkripsi &amp; Entropi Bit
            </div>
          </div>
        </div>
      </section>

      {/* 3 Concept Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="cyber-card rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-cyan-400/15 border border-sky-300 dark:border-cyan-400/40 text-sky-700 dark:text-cyan-300 flex items-center justify-center shadow-[0_4px_12px_rgba(2,132,199,0.12)] dark:shadow-[0_0_16px_rgba(0,240,255,0.18)]">
              <Binary className="w-5 h-5" />
            </div>
            <h3
              className="font-bold text-lg text-slate-900 dark:text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Ruang Kunci (N^L)
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Total kemungkinan kata sandi dihitung dari jumlah himpunan karakter (
              <strong className="text-slate-900 dark:text-white">N</strong>) dipangkatkan panjang
              karakter (<strong className="text-slate-900 dark:text-white">L</strong>).
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20 p-4 font-mono text-xs space-y-2 tabular-nums">
            <div className="flex justify-between">
              <span className="text-slate-700 dark:text-slate-300">Angka (0–9)</span>
              <span className="text-sky-700 dark:text-cyan-300 font-bold">N = 10</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-700 dark:text-slate-300">Huruf kecil (a–z)</span>
              <span className="text-sky-700 dark:text-cyan-300 font-bold">N = 26</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-700 dark:text-slate-300">Huruf besar (A–Z)</span>
              <span className="text-sky-700 dark:text-cyan-300 font-bold">N = 26</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-700 dark:text-slate-300">Simbol (!@#...)</span>
              <span className="text-sky-700 dark:text-cyan-300 font-bold">N = 32</span>
            </div>
          </div>
        </article>

        <article className="cyber-card rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-xl bg-cyan-100 dark:bg-sky-400/15 border border-cyan-300 dark:border-sky-400/40 text-cyan-700 dark:text-sky-300 flex items-center justify-center shadow-[0_4px_12px_rgba(6,182,212,0.12)] dark:shadow-[0_0_16px_rgba(56,189,248,0.18)]">
              <Gauge className="w-5 h-5" />
            </div>
            <h3
              className="font-bold text-lg text-slate-900 dark:text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Entropi Password (E)
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Mengukur tingkat ketidakpastian kata sandi dalam satuan <em>bit</em> dengan rumus{' '}
              <strong className="text-slate-900 dark:text-white font-mono">E = L × log₂(N)</strong>.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20 p-4 text-xs space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-bold text-rose-700 dark:text-rose-300 tabular-nums">
                &lt; 36 bit
              </span>
              <span className="text-slate-700 dark:text-slate-300">Sangat Lemah / Lemah</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-bold text-amber-700 dark:text-amber-300 tabular-nums">
                36 – 59 bit
              </span>
              <span className="text-slate-700 dark:text-slate-300">Sedang</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                60 – 79 bit
              </span>
              <span className="text-slate-700 dark:text-slate-300">Kuat</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono font-bold text-sky-700 dark:text-cyan-300 tabular-nums">
                &ge; 80 bit
              </span>
              <span className="text-slate-700 dark:text-slate-300">Sangat Kuat</span>
            </div>
          </div>
        </article>

        <article className="cyber-card rounded-2xl p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-400/15 border border-orange-300 dark:border-orange-400/40 text-orange-700 dark:text-orange-300 flex items-center justify-center shadow-[0_4px_12px_rgba(249,115,22,0.12)] dark:shadow-[0_0_16px_rgba(249,115,22,0.18)]">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3
              className="font-bold text-lg text-slate-900 dark:text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Brute Force vs Dictionary
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong className="text-slate-900 dark:text-white">Brute Force</strong> mencoba semua
              kombinasi satu per satu.{' '}
              <strong className="text-slate-900 dark:text-white">Dictionary Attack</strong> langsung
              menebak kata umum &amp; tanggal lahir sehingga jebol dalam hitungan milidetik.
            </p>
          </div>
          <div className="rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-300 dark:border-rose-500/35 p-4 text-xs text-rose-800 dark:text-rose-200 leading-relaxed">
            <strong className="block mb-1 text-rose-700 dark:text-rose-300">
              Contoh rentan Dictionary:
            </strong>
            <span className="font-mono">123456 · password · qwerty · admin · tanggal lahir</span>
          </div>
        </article>
      </section>

      {/* Hardware Speed Table & Cluster Visual */}
      <section className="cyber-card-glow rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <div className="relative rounded-xl overflow-hidden border border-sky-300/80 dark:border-cyan-400/30 bg-[#050b16] aspect-[4/3] shadow-md dark:shadow-none">
              {!clusterImgErr ? (
                <img
                  src={CLUSTER_IMG}
                  alt="Klaster server komputasi GPU berkecepatan tinggi bernuansa neon cyan"
                  referrerPolicy="no-referrer"
                  onError={() => setClusterImgErr(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#07182d] to-[#040914]">
                  <Cpu className="w-16 h-16 text-cyan-400/75" />
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div>
              <h3
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Perbandingan Kecepatan Perangkat Penyerang
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Estimasi waktu retas sangat dipengaruhi oleh kecepatan perangkat keras dalam mencoba
                kombinasi per detik.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-sky-200 dark:border-cyan-500/25">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-sky-100/80 dark:bg-cyan-500/10 text-sky-900 dark:text-cyan-200 text-xs font-mono border-b border-sky-200 dark:border-cyan-500/25">
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Jenis Perangkat</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Kecepatan Tebakan</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Notasi Ilmiah</th>
                    <th className="py-3 px-4 font-semibold">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-sky-100 dark:divide-cyan-500/15 bg-white dark:bg-[#040a17]/75 tabular-nums">
                  {(['pc', 'gpu', 'super'] as const).map((key) => {
                    const hw = HARDWARE[key];
                    const accent =
                      key === 'pc'
                        ? 'text-sky-700 dark:text-sky-300'
                        : key === 'gpu'
                          ? 'text-cyan-700 dark:text-cyan-300'
                          : 'text-orange-700 dark:text-orange-300';
                    return (
                      <tr
                        key={key}
                        className="hover:bg-sky-50/70 dark:hover:bg-cyan-500/5 transition-colors"
                      >
                        <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                          {hw.name}
                        </td>
                        <td className={`py-3.5 px-4 font-mono font-bold whitespace-nowrap ${accent}`}>
                          {hw.key === 'pc'
                            ? '1 Juta / detik'
                            : hw.key === 'gpu'
                              ? '1 Miliar / detik'
                              : '100 Miliar / detik'}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
                          {hw.scientific}
                        </td>
                        <td className="py-3.5 px-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 min-w-[200px]">
                          {hw.note}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-sky-200/80 dark:border-cyan-500/15 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.play('click');
              onGoToStep(1);
            }}
            className="btn-cyber-outline h-11 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Kembali ke Beranda</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('primary');
              onGoToStep(3);
            }}
            className="btn-cyber-glow h-11 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Lanjut ke Ruang Eksperimen</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
