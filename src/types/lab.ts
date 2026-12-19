export type StepId = 1 | 2 | 3 | 4 | 5;

export type CategoryKey = 'cat1' | 'cat2' | 'cat3' | 'cat4' | 'free';

export type RecordedCategoryKey = 'cat1' | 'cat2' | 'cat3' | 'cat4';

export type HardwareKey = 'pc' | 'gpu' | 'super';

export type InfoTabKey = 'profil' | 'pustaka' | 'aset';

export type HypothesisChoice = '' | 'A' | 'B';

export type HypothesisStatus = '' | 'Terbukti' | 'Tidak Terbukti';

export type StrengthLevel =
  | 'Belum ada input'
  | 'Sangat Lemah'
  | 'Lemah'
  | 'Sedang'
  | 'Kuat'
  | 'Sangat Kuat';

export interface StepDefinition {
  id: StepId;
  title: string;
  shortTitle: string;
}

export interface CategoryDefinition {
  id: CategoryKey;
  short: string;
  name: string;
  desc: string;
  examples: string[];
  hint: string;
  validate: (pw: string) => boolean;
}

export interface HardwareDefinition {
  key: HardwareKey;
  name: string;
  rate: number;
  label: string;
  scientific: string;
  note: string;
}

export interface StrengthInfo {
  label: StrengthLevel;
  percent: number;
  barClass: string;
  textClass: string;
  borderClass: string;
  bgClass: string;
  printBadgeClass: string;
}

export interface PasswordAnalysis {
  L: number;
  N: number;
  hasNum: boolean;
  hasLower: boolean;
  hasUpper: boolean;
  hasSym: boolean;
  isCommon: boolean;
  commonReason: string;
  entropy: number;
  combinations: number;
  seconds: number;
  formattedComb: string;
  formattedTime: string;
  strength: StrengthInfo;
}

export interface RecordedResult {
  categoryKey: RecordedCategoryKey;
  categoryName: string;
  password: string;
  L: number;
  N: number;
  entropy: number;
  time: string;
  hardware: string;
  statusLabel: StrengthLevel;
  strengthTone: 'empty' | 'weak' | 'medium' | 'strong' | 'very-strong';
}

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'warning' | 'info' | 'danger';
}

export interface LabPersistedState {
  studentName: string;
  studentClass: string;
  studentGroup: string;
  hypothesis: {
    q1: HypothesisChoice;
    reason: string;
    verified: HypothesisStatus;
  };
  records: Record<RecordedCategoryKey, RecordedResult | null>;
  conclusion: {
    rules: string;
    summary: string;
  };
}
