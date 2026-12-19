import React from 'react';
import { Info, Moon, ShieldCheck, Sun, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface HeaderBarProps {
  recordedCount: number;
  muted: boolean;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onToggleMute: () => void;
  onOpenInfo: () => void;
  onGoHome: () => void;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  recordedCount,
  muted,
  theme,
  onToggleTheme,
  onToggleMute,
  onOpenInfo,
  onGoHome,
}) => {
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-30 border-b border-sky-600/20 dark:border-cyan-400/25 bg-white/90 dark:bg-[#040914]/90 backdrop-blur-md transition-colors duration-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => {
            soundEngine.play('nav');
            onGoHome();
          }}
          className="flex items-center gap-2.5 text-left group min-w-0 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-cyan-400 rounded-lg cursor-pointer"
          aria-label="Kembali ke beranda Lab Maya"
        >
          <span className="w-9 h-9 rounded-lg bg-sky-500/12 dark:bg-cyan-400/15 border border-sky-500/40 dark:border-cyan-400/50 text-sky-600 dark:text-cyan-300 flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(2,132,199,0.16)] dark:shadow-[0_0_14px_rgba(0,240,255,0.22)] group-hover:shadow-[0_0_18px_rgba(2,132,199,0.3)] dark:group-hover:shadow-[0_0_20px_rgba(0,240,255,0.45)] transition-shadow">
            <ShieldCheck className="w-5 h-5" />
          </span>
          <span
            className="font-semibold text-sm sm:text-lg tracking-wide text-slate-900 dark:text-slate-50 group-hover:text-sky-700 dark:group-hover:text-cyan-200 transition-colors"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Laboratorium Virtual
          </span>
        </button>

        {/* Zone 2: Quiet progress status (desktop) */}
        <div className="hidden md:flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
          <span className="text-slate-700 dark:text-slate-300">Informatika Fase D</span>
          <span aria-hidden="true" className="text-sky-500/60 dark:text-cyan-500/60">·</span>
          <span
            className={`tabular-nums font-semibold ${
              recordedCount === 4
                ? 'text-emerald-600 dark:text-emerald-300'
                : 'text-sky-700 dark:text-cyan-300'
            }`}
          >
            {recordedCount}/4 Kategori Tercatat
          </span>
        </div>

        {/* Zone 3: Theme toggle + Sound toggle + Info trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              soundEngine.play('toggle');
              onToggleTheme();
            }}
            aria-label={isDark ? 'Ubah ke tema terang' : 'Ubah ke tema gelap'}
            aria-pressed={!isDark}
            title={isDark ? 'Beralih ke tema terang' : 'Beralih ke tema gelap'}
            className="h-9 px-2.5 sm:px-3 rounded-lg border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-cyan-400 bg-sky-50 border-sky-300 text-sky-800 hover:bg-sky-100 dark:bg-cyan-400/10 dark:border-cyan-400/45 dark:text-cyan-200 dark:hover:bg-cyan-400/20"
          >
            {isDark ? (
              <Sun className="w-4 h-4 shrink-0 text-amber-300" />
            ) : (
              <Moon className="w-4 h-4 shrink-0 text-sky-700" />
            )}
            <span className="hidden sm:inline">{isDark ? 'Terang' : 'Gelap'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Aktifkan suara efek sci-fi' : 'Bisukan suara efek sci-fi'}
            aria-pressed={!muted}
            title={muted ? 'Aktifkan efek suara' : 'Bisukan efek suara'}
            className={`h-9 px-2.5 sm:px-3 rounded-lg border text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-cyan-400 ${
              muted
                ? 'bg-slate-100 border-slate-300 text-slate-500 hover:text-slate-700 dark:bg-slate-900/80 dark:border-slate-700 dark:text-slate-400 dark:hover:border-slate-500 dark:hover:text-slate-200'
                : 'bg-sky-50 border-sky-300 text-sky-800 hover:bg-sky-100 dark:bg-cyan-400/10 dark:border-cyan-400/45 dark:text-cyan-200 dark:hover:bg-cyan-400/20 dark:shadow-[0_0_12px_rgba(0,240,255,0.16)]'
            }`}
          >
            {muted ? <VolumeX className="w-4 h-4 shrink-0" /> : <Volume2 className="w-4 h-4 shrink-0" />}
            <span className="hidden sm:inline">{muted ? 'Bisu' : 'Suara'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.play('click');
              onOpenInfo();
            }}
            className="btn-cyber-outline h-9 px-2.5 sm:px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-cyan-400"
          >
            <Info className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Kredit</span>
          </button>
        </div>
      </div>
    </header>
  );
};
