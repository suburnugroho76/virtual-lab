import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Eye,
  EyeOff,
  Play,
  ShieldCheck,
  Sparkles,
  Square,
  Terminal,
  Zap,
} from 'lucide-react';
import type {
  CategoryKey,
  HardwareKey,
  RecordedCategoryKey,
  RecordedResult,
  StepId,
} from '../types/lab';
import {
  analyzePassword,
  CATEGORIES,
  formatCombinations,
  HARDWARE,
  RECORDED_KEYS,
} from '../utils/passwordEngine';
import { soundEngine } from '../utils/sound';

interface LogEntry {
  id: number;
  text: string;
  tone: 'muted' | 'cyan' | 'white' | 'amber' | 'rose' | 'emerald';
}

interface StepExperimentProps {
  activeCategory: CategoryKey;
  onSelectCategory: (key: CategoryKey) => void;
  records: Record<RecordedCategoryKey, RecordedResult | null>;
  onSaveRecord: (key: RecordedCategoryKey, password: string, hardware: HardwareKey) => void;
  onNotify: (text: string, type: 'success' | 'warning' | 'info' | 'danger') => void;
  onGoToStep: (step: StepId) => void;
}

const CHARS_POOL = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';

const INITIAL_LOG: LogEntry[] = [
  {
    id: 0,
    text: 'Simulator siap. Pilih kategori dan masukkan kata sandi uji.',
    tone: 'muted',
  },
];

export const StepExperiment: React.FC<StepExperimentProps> = ({
  activeCategory,
  onSelectCategory,
  records,
  onSaveRecord,
  onNotify,
  onGoToStep,
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(true);
  const [hardware, setHardware] = useState<HardwareKey>('gpu');
  const [exampleIdx, setExampleIdx] = useState(0);
  const [validationMsg, setValidationMsg] = useState<string | null>(null);

  // Simulator state
  const [simStatus, setSimStatus] = useState<'STANDBY' | 'RUNNING' | 'CRACKED' | 'SAFE'>('STANDBY');
  const [simGuess, setSimGuess] = useState('[ SIAP DIUJI ]');
  const [simSubStatus, setSimSubStatus] = useState(
    'Ketik password lalu tekan tombol "Mulai Simulasi Retas"'
  );
  const [simAttempts, setSimAttempts] = useState('0');
  const [simPercent, setSimPercent] = useState('0%');
  const [simBarWidth, setSimBarWidth] = useState(0);
  const [simBanner, setSimBanner] = useState<{
    tone: 'danger' | 'safe';
    title: string;
    desc: string;
  } | null>(null);
  const [simLogs, setSimLogs] = useState<LogEntry[]>(INITIAL_LOG);

  const timerRef = useRef<number | null>(null);
  const logIdRef = useRef(1);
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  const analysis = useMemo(() => analyzePassword(password, hardware), [password, hardware]);
  const activeCatDef = CATEGORIES[activeCategory];

  const stopTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopTimer();
  }, []);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [simLogs]);

  const appendLog = (text: string, tone: LogEntry['tone'] = 'cyan') => {
    const id = logIdRef.current++;
    setSimLogs((prev) => [...prev, { id, text, tone }]);
  };

  const resetSimulation = (silent = false) => {
    if (!silent) soundEngine.play('click');
    stopTimer();
    setSimStatus('STANDBY');
    setSimGuess('[ SIAP DIUJI ]');
    setSimSubStatus('Ketik password lalu tekan tombol "Mulai Simulasi Retas"');
    setSimAttempts('0');
    setSimPercent('0%');
    setSimBarWidth(0);
    setSimBanner(null);
    setSimLogs(INITIAL_LOG);
  };

  const handleCategoryChange = (key: CategoryKey) => {
    soundEngine.play('click');
    if (simStatus === 'RUNNING') resetSimulation(true);
    setExampleIdx(0);
    setValidationMsg(null);
    onSelectCategory(key);
  };

  const handleFillExample = () => {
    soundEngine.play('toggle');
    if (simStatus === 'RUNNING') resetSimulation(true);
    setValidationMsg(null);
    const nextExample = activeCatDef.examples[exampleIdx % activeCatDef.examples.length];
    setExampleIdx((n) => n + 1);
    setPassword(nextExample);
  };

  const handlePasswordChange = (value: string) => {
    if (simStatus !== 'STANDBY') resetSimulation(true);
    setValidationMsg(null);
    setPassword(value);
  };

  const handleHardwareChange = (value: HardwareKey) => {
    soundEngine.play('click');
    if (simStatus === 'RUNNING') resetSimulation(true);
    setHardware(value);
  };

  const startSimulation = () => {
    if (!password) {
      soundEngine.play('warning');
      onNotify('Ketik password uji terlebih dahulu!', 'warning');
      document.getElementById('password-input')?.focus();
      return;
    }

    soundEngine.play('primary');
    stopTimer();
    setSimStatus('RUNNING');
    setSimBanner(null);
    setSimBarWidth(0);
    setSimAttempts('0');
    setSimPercent('0%');

    const res = analyzePassword(password, hardware);
    const hw = HARDWARE[hardware];

    setSimLogs([
      {
        id: logIdRef.current++,
        text: `Memulai simulasi pada target (${res.L} karakter, N=${res.N})...`,
        tone: 'white',
      },
      {
        id: logIdRef.current++,
        text: `Perangkat: ${hw.name} (${hw.label})`,
        tone: 'cyan',
      },
    ]);

    const willCrack = res.isCommon || res.seconds <= 3600 || res.entropy < 36;
    const totalTicks = willCrack ? 46 : 60;
    let tick = 0;

    timerRef.current = window.setInterval(() => {
      tick += 1;
      const ratio = tick / totalTicks;
      soundEngine.play('tick');

      if (willCrack) {
        const revealed = Math.floor(ratio * password.length);
        let display = '';
        for (let i = 0; i < password.length; i++) {
          display +=
            i < revealed
              ? password[i]
              : CHARS_POOL[Math.floor(Math.random() * CHARS_POOL.length)];
        }
        setSimGuess(display);
        setSimSubStatus(
          res.isCommon
            ? 'Menjalankan Dictionary Attack (kata umum)...'
            : 'Mencocokkan kombinasi karakter secara cepat...'
        );

        const virtualAttempts = Math.max(1, Math.floor(res.combinations * ratio));
        setSimAttempts(formatCombinations(virtualAttempts));
        const pct = Math.min(100, Math.round(ratio * 100));
        setSimPercent(`${pct}%`);
        setSimBarWidth(pct);

        if (tick === 16) appendLog('Ruang kombinasi kecil, pencarian dipercepat...', 'amber');
        if (tick === 32) appendLog('Pola cocok ditemukan! Menyelesaikan retasan...', 'rose');

        if (tick >= totalTicks) {
          stopTimer();
          setSimStatus('CRACKED');
          setSimGuess(password);
          setSimSubStatus('Simulasi selesai — kata sandi berhasil ditemukan.');
          setSimBanner({
            tone: 'danger',
            title: 'STATUS: TERJEBOL (PASSWORD LEMAH)',
            desc: `Password "${password}" berhasil ditemukan. Estimasi waktu retas di ${hw.name}: ${res.formattedTime}.`,
          });
          appendLog(`BERHASIL DIBOBOL: "${password}" (${res.formattedTime})`, 'rose');
          soundEngine.play('error');
        }
      } else {
        let randomStr = '';
        for (let i = 0; i < Math.min(password.length, 16); i++) {
          randomStr += CHARS_POOL[Math.floor(Math.random() * CHARS_POOL.length)];
        }
        setSimGuess(randomStr);
        setSimSubStatus('Menguji jutaan kombinasi acak per detik...');

        const simulatedAttempts = Math.floor(tick * (hw.rate * 0.06));
        setSimAttempts(formatCombinations(simulatedAttempts));
        const realPct = (simulatedAttempts / res.combinations) * 100;
        const displayPct = realPct < 0.000001 ? '< 0.000001%' : `${realPct.toFixed(6)}%`;
        setSimPercent(displayPct);
        setSimBarWidth(Math.min(14, Math.max(3, tick / 4.5)));

        if (tick === 22) {
          appendLog(
            `Telah menguji ${formatCombinations(simulatedAttempts)} kombinasi... belum cocok.`,
            'cyan'
          );
        }
        if (tick === 42) {
          appendLog('Ruang kunci terlalu besar! Progres masih sangat kecil.', 'amber');
        }

        if (tick >= totalTicks) {
          stopTimer();
          setSimStatus('SAFE');
          setSimSubStatus('Simulasi dihentikan — kata sandi berhasil bertahan.');
          setSimBanner({
            tone: 'safe',
            title: 'STATUS: BERTAHAN (GAGAL DITEMBUS CEPAT)',
            desc: `Setelah ${formatCombinations(simulatedAttempts)} percobaan (${displayPct} dari ${res.formattedComb}), password belum tertembus. Estimasi waktu: ${res.formattedTime}.`,
          });
          appendLog(`Simulasi dihentikan. Estimasi waktu retas: ${res.formattedTime}.`, 'emerald');
          soundEngine.play('shield');
        }
      }
    }, 55);
  };

  const handleAttemptRecord = () => {
    if (!password) {
      soundEngine.play('warning');
      onNotify('Ketik password terlebih dahulu sebelum mencatat!', 'warning');
      return;
    }
    if (activeCategory === 'free') {
      soundEngine.play('warning');
      onNotify(
        'Mode Uji Bebas hanya untuk eksplorasi. Pilih Kategori 1–4 untuk mencatat ke tabel.',
        'warning'
      );
      return;
    }
    if (!activeCatDef.validate(password)) {
      soundEngine.play('warning');
      setValidationMsg(
        `Catatan: ${activeCatDef.hint} Password "${password}" berbeda dari target kategori ini. Tetap catat?`
      );
      return;
    }
    onSaveRecord(activeCategory, password, hardware);
  };

  const handleConfirmRecordAnyway = () => {
    if (activeCategory === 'free') return;
    setValidationMsg(null);
    onSaveRecord(activeCategory, password, hardware);
  };

  const logToneClass: Record<LogEntry['tone'], string> = {
    muted: 'text-slate-400',
    cyan: 'text-cyan-300',
    white: 'text-slate-100',
    amber: 'text-amber-300',
    rose: 'text-rose-400 font-semibold',
    emerald: 'text-emerald-300 font-semibold',
  };

  const compositionItems = [
    { label: '0–9 Angka', active: analysis.hasNum },
    { label: 'a–z Kecil', active: analysis.hasLower },
    { label: 'A–Z Besar', active: analysis.hasUpper },
    { label: '!@# Simbol', active: analysis.hasSym },
    { label: '≥12 Karakter', active: analysis.L >= 12 },
  ];

  return (
    <div className="space-y-6">
      {/* Category Selector */}
      <section className="cyber-card-glow rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-mono font-semibold text-sky-700 dark:text-cyan-300">
              Tahap 3 · Eksperimen Interaktif
            </div>
            <h2
              className="text-xl font-bold text-slate-900 dark:text-white mt-0.5"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Pilih Kategori Uji (4 Wajib + 1 Bebas)
            </h2>
          </div>

          <button
            type="button"
            onClick={() => handleCategoryChange('free')}
            className={`self-start sm:self-auto h-10 px-4 rounded-lg text-xs font-bold border whitespace-nowrap cursor-pointer transition-all flex items-center gap-1.5 ${
              activeCategory === 'free'
                ? 'btn-cyber-attack'
                : 'bg-orange-50 dark:bg-orange-500/10 border-orange-300 dark:border-orange-400/40 text-orange-700 dark:text-orange-200 hover:bg-orange-100 dark:hover:bg-orange-500/20 hover:border-orange-500 dark:hover:border-orange-400'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Uji Bebas (Eksplorasi)</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {RECORDED_KEYS.map((key) => {
            const cat = CATEGORIES[key];
            const isSelected = activeCategory === key;
            const isRecorded = Boolean(records[key]);
            return (
              <button
                key={key}
                type="button"
                onClick={() => handleCategoryChange(key)}
                className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-cyan-400 ${
                  isSelected
                    ? 'bg-sky-50 dark:bg-cyan-400/12 border-sky-500 dark:border-cyan-400 shadow-[0_6px_18px_rgba(2,132,199,0.14)] dark:shadow-[0_0_20px_rgba(0,240,255,0.18)]'
                    : 'bg-slate-50/90 dark:bg-[#050c1b] border-slate-200 dark:border-slate-700/80 hover:border-sky-400 dark:hover:border-cyan-400/50 hover:bg-sky-50/50 dark:hover:bg-[#081529]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                  <span
                    className={
                      isSelected
                        ? 'text-sky-700 dark:text-cyan-300 font-bold'
                        : 'text-slate-500 dark:text-slate-400'
                    }
                  >
                    {cat.short}
                  </span>
                  <span
                    className={`font-semibold ${
                      isRecorded
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {isRecorded ? '✓ Tercatat' : 'Belum diuji'}
                  </span>
                </div>
                <div className="font-bold text-sm text-slate-900 dark:text-white mt-1.5">
                  {cat.name}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{cat.desc}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Input & Metrics */}
        <div className="lg:col-span-6 space-y-5">
          <div className="cyber-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
              <div>
                <h3
                  className="font-bold text-slate-900 dark:text-white text-base sm:text-lg"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {activeCatDef.short}: {activeCatDef.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {activeCatDef.desc}
                </p>
              </div>
              <button
                type="button"
                onClick={handleFillExample}
                className="self-start h-9 px-3 rounded-lg bg-amber-50 dark:bg-amber-400/12 hover:bg-amber-100 dark:hover:bg-amber-400/20 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-400/45 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition"
              >
                <Zap className="w-3.5 h-3.5 shrink-0" />
                <span>Isi Contoh Cepat</span>
              </button>
            </div>

            {/* Password Input */}
            <div className="relative">
              <label htmlFor="password-input" className="sr-only">
                Password Uji
              </label>
              <input
                id="password-input"
                type={showPassword ? 'text' : 'password'}
                autoComplete="off"
                spellCheck={false}
                value={password}
                onChange={(e) => handlePasswordChange(e.target.value)}
                placeholder="Ketik password uji di sini..."
                className="w-full h-13 font-mono text-base sm:text-lg pl-4 pr-12 rounded-xl border border-sky-300 dark:border-cyan-500/35 bg-white dark:bg-[#030814] text-slate-900 dark:text-cyan-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-sky-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-sky-500/20 dark:focus:ring-cyan-400/30 outline-none transition"
              />
              <button
                type="button"
                onClick={() => {
                  soundEngine.play('toggle');
                  setShowPassword((prev) => !prev);
                }}
                aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-lg text-sky-700 dark:text-cyan-300/80 hover:text-sky-900 dark:hover:text-cyan-200 hover:bg-sky-100 dark:hover:bg-cyan-400/10 transition cursor-pointer"
              >
                {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
              </button>
            </div>

            {/* Composition Indicators */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              {compositionItems.map((item) => (
                <span
                  key={item.label}
                  className={`px-2.5 py-1 rounded-md border transition-colors ${
                    item.active
                      ? 'bg-sky-100 dark:bg-cyan-400/15 border-sky-400 dark:border-cyan-400/60 text-sky-800 dark:text-cyan-200 font-semibold'
                      : 'bg-slate-100 dark:bg-[#050c1b] border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  {item.active ? '✓ ' : ''}
                  {item.label}
                </span>
              ))}
            </div>

            {/* Dictionary Attack Warning */}
            {analysis.isCommon && (
              <div
                role="alert"
                className="rounded-xl bg-rose-50 dark:bg-rose-500/12 border border-rose-300 dark:border-rose-500/50 p-4 text-xs text-rose-800 dark:text-rose-200 leading-relaxed space-y-1"
              >
                <div className="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Peringatan Pola Umum (Dictionary Attack)</span>
                </div>
                <p>{analysis.commonReason}</p>
              </div>
            )}

            {/* Hardware selector */}
            <div className="pt-3 border-t border-sky-200/80 dark:border-cyan-500/15 space-y-2">
              <label
                htmlFor="hardware-select"
                className="flex items-center gap-1.5 text-xs font-semibold text-sky-800 dark:text-cyan-200"
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Perangkat Penyerang</span>
              </label>
              <div className="relative">
                <select
                  id="hardware-select"
                  value={hardware}
                  onChange={(e) => handleHardwareChange(e.target.value as HardwareKey)}
                  className="w-full h-11 appearance-none text-xs sm:text-sm pl-3.5 pr-10 rounded-xl border border-sky-300 dark:border-cyan-500/30 bg-white dark:bg-[#030814] text-slate-900 dark:text-slate-100 font-semibold focus:border-sky-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-sky-500/20 dark:focus:ring-cyan-400/25 outline-none cursor-pointer"
                >
                  <option value="pc">PC Biasa — 1 Juta tebakan/detik (10⁶/dtk)</option>
                  <option value="gpu">GPU Gaming — 1 Miliar tebakan/detik (10⁹/dtk)</option>
                  <option value="super">Superkomputer — 100 Miliar tebakan/detik (10¹¹/dtk)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-sky-700 dark:text-cyan-300/80 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Real-Time Metrics Card */}
          <div className="cyber-card rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                Analisis Matematis Real-Time
              </h3>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${analysis.strength.bgClass} ${analysis.strength.borderClass} ${analysis.strength.textClass}`}
              >
                {analysis.strength.label}
              </span>
            </div>

            {/* Strength meter bar */}
            <div className="w-full h-2.5 bg-slate-200 dark:bg-[#030814] rounded-full overflow-hidden border border-slate-300/80 dark:border-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${analysis.strength.barClass}`}
                style={{ width: `${analysis.strength.percent}%` }}
              />
            </div>

            {/* 4 Metrics */}
            <div className="grid grid-cols-2 gap-3 tabular-nums">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20">
                <div className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                  Panjang (L)
                </div>
                <div
                  data-testid="metric-length"
                  className="text-xl font-bold text-slate-900 dark:text-white font-mono mt-0.5"
                >
                  {analysis.L}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20">
                <div className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                  Ruang Karakter (N)
                </div>
                <div
                  data-testid="metric-charset"
                  className="text-xl font-bold text-slate-900 dark:text-white font-mono mt-0.5"
                >
                  {analysis.N}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20">
                <div className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                  Kombinasi (N^L)
                </div>
                <div
                  data-testid="metric-combinations"
                  className="text-base sm:text-lg font-bold text-sky-700 dark:text-cyan-300 font-mono mt-0.5 truncate"
                >
                  {analysis.formattedComb}
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#040a17] border border-sky-200/80 dark:border-cyan-500/20">
                <div className="text-[11px] text-slate-600 dark:text-slate-400 font-medium">
                  Entropi (bit)
                </div>
                <div
                  data-testid="metric-entropy"
                  className="text-xl font-bold text-cyan-700 dark:text-sky-300 font-mono mt-0.5"
                >
                  {analysis.entropy.toFixed(1)} bit
                </div>
              </div>
            </div>

            {/* Crack Time Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-sky-100 via-cyan-50 to-sky-100/80 dark:from-cyan-500/15 dark:via-sky-500/12 dark:to-cyan-400/10 border border-sky-300 dark:border-cyan-400/40 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono text-sky-800 dark:text-cyan-200">
                  Estimasi Waktu Retas
                </div>
                <div
                  data-testid="metric-time"
                  className="text-lg sm:text-xl font-bold font-mono text-slate-900 dark:text-white mt-0.5 tabular-nums"
                >
                  {analysis.formattedTime}
                </div>
              </div>
              <div className="text-xs font-mono font-semibold text-amber-800 dark:text-amber-300 sm:text-right tabular-nums">
                @ {HARDWARE[hardware].label}
              </div>
            </div>

            {/* Inline Category Validation Box */}
            {validationMsg && (
              <div className="rounded-xl bg-amber-50 dark:bg-amber-400/10 border border-amber-300 dark:border-amber-400/45 p-4 text-xs text-amber-900 dark:text-amber-100 space-y-3">
                <p className="font-medium leading-relaxed">{validationMsg}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleConfirmRecordAnyway}
                    className="btn-cyber-glow h-9 px-3.5 rounded-lg text-xs font-bold cursor-pointer"
                  >
                    Tetap Catat
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play('click');
                      setValidationMsg(null);
                    }}
                    className="btn-cyber-outline h-9 px-3.5 rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    Ubah Password
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={handleAttemptRecord}
              className="btn-cyber-glow w-full h-12 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>Catat ke Tabel Data</span>
            </button>
          </div>
        </div>

        {/* RIGHT: Live Cracking Visualizer Terminal (stays obsidian cyber console in both themes) */}
        <div className="lg:col-span-6 space-y-5">
          <div className="rounded-2xl border border-sky-400/60 dark:border-cyan-400/35 bg-[#030712] shadow-[0_14px_38px_rgba(15,23,42,0.22)] dark:shadow-[0_14px_44px_rgba(0,0,0,0.55),0_0_28px_rgba(0,240,255,0.08)] overflow-hidden">
            {/* Terminal Chrome */}
            <div className="px-5 py-3.5 border-b border-cyan-500/20 flex items-center justify-between bg-[#060f20]">
              <div className="flex items-center gap-2.5 min-w-0">
                <Terminal className="w-4 h-4 text-cyan-300 shrink-0" />
                <span className="font-mono text-xs font-semibold text-cyan-200 truncate">
                  cracking-visualizer.sim
                </span>
              </div>
              <span
                data-testid="sim-status"
                className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded border whitespace-nowrap ${
                  simStatus === 'RUNNING'
                    ? 'bg-amber-400/15 text-amber-300 border-amber-400/50'
                    : simStatus === 'CRACKED'
                      ? 'bg-rose-500/20 text-rose-300 border-rose-500/60'
                      : simStatus === 'SAFE'
                        ? 'bg-emerald-400/20 text-emerald-300 border-emerald-400/60'
                        : 'bg-slate-900 text-cyan-300 border-cyan-500/30'
                }`}
              >
                {simStatus === 'RUNNING'
                  ? 'BERJALAN'
                  : simStatus === 'CRACKED'
                    ? 'TERJEBOL'
                    : simStatus === 'SAFE'
                      ? 'AMAN / BERTAHAN'
                      : 'SIAGA'}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              {/* Live Guess Readout */}
              <div className="bg-[#050c1b] border border-cyan-500/25 rounded-xl p-5 text-center space-y-2 relative overflow-hidden">
                <div className="font-mono text-[11px] text-cyan-400 font-semibold">
                  Mesin Penebak Kombinasi (Live)
                </div>
                <div
                  data-testid="sim-guess"
                  className={`font-mono text-2xl sm:text-3xl font-bold tracking-widest break-all min-h-[44px] flex items-center justify-center transition-colors ${
                    simStatus === 'CRACKED'
                      ? 'text-rose-400 drop-shadow-[0_0_12px_rgba(244,63,94,0.65)]'
                      : simStatus === 'SAFE'
                        ? 'text-emerald-300 drop-shadow-[0_0_12px_rgba(52,211,153,0.45)]'
                        : 'text-white drop-shadow-[0_0_10px_rgba(0,240,255,0.3)]'
                  }`}
                >
                  {simGuess}
                </div>
                <div className="font-mono text-xs text-slate-400">{simSubStatus}</div>
              </div>

              {/* Attempts & Progress */}
              <div className="grid grid-cols-2 gap-3 font-mono tabular-nums">
                <div className="bg-[#050c1b] border border-cyan-500/20 rounded-xl p-3.5">
                  <div className="text-[11px] text-cyan-400 font-medium">Percobaan Virtual</div>
                  <div className="text-lg font-bold text-white mt-0.5 truncate">{simAttempts}</div>
                </div>
                <div className="bg-[#050c1b] border border-cyan-500/20 rounded-xl p-3.5">
                  <div className="text-[11px] text-amber-300 font-medium">Progres Ruang Kunci</div>
                  <div className="text-lg font-bold text-amber-200 mt-0.5 truncate">{simPercent}</div>
                </div>
              </div>

              {/* Progress Beam */}
              <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-100 ${
                    simStatus === 'CRACKED'
                      ? 'bg-rose-500 shadow-[0_0_14px_rgba(244,63,94,0.8)]'
                      : simStatus === 'SAFE'
                        ? 'bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.75)]'
                        : 'bg-cyan-400 shadow-[0_0_14px_rgba(0,240,255,0.8)]'
                  }`}
                  style={{ width: `${simBarWidth}%` }}
                />
              </div>

              {/* Result Banner */}
              {simBanner && (
                <div
                  className={`rounded-xl p-4 border font-mono text-xs leading-relaxed animate-tab-enter ${
                    simBanner.tone === 'danger'
                      ? 'border-rose-500/55 bg-rose-500/12 text-rose-100'
                      : 'border-emerald-400/55 bg-emerald-500/12 text-emerald-100'
                  }`}
                >
                  <div className="font-bold text-sm mb-1 flex items-center gap-1.5">
                    {simBanner.tone === 'danger' ? (
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    ) : (
                      <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
                    )}
                    <span>{simBanner.title}</span>
                  </div>
                  <p>{simBanner.desc}</p>
                </div>
              )}

              {/* Log Stream */}
              <div
                ref={logContainerRef}
                className="bg-[#02060f] border border-cyan-500/20 rounded-xl p-3.5 font-mono text-[11px] h-40 overflow-y-auto space-y-1.5"
              >
                {simLogs.map((entry) => (
                  <div key={entry.id} className={logToneClass[entry.tone]}>
                    &gt; {entry.text}
                  </div>
                ))}
              </div>

              {/* Action Controls */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  disabled={simStatus === 'RUNNING'}
                  onClick={startSimulation}
                  className="btn-cyber-attack flex-1 h-12 px-5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Play className="w-4 h-4 shrink-0 fill-current" />
                  <span>Mulai Simulasi Retas</span>
                </button>

                <button
                  type="button"
                  onClick={() => resetSimulation(false)}
                  className="h-12 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer border border-cyan-400/45 bg-[#081224] text-cyan-200 hover:bg-cyan-400/15 hover:border-cyan-300 hover:text-white transition-all"
                >
                  <Square className="w-3.5 h-3.5 shrink-0" />
                  <span>Hentikan</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.play('click');
                onGoToStep(2);
              }}
              className="btn-cyber-outline h-11 px-5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>Materi &amp; Konsep</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.play('primary');
                onGoToStep(4);
              }}
              className="btn-cyber-glow h-11 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Tabel Data &amp; Analisis</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
