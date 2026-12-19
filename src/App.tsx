import React, { useCallback, useEffect, useRef, useState } from 'react';
import type {
  CategoryKey,
  HardwareKey,
  HypothesisChoice,
  HypothesisStatus,
  InfoTabKey,
  LabPersistedState,
  RecordedCategoryKey,
  StepId,
  ToastMessage,
} from './types/lab';
import {
  analyzePassword,
  CATEGORIES,
  DEFAULT_PERSISTED_STATE,
  getStrengthTone,
  HARDWARE,
  STORAGE_KEY,
} from './utils/passwordEngine';
import { soundEngine } from './utils/sound';
import { HeaderBar } from './components/HeaderBar';
import { WorkspaceNav } from './components/WorkspaceNav';
import { StepHome } from './components/StepHome';
import { StepTheory } from './components/StepTheory';
import { StepExperiment } from './components/StepExperiment';
import { StepAnalysis } from './components/StepAnalysis';
import { StepReport } from './components/StepReport';
import { InfoModal } from './components/InfoModal';
import { ToastStack } from './components/ToastStack';

const THEME_STORAGE_KEY = 'lab_maya_theme_v1';

type ThemeMode = 'dark' | 'light';

function loadInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function loadPersistedState(): LabPersistedState {
  if (typeof window === 'undefined') return DEFAULT_PERSISTED_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<LabPersistedState>;
    return {
      studentName: parsed.studentName ?? '',
      studentClass: parsed.studentClass ?? '',
      studentGroup: parsed.studentGroup ?? '',
      hypothesis: {
        q1: parsed.hypothesis?.q1 ?? '',
        reason: parsed.hypothesis?.reason ?? '',
        verified: parsed.hypothesis?.verified ?? '',
      },
      records: {
        cat1: parsed.records?.cat1 ?? null,
        cat2: parsed.records?.cat2 ?? null,
        cat3: parsed.records?.cat3 ?? null,
        cat4: parsed.records?.cat4 ?? null,
      },
      conclusion: {
        rules: parsed.conclusion?.rules ?? '',
        summary: parsed.conclusion?.summary ?? '',
      },
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

export default function App() {
  const [lab, setLab] = useState<LabPersistedState>(() => loadPersistedState());
  const [activeStep, setActiveStep] = useState<StepId>(1);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('cat1');
  const [muted, setMuted] = useState<boolean>(() => soundEngine.isMuted());
  const [theme, setTheme] = useState<ThemeMode>(() => loadInitialTheme());
  const [modalOpen, setModalOpen] = useState(false);
  const [infoTab, setInfoTab] = useState<InfoTabKey>('profil');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const toastIdRef = useRef(1);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore quota or restricted storage
    }
  }, [theme]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lab));
    } catch {
      // Ignore quota or restricted storage
    }
  }, [lab]);

  const recordedCount = Object.values(lab.records).filter(Boolean).length;

  const notify = useCallback(
    (text: string, type: ToastMessage['type'] = 'success') => {
      const id = toastIdRef.current++;
      setToasts((prev) => [...prev, { id, text, type }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3100);
    },
    []
  );

  const goToStep = useCallback((step: StepId) => {
    setActiveStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleOpenInfo = useCallback((tab: InfoTabKey = 'profil') => {
    setInfoTab(tab);
    setModalOpen(true);
  }, []);

  const handleSaveRecord = useCallback(
    (key: RecordedCategoryKey, password: string, hardware: HardwareKey) => {
      const res = analyzePassword(password, hardware);
      setLab((prev) => {
        const nextRecords = {
          ...prev.records,
          [key]: {
            categoryKey: key,
            categoryName: `${CATEGORIES[key].short}: ${CATEGORIES[key].name}`,
            password,
            L: res.L,
            N: res.N,
            entropy: Number(res.entropy.toFixed(1)),
            time: res.formattedTime,
            hardware: HARDWARE[hardware].name,
            statusLabel: res.strength.label,
            strengthTone: getStrengthTone(false, res.isCommon, res.entropy),
          },
        };
        const count = Object.values(nextRecords).filter(Boolean).length;
        notify(`Data ${CATEGORIES[key].short} berhasil dicatat (${count}/4).`, 'success');
        soundEngine.play('success');
        return { ...prev, records: nextRecords };
      });
    },
    [notify]
  );

  const handleDeleteRecord = useCallback(
    (key: RecordedCategoryKey) => {
      setLab((prev) => ({
        ...prev,
        records: { ...prev.records, [key]: null },
      }));
      notify(`Data ${CATEGORIES[key].short} dihapus.`, 'warning');
    },
    [notify]
  );

  const handleResetAll = useCallback(() => {
    setLab((prev) => ({
      ...prev,
      records: { cat1: null, cat2: null, cat3: null, cat4: null },
    }));
    notify('Seluruh data uji telah direset.', 'warning');
  }, [notify]);

  const handleTestCategory = useCallback(
    (key: CategoryKey) => {
      setActiveCategory(key);
      goToStep(3);
    },
    [goToStep]
  );

  return (
    <div className="min-h-screen flex flex-col text-slate-900 dark:text-slate-100">
      <HeaderBar
        recordedCount={recordedCount}
        muted={muted}
        theme={theme}
        onToggleMute={handleToggleMute}
        onToggleTheme={handleToggleTheme}
        onOpenInfo={() => handleOpenInfo('profil')}
        onGoHome={() => goToStep(1)}
      />

      <WorkspaceNav
        activeStep={activeStep}
        onSelectStep={goToStep}
        studentName={lab.studentName}
        studentClass={lab.studentClass}
        studentGroup={lab.studentGroup}
        recordedCount={recordedCount}
        onChangeName={(val) => setLab((prev) => ({ ...prev, studentName: val }))}
        onChangeClass={(val) => setLab((prev) => ({ ...prev, studentClass: val }))}
        onChangeGroup={(val) => setLab((prev) => ({ ...prev, studentGroup: val }))}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div key={activeStep} className="animate-tab-enter">
          {activeStep === 1 && (
            <StepHome
              q1={lab.hypothesis.q1}
              reason={lab.hypothesis.reason}
              onChangeQ1={(q1: HypothesisChoice) =>
                setLab((prev) => ({ ...prev, hypothesis: { ...prev.hypothesis, q1 } }))
              }
              onChangeReason={(reason) =>
                setLab((prev) => ({ ...prev, hypothesis: { ...prev.hypothesis, reason } }))
              }
              onGoToStep={goToStep}
            />
          )}

          {activeStep === 2 && <StepTheory onGoToStep={goToStep} />}

          {activeStep === 3 && (
            <StepExperiment
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              records={lab.records}
              onSaveRecord={handleSaveRecord}
              onNotify={notify}
              onGoToStep={goToStep}
            />
          )}

          {activeStep === 4 && (
            <StepAnalysis
              records={lab.records}
              hypothesisQ1={lab.hypothesis.q1}
              hypothesisReason={lab.hypothesis.reason}
              hypothesisVerified={lab.hypothesis.verified}
              rules={lab.conclusion.rules}
              summary={lab.conclusion.summary}
              onChangeVerified={(verified: HypothesisStatus) =>
                setLab((prev) => ({ ...prev, hypothesis: { ...prev.hypothesis, verified } }))
              }
              onChangeRules={(rules) =>
                setLab((prev) => ({ ...prev, conclusion: { ...prev.conclusion, rules } }))
              }
              onChangeSummary={(summary) =>
                setLab((prev) => ({ ...prev, conclusion: { ...prev.conclusion, summary } }))
              }
              onDeleteRecord={handleDeleteRecord}
              onResetAll={handleResetAll}
              onTestCategory={handleTestCategory}
              onGoToStep={goToStep}
            />
          )}

          {activeStep === 5 && (
            <StepReport
              studentName={lab.studentName}
              studentClass={lab.studentClass}
              studentGroup={lab.studentGroup}
              hypothesisQ1={lab.hypothesis.q1}
              hypothesisReason={lab.hypothesis.reason}
              hypothesisVerified={lab.hypothesis.verified}
              records={lab.records}
              rules={lab.conclusion.rules}
              summary={lab.conclusion.summary}
              onGoToStep={goToStep}
              onNotify={notify}
            />
          )}
        </div>
      </main>

      <footer className="border-t border-sky-200/90 dark:border-cyan-500/20 bg-white/85 dark:bg-[#050b16]/90 backdrop-blur-sm mt-auto no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-600 dark:text-slate-400 text-center sm:text-left">
            <span className="font-semibold text-slate-900 dark:text-slate-200">
              &copy; 2027 Subur Agung Nugroho, S.Pd.
            </span>{' '}
            · SMP Negeri 1 Purbalingga
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundEngine.play('click');
                handleOpenInfo('profil');
              }}
              className="btn-cyber-outline h-9 px-3.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Kredit &amp; Pengembang
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.play('click');
                handleOpenInfo('pustaka');
              }}
              className="h-9 px-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 hover:border-sky-500 dark:hover:border-cyan-400/50 hover:text-sky-800 dark:hover:text-cyan-200 text-slate-700 dark:text-slate-300 text-xs font-semibold cursor-pointer whitespace-nowrap transition"
            >
              Daftar Pustaka
            </button>
          </div>
        </div>
      </footer>

      <InfoModal
        open={modalOpen}
        activeTab={infoTab}
        onChangeTab={setInfoTab}
        onClose={() => setModalOpen(false)}
      />

      <ToastStack toasts={toasts} />
    </div>
  );
}
