import React from 'react';
import {
  BookOpen,
  Check,
  FileText,
  FlaskConical,
  Home,
  IdCard,
  LineChart,
  Users,
  GraduationCap,
} from 'lucide-react';
import type { StepId } from '../types/lab';
import { STEPS } from '../utils/passwordEngine';
import { soundEngine } from '../utils/sound';

interface WorkspaceNavProps {
  activeStep: StepId;
  onSelectStep: (step: StepId) => void;
  studentName: string;
  studentClass: string;
  studentGroup: string;
  recordedCount: number;
  onChangeName: (value: string) => void;
  onChangeClass: (value: string) => void;
  onChangeGroup: (value: string) => void;
}

const STEP_ICONS: Record<StepId, React.ComponentType<{ className?: string }>> = {
  1: Home,
  2: BookOpen,
  3: FlaskConical,
  4: LineChart,
  5: FileText,
};

export const WorkspaceNav: React.FC<WorkspaceNavProps> = ({
  activeStep,
  onSelectStep,
  studentName,
  studentClass,
  studentGroup,
  recordedCount,
  onChangeName,
  onChangeClass,
  onChangeGroup,
}) => {
  return (
    <div className="border-b border-sky-600/15 dark:border-cyan-500/15 bg-white/70 dark:bg-[#060f1f]/80 transition-colors duration-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3">
        {/* Student identity inputs */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-2.5">
          <div className="flex items-center justify-between gap-2 shrink-0">
            <span className="text-xs font-semibold text-sky-800 dark:text-cyan-200 tracking-wide whitespace-nowrap">
              Identitas Murid
            </span>
            <span className="md:hidden text-xs font-mono tabular-nums text-sky-700 dark:text-cyan-300 font-semibold whitespace-nowrap">
              {recordedCount}/4 Tercatat
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 flex-1">
            <label className="relative flex items-center">
              <IdCard className="w-4 h-4 text-sky-600/75 dark:text-cyan-400/70 absolute left-3 pointer-events-none" />
              <input
                type="text"
                aria-label="Nama Lengkap Murid"
                placeholder="Nama Lengkap..."
                value={studentName}
                onChange={(e) => onChangeName(e.target.value)}
                className="w-full h-10 text-xs sm:text-sm pl-9 pr-3 rounded-lg border border-sky-600/25 dark:border-cyan-500/25 bg-white dark:bg-[#040a17] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-sky-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-sky-500/20 dark:focus:ring-cyan-400/25 outline-none transition"
              />
            </label>

            <label className="relative flex items-center">
              <GraduationCap className="w-4 h-4 text-sky-600/75 dark:text-cyan-400/70 absolute left-3 pointer-events-none" />
              <input
                type="text"
                aria-label="Kelas Murid"
                placeholder="Kelas (misal: VIII-A)"
                value={studentClass}
                onChange={(e) => onChangeClass(e.target.value)}
                className="w-full h-10 text-xs sm:text-sm pl-9 pr-3 rounded-lg border border-sky-600/25 dark:border-cyan-500/25 bg-white dark:bg-[#040a17] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-sky-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-sky-500/20 dark:focus:ring-cyan-400/25 outline-none transition"
              />
            </label>

            <label className="relative flex items-center">
              <Users className="w-4 h-4 text-sky-600/75 dark:text-cyan-400/70 absolute left-3 pointer-events-none" />
              <input
                type="text"
                aria-label="Nomor Absen atau Kelompok"
                placeholder="No. Absen / Kelompok"
                value={studentGroup}
                onChange={(e) => onChangeGroup(e.target.value)}
                className="w-full h-10 text-xs sm:text-sm pl-9 pr-3 rounded-lg border border-sky-600/25 dark:border-cyan-500/25 bg-white dark:bg-[#040a17] text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-sky-500 dark:focus:border-cyan-400 focus:ring-2 focus:ring-sky-500/20 dark:focus:ring-cyan-400/25 outline-none transition"
              />
            </label>
          </div>
        </div>

        {/* 5-step inquiry navigation */}
        <nav aria-label="Tahapan Inkuiri" className="pt-2.5 border-t border-sky-600/15 dark:border-cyan-500/15 overflow-x-auto pb-0.5">
          <ol className="flex items-center gap-2 min-w-max lg:min-w-0">
            {STEPS.map((step) => {
              const Icon = STEP_ICONS[step.id];
              const isActive = activeStep === step.id;
              const isDone = activeStep > step.id;
              return (
                <li key={step.id} className="lg:flex-1 min-w-0">
                  <button
                    type="button"
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => {
                      soundEngine.play('nav');
                      onSelectStep(step.id);
                    }}
                    className={`w-full h-10 sm:h-11 px-2.5 sm:px-3 rounded-lg border text-xs font-semibold flex items-center gap-2 whitespace-nowrap cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:focus-visible:ring-cyan-400 ${
                      isActive
                        ? 'step-tab-active'
                        : isDone
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-400/35 dark:text-emerald-200 dark:hover:bg-emerald-500/15 dark:hover:border-emerald-400/60'
                          : 'bg-white/90 border-slate-300 text-slate-600 hover:text-sky-800 hover:border-sky-400 hover:bg-sky-50 dark:bg-[#081326]/70 dark:border-slate-700/80 dark:text-slate-300 dark:hover:text-cyan-100 dark:hover:border-cyan-500/45 dark:hover:bg-cyan-500/10'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md flex items-center justify-center text-[11px] font-mono font-bold shrink-0 ${
                        isActive
                          ? 'bg-sky-600 text-white dark:bg-cyan-400 dark:text-[#03101d] dark:shadow-[0_0_10px_rgba(0,240,255,0.65)]'
                          : isDone
                            ? 'bg-emerald-600 text-white dark:bg-emerald-400/90 dark:text-[#03130f]'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      }`}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : step.id}
                    </span>
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 hidden xl:block ${
                        isActive
                          ? 'text-sky-700 dark:text-cyan-300'
                          : isDone
                            ? 'text-emerald-700 dark:text-emerald-300'
                            : 'text-slate-500 dark:text-slate-400'
                      }`}
                    />
                    <span className="sm:hidden">{step.shortTitle}</span>
                    <span className="hidden sm:inline truncate">{step.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </div>
  );
};
