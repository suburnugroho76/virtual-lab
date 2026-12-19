import React, { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, Layers, UserCheck, X } from 'lucide-react';
import type { InfoTabKey } from '../types/lab';
import { BIBLIOGRAPHY } from '../utils/passwordEngine';
import { soundEngine } from '../utils/sound';

interface InfoModalProps {
  open: boolean;
  activeTab: InfoTabKey;
  onChangeTab: (tab: InfoTabKey) => void;
  onClose: () => void;
}

const DEVELOPER_PHOTO = '/assets/images/developer_avatar.jpg';

export const InfoModal: React.FC<InfoModalProps> = ({
  open,
  activeTab,
  onChangeTab,
  onClose,
}) => {
  const [photoError, setPhotoError] = useState(false);

  // Warm the optimized avatar in browser cache right after app boot so opening Profil Pengembang is instant
  useEffect(() => {
    const preloader = new Image();
    preloader.src = DEVELOPER_PHOTO;
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.play('toggle');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const tabs: { id: InfoTabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] =
    [
      { id: 'profil', label: 'Profil Pengembang', icon: UserCheck },
      { id: 'pustaka', label: 'Daftar Pustaka', icon: BookOpen },
      { id: 'aset', label: 'Sumber Aset', icon: Layers },
    ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          soundEngine.play('toggle');
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 dark:bg-[#02060f]/80 backdrop-blur-sm animate-backdrop-enter no-print"
    >
      <div className="cyber-card-glow rounded-2xl max-w-3xl w-full overflow-hidden flex flex-col max-h-[88vh] animate-modal-enter">
        {/* Header */}
        <div className="px-6 py-5 border-b border-sky-200 dark:border-cyan-500/20 bg-gradient-to-r from-sky-50 to-white dark:from-[#07152c] dark:to-[#040c1a] relative shrink-0">
          <div className="text-[11px] font-mono font-semibold text-sky-700 dark:text-cyan-300">
            Kredit &amp; Referensi
          </div>
          <h2
            id="info-modal-title"
            className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight mt-0.5"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Informasi Laboratorium
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            Profil pengembang, daftar pustaka, dan atribusi aset media.
          </p>
          <button
            type="button"
            aria-label="Tutup modal informasi"
            onClick={() => {
              soundEngine.play('toggle');
              onClose();
            }}
            className="absolute top-4 right-4 w-9 h-9 rounded-lg border border-sky-300 dark:border-cyan-500/30 bg-white dark:bg-[#050c1b] hover:bg-sky-100 dark:hover:bg-cyan-400/15 hover:border-sky-500 dark:hover:border-cyan-400 text-sky-700 dark:text-cyan-200 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex flex-col sm:flex-row flex-1 overflow-hidden">
          <div className="sm:w-52 bg-slate-50 dark:bg-[#040914] border-b sm:border-b-0 sm:border-r border-sky-200 dark:border-cyan-500/20 p-3 flex sm:flex-col gap-1.5 overflow-x-auto shrink-0">
            {tabs.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    soundEngine.play('click');
                    onChangeTab(id);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold border whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'step-tab-active'
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-sky-900 dark:hover:text-cyan-100 hover:bg-sky-100/80 dark:hover:bg-cyan-500/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 p-5 sm:p-6 overflow-y-auto bg-white dark:bg-[#071122]/90">
            {activeTab === 'profil' && (
              <div className="space-y-4 animate-tab-enter">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full overflow-hidden bg-white dark:bg-slate-100 border-2 border-sky-400 dark:border-cyan-400/75 text-sky-800 flex items-center justify-center font-bold text-xl font-mono shrink-0 shadow-[0_6px_18px_rgba(2,132,199,0.2)] dark:shadow-[0_0_22px_rgba(0,240,255,0.28)]">
                    {!photoError ? (
                      <img
                        src={DEVELOPER_PHOTO}
                        alt="Foto profil Subur Agung Nugroho, S.Pd."
                        width={80}
                        height={80}
                        loading="eager"
                        decoding="sync"
                        fetchPriority="high"
                        onError={() => setPhotoError(true)}
                        className="w-full h-full object-cover object-center"
                      />
                    ) : (
                      <span>SA</span>
                    )}
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-sky-700 dark:text-cyan-300">
                      Pengembang Media
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                      Subur Agung Nugroho, S.Pd.
                    </h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      Instansi
                    </div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-white mt-1">
                      SMP Negeri 1 Purbalingga
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      Tahun Pembuatan
                    </div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-white mt-1 tabular-nums">
                      2027
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20">
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    Surel Elektronik
                  </div>
                  <a
                    href="mailto:suburnugroho76@guru.smp.belajar.id"
                    className="inline-block font-semibold text-sm text-sky-700 dark:text-cyan-300 hover:text-sky-900 dark:hover:text-cyan-100 hover:underline mt-1 break-all"
                  >
                    suburnugroho76@guru.smp.belajar.id
                  </a>
                </div>
              </div>
            )}

            {activeTab === 'pustaka' && (
              <div className="space-y-3 animate-tab-enter">
                <h3
                  className="font-bold text-base text-slate-900 dark:text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Daftar Pustaka
                </h3>
                <ol className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed list-decimal pl-4">
                  {BIBLIOGRAPHY.map((ref) => (
                    <li
                      key={ref.url}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20"
                    >
                      {ref.citation} <em>{ref.title}</em>. {ref.publisher}{' '}
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sky-700 dark:text-cyan-300 hover:text-sky-900 dark:hover:text-cyan-100 font-semibold hover:underline ml-1"
                      >
                        <span>Tautan</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {activeTab === 'aset' && (
              <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed animate-tab-enter">
                <h3
                  className="font-bold text-base text-slate-900 dark:text-white"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Sumber Aset &amp; Teknologi
                </h3>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20 space-y-3">
                  <p>
                    <strong className="text-sky-800 dark:text-cyan-200">
                      1. Ilustrasi &amp; Ikon Futuristik:
                    </strong>{' '}
                    Menggunakan karya visual cyber neon cyan orisinal, overlay HUD berbasis SVG,
                    serta pustaka ikon vektor terbuka <em>Lucide Icons</em>.
                  </p>
                  <p>
                    <strong className="text-sky-800 dark:text-cyan-200">2. Tipografi:</strong>{' '}
                    Menggunakan font terbuka dari <em>Google Fonts</em>, yaitu <em>Chakra Petch</em>{' '}
                    untuk judul futuristik, <em>Plus Jakarta Sans</em> untuk isi teks, dan{' '}
                    <em>JetBrains Mono</em> untuk kode, rumus, dan simulator terminal.
                  </p>
                  <p>
                    <strong className="text-sky-800 dark:text-cyan-200">
                      3. Mesin Simulasi &amp; Audio Sci-Fi:
                    </strong>{' '}
                    Seluruh perhitungan entropi, ruang kunci (N^L), simulasi <em>Brute Force</em>,
                    dan efek suara tombol disintesis secara lokal menggunakan{' '}
                    <em>Web Audio API</em> di sisi peramban tanpa memerlukan koneksi luar.
                  </p>
                </div>

                <h3
                  className="font-bold text-base text-slate-900 dark:text-white pt-2"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Penggunaan AI
                </h3>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20 space-y-2.5">
                  <p>
                    Aplikasi Lab Maya ini dikembangkan dengan bantuan Kecerdasan Buatan (AI).
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>
                      Seluruh arsitektur kode program dan antarmuka visual dihasilkan menggunakan{' '}
                      <strong>Google AI Studio (Gemini)</strong>.
                    </li>
                    <li>
                      Aset visual ikon menggunakan pustaka pihak ketiga (<strong>Lucide React</strong>
                      ), bukan dihasilkan oleh AI gambar.
                    </li>
                    <li>
                      Lembar Kerja Murid (LKM) beserta materinya dikembangkan secara mandiri oleh
                      pengembang.
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
