import React from 'react';
import {
  ArrowRight,
  Binary,
  BookOpen,
  CheckCircle2,
  Cpu,
  FlaskConical,
  ShieldAlert,
} from 'lucide-react';
import type { HypothesisChoice, StepId } from '../types/lab';
import { HeroCyberVisual } from './HeroCyberVisual';
import { soundEngine } from '../utils/sound';

const BACKDROP_IMAGE = '/src/assets/images/cyber_grid_backdrop_1797647046665.jpg';

interface StepHomeProps {
  q1: HypothesisChoice;
  reason: string;
  onChangeQ1: (choice: HypothesisChoice) => void;
  onChangeReason: (reason: string) => void;
  onGoToStep: (step: StepId) => void;
}

export const StepHome: React.FC<StepHomeProps> = ({
  q1,
  reason,
  onChangeQ1,
  onChangeReason,
  onGoToStep,
}) => {
  return (
    <div className="space-y-8">
      {/* Hero Banner (stays rich dark cyber obsidian in both themes for holographic artwork contrast) */}
      <section className="rounded-2xl overflow-hidden relative border border-sky-300/70 dark:border-cyan-400/32 shadow-[0_14px_38px_rgba(2,132,199,0.18)] dark:shadow-[0_12px_42px_rgba(0,0,0,0.42),0_0_28px_rgba(0,240,255,0.07)] bg-[#040914]">
        <img
          src={BACKDROP_IMAGE}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-40 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(125deg, rgba(4,9,20,0.92) 0%, rgba(7,18,36,0.82) 55%, rgba(4,24,42,0.86) 100%)',
          }}
        />

        <div className="relative z-10 p-6 sm:p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-mono text-cyan-300 tracking-wide">
              Laboratorium Virtual Informatika · Fase D
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.15] tracking-tight"
              style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              Seberapa Kuat Kata Sandimu Menghadapi{' '}
              <span className="text-cyan-300 drop-shadow-[0_0_16px_rgba(0,240,255,0.45)]">
                Mesin Peretas?
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Setiap akun digital dilindungi oleh kata sandi. Melalui laboratorium virtual ini, kamu
              akan menguji berbagai kombinasi password secara langsung, mengamati cara kerja serangan{' '}
              <em className="text-cyan-200 not-italic font-medium">Brute Force</em> dan{' '}
              <em className="text-cyan-200 not-italic font-medium">Dictionary Attack</em>, serta
              membuktikan konsep matematika di balik keamanan informasi.
            </p>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-slate-300 pt-1">
              <span className="text-cyan-300">Kombinasi N^L</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-cyan-200">Entropi E = L × log₂(N)</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Brute Force</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Dictionary Attack</span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.play('primary');
                  onGoToStep(3);
                }}
                className="btn-cyber-glow h-12 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <FlaskConical className="w-4 h-4 shrink-0" />
                <span>Mulai Eksperimen</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.play('click');
                  onGoToStep(2);
                }}
                className="h-12 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer border border-cyan-400/50 bg-[#081224]/80 text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300 hover:text-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Pelajari Materi</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroCyberVisual />
          </div>
        </div>
      </section>

      {/* Tujuan Pembelajaran */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 px-1">
          <div>
            <h2
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Tujuan Pembelajaran (CP Informatika Fase D 2025)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              Keputusan Kepala BSKAP Kemendikdasmen No. 046/H/KR/2025 · Elemen: Literasi Digital
              (Keamanan Informasi) &amp; Berpikir Komputasional
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="cyber-card rounded-xl p-5 space-y-3 hover:border-sky-400/70 dark:hover:border-cyan-400/45 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-sky-100 dark:bg-cyan-400/12 border border-sky-300/80 dark:border-cyan-400/35 text-sky-700 dark:text-cyan-300 flex items-center justify-center shrink-0">
                <Binary className="w-5 h-5" />
              </span>
              <span className="text-xs font-mono font-semibold text-sky-700 dark:text-cyan-300">
                TP 01
              </span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Menganalisis pengaruh panjang karakter (
              <strong className="text-slate-900 dark:text-white">L</strong>) dan variasi jenis
              karakter (<strong className="text-slate-900 dark:text-white">N</strong>) terhadap
              ruang kombinasi (<strong className="text-slate-900 dark:text-white">N^L</strong>),
              entropi, dan ketahanan kata sandi.
            </p>
          </div>

          <div className="cyber-card rounded-xl p-5 space-y-3 hover:border-sky-400/70 dark:hover:border-cyan-400/45 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-sky-100 dark:bg-cyan-400/12 border border-sky-300/80 dark:border-cyan-400/35 text-sky-700 dark:text-cyan-300 flex items-center justify-center shrink-0">
                <Cpu className="w-5 h-5" />
              </span>
              <span className="text-xs font-mono font-semibold text-sky-700 dark:text-cyan-300">
                TP 02
              </span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Menguji dan membandingkan estimasi waktu peretasan berbagai kategori kata sandi pada
              perangkat komputasi yang berbeda melalui simulasi <em>Brute Force</em>.
            </p>
          </div>

          <div className="cyber-card rounded-xl p-5 space-y-3 hover:border-sky-400/70 dark:hover:border-cyan-400/45 transition-colors">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-sky-100 dark:bg-cyan-400/12 border border-sky-300/80 dark:border-cyan-400/35 text-sky-700 dark:text-cyan-300 flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" />
              </span>
              <span className="text-xs font-mono font-semibold text-sky-700 dark:text-cyan-300">
                TP 03
              </span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              Merumuskan aturan praktis pembuatan kata sandi yang kuat untuk menjaga privasi dan
              keamanan akun digital sehari-hari.
            </p>
          </div>
        </div>
      </section>

      {/* Aktivitas 1: Hipotesis Awal */}
      <section className="cyber-card-glow rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-mono font-semibold text-amber-700 dark:text-amber-300">
            Aktivitas 1 · Dugaan / Hipotesis Awal
          </div>
          <h2
            className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            Menurut dugaan awalmu, manakah kata sandi yang lebih kuat terhadap serangan Brute Force?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Pilih salah satu opsi di bawah ini dan tuliskan alasanmu sebelum membuktikannya di Ruang
            Eksperimen.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label
            className={`relative flex items-start gap-3.5 p-5 rounded-xl border cursor-pointer transition-all duration-200 ${
              q1 === 'A'
                ? 'bg-sky-50 dark:bg-cyan-400/10 border-sky-500 dark:border-cyan-400 shadow-[0_6px_20px_rgba(2,132,199,0.14)] dark:shadow-[0_0_22px_rgba(0,240,255,0.16)]'
                : 'bg-slate-50/90 dark:bg-[#050c1b] border-slate-200 dark:border-slate-700/90 hover:border-sky-400 dark:hover:border-cyan-400/50'
            }`}
          >
            <input
              type="radio"
              name="hyp-q1"
              value="A"
              checked={q1 === 'A'}
              onChange={() => {
                soundEngine.play('toggle');
                onChangeQ1('A');
              }}
              className="mt-1 accent-sky-600 dark:accent-cyan-400 w-4 h-4 shrink-0"
            />
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                <span>(A) Password pendek dengan simbol rumit</span>
                {q1 === 'A' && (
                  <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-cyan-300 shrink-0" />
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Contoh:{' '}
                <code className="font-mono text-orange-700 dark:text-orange-300 bg-orange-100/90 dark:bg-orange-500/10 border border-orange-300 dark:border-orange-400/30 px-1.5 py-0.5 rounded font-semibold">
                  a@9!
                </code>{' '}
                (4 karakter campuran huruf, angka, dan simbol)
              </p>
            </div>
          </label>

          <label
            className={`relative flex items-start gap-3.5 p-5 rounded-xl border cursor-pointer transition-all duration-200 ${
              q1 === 'B'
                ? 'bg-sky-50 dark:bg-cyan-400/10 border-sky-500 dark:border-cyan-400 shadow-[0_6px_20px_rgba(2,132,199,0.14)] dark:shadow-[0_0_22px_rgba(0,240,255,0.16)]'
                : 'bg-slate-50/90 dark:bg-[#050c1b] border-slate-200 dark:border-slate-700/90 hover:border-sky-400 dark:hover:border-cyan-400/50'
            }`}
          >
            <input
              type="radio"
              name="hyp-q1"
              value="B"
              checked={q1 === 'B'}
              onChange={() => {
                soundEngine.play('toggle');
                onChangeQ1('B');
              }}
              className="mt-1 accent-sky-600 dark:accent-cyan-400 w-4 h-4 shrink-0"
            />
            <div className="space-y-1.5 min-w-0">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                <span>(B) Password panjang huruf kecil saja</span>
                {q1 === 'B' && (
                  <CheckCircle2 className="w-4 h-4 text-sky-600 dark:text-cyan-300 shrink-0" />
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Contoh:{' '}
                <code className="font-mono text-sky-800 dark:text-cyan-200 bg-sky-100 dark:bg-cyan-500/10 border border-sky-300 dark:border-cyan-400/30 px-1.5 py-0.5 rounded font-semibold">
                  kucingtidur
                </code>{' '}
                (11 karakter huruf kecil a–z)
              </p>
            </div>
          </label>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="hyp-reason"
            className="block text-xs font-semibold text-sky-800 dark:text-cyan-200"
          >
            Alasan Dugaan Awalmu
          </label>
          <textarea
            id="hyp-reason"
            rows={3}
            value={reason}
            onChange={(e) => onChangeReason(e.target.value)}
            placeholder="Tuliskan alasanmu di sini... (misal: Saya memilih opsi B karena meskipun hanya huruf kecil, panjangnya 11 karakter sehingga kombinasinya jauh lebih banyak...)"
            className="w-full rounded-xl border border-sky-200 dark:border-cyan-500/25 bg-white dark:bg-[#040a17] p-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-sky-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-sky-500/20 dark:focus:ring-cyan-400/25 outline-none transition"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.play('click');
              onGoToStep(2);
            }}
            className="btn-cyber-outline h-11 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Pelajari Materi &amp; Konsep</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('primary');
              onGoToStep(3);
            }}
            className="btn-cyber-glow h-11 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <span>Langsung ke Ruang Eksperimen</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
