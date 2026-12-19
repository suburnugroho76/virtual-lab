import type {
  CategoryDefinition,
  CategoryKey,
  HardwareDefinition,
  HardwareKey,
  LabPersistedState,
  PasswordAnalysis,
  RecordedCategoryKey,
  StepDefinition,
  StrengthInfo,
} from '../types/lab';

export const STEPS: StepDefinition[] = [
  { id: 1, title: 'Beranda & Hipotesis', shortTitle: 'Hipotesis' },
  { id: 2, title: 'Materi & Konsep', shortTitle: 'Materi' },
  { id: 3, title: 'Ruang Eksperimen', shortTitle: 'Eksperimen' },
  { id: 4, title: 'Tabel Data & Analisis', shortTitle: 'Analisis' },
  { id: 5, title: 'Laporan Akhir', shortTitle: 'Laporan' },
];

export const RECORDED_KEYS: RecordedCategoryKey[] = ['cat1', 'cat2', 'cat3', 'cat4'];

export const CATEGORIES: Record<CategoryKey, CategoryDefinition> = {
  cat1: {
    id: 'cat1',
    short: 'Kategori 1',
    name: 'Hanya Angka',
    desc: 'Target: 4–6 digit angka (0–9)',
    examples: ['4829', '190527', '73910'],
    validate: (pw) => /^[0-9]{4,6}$/.test(pw),
    hint: 'Kategori 1 idealnya berisi 4 sampai 6 digit angka saja (0–9).',
  },
  cat2: {
    id: 'cat2',
    short: 'Kategori 2',
    name: 'Huruf Kecil Saja',
    desc: 'Target: 6–8 karakter huruf kecil (a–z)',
    examples: ['kucing', 'sekolah', 'bintangx'],
    validate: (pw) => /^[a-z]{6,8}$/.test(pw),
    hint: 'Kategori 2 idealnya berisi 6 sampai 8 karakter huruf kecil saja (a–z).',
  },
  cat3: {
    id: 'cat3',
    short: 'Kategori 3',
    name: 'Campuran Huruf & Angka',
    desc: 'Target: 8 karakter (a–z, A–Z, 0–9)',
    examples: ['Bima2027', 'Kopi79Px', 'Raja45Km'],
    validate: (pw) =>
      pw.length === 8 &&
      /[a-z]/.test(pw) &&
      /[A-Z]/.test(pw) &&
      /[0-9]/.test(pw) &&
      !/[^a-zA-Z0-9]/.test(pw),
    hint: 'Kategori 3 idealnya tepat 8 karakter campuran huruf kecil, huruf besar, dan angka (tanpa simbol).',
  },
  cat4: {
    id: 'cat4',
    short: 'Kategori 4',
    name: 'Kombinasi Lengkap + Simbol',
    desc: 'Target: >=12 karakter (a–z, A–Z, 0–9, simbol)',
    examples: ['Kucing!Merah#92', 'Siber@2027!Aman', 'Bintang$74Langit'],
    validate: (pw) =>
      pw.length >= 12 &&
      /[a-z]/.test(pw) &&
      /[A-Z]/.test(pw) &&
      /[0-9]/.test(pw) &&
      /[^a-zA-Z0-9]/.test(pw),
    hint: 'Kategori 4 idealnya minimal 12 karakter dengan campuran huruf besar, kecil, angka, dan simbol.',
  },
  free: {
    id: 'free',
    short: 'Uji Bebas',
    name: 'Eksplorasi Mandiri',
    desc: 'Uji kombinasi bebas (misal: a@9! vs kucingtidur)',
    examples: ['a@9!', 'kucingtidur', '123456'],
    validate: () => true,
    hint: '',
  },
};

export const HARDWARE: Record<HardwareKey, HardwareDefinition> = {
  pc: {
    key: 'pc',
    name: 'PC Biasa',
    rate: 1e6,
    label: '1 Juta/dtk (10⁶)',
    scientific: '10⁶ tebakan/dtk',
    note: 'Komputer atau laptop standar rumahan maupun sekolah.',
  },
  gpu: {
    key: 'gpu',
    name: 'GPU Gaming',
    rate: 1e9,
    label: '1 Miliar/dtk (10⁹)',
    scientific: '10⁹ tebakan/dtk',
    note: 'Kartu grafis modern yang memproses ribuan inti secara paralel.',
  },
  super: {
    key: 'super',
    name: 'Superkomputer',
    rate: 1e11,
    label: '100 Miliar/dtk (10¹¹)',
    scientific: '10¹¹ tebakan/dtk',
    note: 'Klaster banyak server khusus peretasan berskala besar.',
  },
};

export const COMMON_PATTERNS = [
  '1234',
  '12345',
  '123456',
  '12345678',
  '123456789',
  '0000',
  '1111',
  'password',
  'qwerty',
  'admin',
  'rahasia',
  'indonesia',
  'abc123',
  'iloveyou',
  '123123',
  'budi',
  'andi',
  'siti',
  'putri',
  'rizky',
];

export const BIBLIOGRAPHY = [
  {
    citation:
      'Grassi, P. A., Fenton, J. L., Newton, E. M., Perlner, R. A., Regenscheid, A. R., Burr, W. E., Richer, J. P., Lefkovitz, N. B., Danker, J. M., Choong, Y.-Y., Greene, K. K., & Theofanos, M. F. (2017/2024).',
    title: 'Digital Identity Guidelines: Authentication and Lifecycle Management (NIST Special Publication 800-63B)',
    publisher: 'National Institute of Standards and Technology.',
    url: 'https://pages.nist.gov/800-63-3/sp800-63b.html',
  },
  {
    citation: 'Badan Standar, Kurikulum, dan Asesmen Pendidikan (BSKAP). (2025).',
    title:
      'Keputusan Kepala BSKAP Nomor 046/H/KR/2025 tentang Capaian Pembelajaran pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah (Mata Pelajaran Informatika Fase D)',
    publisher: 'Kementerian Pendidikan Dasar dan Menengah RI.',
    url: 'https://kurikulum.kemdikbud.go.id/',
  },
  {
    citation: 'OWASP Foundation. (2024).',
    title: 'Authentication Cheat Sheet',
    publisher: 'Open Worldwide Application Security Project.',
    url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html',
  },
  {
    citation: 'Stallings, W. (2023).',
    title: 'Cryptography and Network Security: Principles and Practice (8th ed.)',
    publisher: 'Pearson Education.',
    url: 'https://www.pearson.com/',
  },
  {
    citation: 'Badan Siber dan Sandi Negara (BSSN). (2023).',
    title: 'Panduan Keamanan Kata Sandi dan Perlindungan Akun Digital bagi Masyarakat',
    publisher: 'Direktorat Keamanan Siber dan Sandi, BSSN RI.',
    url: 'https://www.bssn.go.id/',
  },
];

export const DEFAULT_PERSISTED_STATE: LabPersistedState = {
  studentName: '',
  studentClass: '',
  studentGroup: '',
  hypothesis: { q1: '', reason: '', verified: '' },
  records: { cat1: null, cat2: null, cat3: null, cat4: null },
  conclusion: { rules: '', summary: '' },
};

export const STORAGE_KEY = 'lab_maya_password_cyber_v1';

export function formatCombinations(num: number): string {
  if (!num || num === 0 || !Number.isFinite(num)) {
    return num === Infinity ? '> 10^308' : '-';
  }
  if (num < 1e6) return Math.round(num).toLocaleString('id-ID');
  if (num < 1e9) return `${(num / 1e6).toFixed(2)} Juta`;
  if (num < 1e12) return `${(num / 1e9).toFixed(2)} Miliar`;
  if (num < 1e15) return `${(num / 1e12).toFixed(2)} Triliun`;
  return num.toExponential(2).replace('e+', ' × 10^');
}

export function formatDuration(sec: number): string {
  if (sec < 0.001) return '< 1 milidetik (Instan)';
  if (sec < 1) return `${Math.round(sec * 1000)} milidetik`;
  if (sec < 60) return `${sec.toFixed(1)} detik`;
  const min = sec / 60;
  if (min < 60) return `${min.toFixed(1)} menit`;
  const hrs = min / 60;
  if (hrs < 24) return `${hrs.toFixed(1)} jam`;
  const days = hrs / 24;
  if (days < 365) return `${Math.round(days)} hari`;
  const years = days / 365.25;
  if (years < 1000) return `${Math.round(years).toLocaleString('id-ID')} tahun`;
  if (years < 1e6) return `${(years / 1000).toFixed(1)} ribu tahun`;
  if (years < 1e9) return `${(years / 1e6).toFixed(1)} juta tahun`;
  if (years < 13.8e9) return `${(years / 1e9).toFixed(1)} miliar tahun`;
  return 'Miliaran tahun (Melampaui usia alam semesta)';
}

export function getStrengthTone(
  isEmpty: boolean,
  isCommon: boolean,
  entropy: number
): 'empty' | 'weak' | 'medium' | 'strong' | 'very-strong' {
  if (isEmpty) return 'empty';
  if (isCommon || entropy < 36) return 'weak';
  if (entropy < 60) return 'medium';
  if (entropy < 80) return 'strong';
  return 'very-strong';
}

export function analyzePassword(pw: string, hardwareKey: HardwareKey = 'gpu'): PasswordAnalysis {
  const L = pw.length;
  const hasNum = /[0-9]/.test(pw);
  const hasLower = /[a-z]/.test(pw);
  const hasUpper = /[A-Z]/.test(pw);
  const hasSym = /[^a-zA-Z0-9]/.test(pw);

  let N = 0;
  if (hasNum) N += 10;
  if (hasLower) N += 26;
  if (hasUpper) N += 26;
  if (hasSym) N += 32;

  const lowerPw = pw.toLowerCase();
  let isCommon = false;
  let commonReason = '';
  if (L > 0) {
    if (COMMON_PATTERNS.includes(lowerPw)) {
      isCommon = true;
      commonReason = `Password "${pw}" ada di daftar kata sandi paling umum. Peretas dapat membobolnya secara instan (< 1 milidetik) dengan Dictionary Attack.`;
    } else if (/^(.)\1{2,}$/.test(pw)) {
      isCommon = true;
      commonReason = `Password hanya mengulang karakter "${pw[0]}". Pola berulang langsung ditebak oleh program peretas.`;
    } else if (/^(0123|1234|2345|3456|4567|5678|6789|9876|8765)/.test(pw)) {
      isCommon = true;
      commonReason = `Password "${pw}" mengandung urutan angka berurutan yang sangat mudah ditebak.`;
    } else if (/^(0[1-9]|[12][0-9]|3[01])(0[1-9]|1[0-2])(19|20)\d{2}$/.test(pw)) {
      isCommon = true;
      commonReason = `Password "${pw}" menyerupai format tanggal lahir (DDMMYYYY) yang sangat rentan terhadap Dictionary Attack.`;
    }
  }

  const entropy = L > 0 && N > 0 ? L * Math.log2(N) : 0;
  const combinations = L > 0 && N > 0 ? Math.pow(N, L) : 0;
  const rate = HARDWARE[hardwareKey].rate;
  const seconds = combinations / rate;

  let strength: StrengthInfo = {
    label: 'Belum ada input',
    percent: 0,
    barClass: 'bg-slate-300 dark:bg-slate-700',
    textClass: 'text-slate-600 dark:text-slate-400',
    borderClass: 'border-slate-300 dark:border-slate-700',
    bgClass: 'bg-slate-100 dark:bg-slate-800/60',
    printBadgeClass: 'bg-slate-100 text-slate-600 border-slate-300',
  };

  if (L > 0) {
    if (isCommon || entropy < 28) {
      strength = {
        label: 'Sangat Lemah',
        percent: 20,
        barClass: 'bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.55)]',
        textClass: 'text-rose-700 dark:text-rose-300',
        borderClass: 'border-rose-300 dark:border-rose-500/50',
        bgClass: 'bg-rose-50 dark:bg-rose-500/15',
        printBadgeClass: 'bg-red-100 text-red-700 border-red-300',
      };
    } else if (entropy < 36) {
      strength = {
        label: 'Lemah',
        percent: 38,
        barClass: 'bg-orange-500 shadow-[0_0_12px_rgba(249,115,22,0.55)]',
        textClass: 'text-orange-700 dark:text-orange-300',
        borderClass: 'border-orange-300 dark:border-orange-500/50',
        bgClass: 'bg-orange-50 dark:bg-orange-500/15',
        printBadgeClass: 'bg-orange-100 text-orange-800 border-orange-300',
      };
    } else if (entropy < 60) {
      strength = {
        label: 'Sedang',
        percent: 62,
        barClass: 'bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.55)]',
        textClass: 'text-amber-800 dark:text-amber-300',
        borderClass: 'border-amber-300 dark:border-amber-400/50',
        bgClass: 'bg-amber-50 dark:bg-amber-400/15',
        printBadgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
      };
    } else if (entropy < 80) {
      strength = {
        label: 'Kuat',
        percent: 84,
        barClass: 'bg-emerald-500 dark:bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.55)]',
        textClass: 'text-emerald-700 dark:text-emerald-300',
        borderClass: 'border-emerald-300 dark:border-emerald-400/50',
        bgClass: 'bg-emerald-50 dark:bg-emerald-400/15',
        printBadgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      };
    } else {
      strength = {
        label: 'Sangat Kuat',
        percent: 100,
        barClass: 'bg-sky-500 dark:bg-cyan-400 shadow-[0_0_16px_rgba(0,240,255,0.7)]',
        textClass: 'text-sky-800 dark:text-cyan-200',
        borderClass: 'border-sky-300 dark:border-cyan-400/60',
        bgClass: 'bg-sky-50 dark:bg-cyan-400/15',
        printBadgeClass: 'bg-sky-100 text-sky-800 border-sky-300',
      };
    }
  }

  return {
    L,
    N,
    hasNum,
    hasLower,
    hasUpper,
    hasSym,
    isCommon,
    commonReason,
    entropy,
    combinations,
    seconds,
    formattedComb: formatCombinations(combinations),
    formattedTime:
      L === 0 ? '-' : isCommon ? '< 1 milidetik (Instan - Pola Umum)' : formatDuration(seconds),
    strength,
  };
}

export function getEntropyBarColor(val: number): string {
  if (val < 36) return 'bg-rose-500';
  if (val < 60) return 'bg-amber-400';
  if (val < 80) return 'bg-emerald-500 dark:bg-emerald-400';
  return 'bg-sky-500 dark:bg-cyan-400';
}

export function getEntropyGlowShadow(val: number): string {
  if (val < 36) return '0 0 12px rgba(244,63,94,0.45)';
  if (val < 60) return '0 0 12px rgba(251,191,36,0.45)';
  if (val < 80) return '0 0 12px rgba(52,211,153,0.45)';
  return '0 0 14px rgba(6,182,212,0.55)';
}

export function getStatusBadgeClasses(tone: 'empty' | 'weak' | 'medium' | 'strong' | 'very-strong'): string {
  switch (tone) {
    case 'weak':
      return 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/50';
    case 'medium':
      return 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/50';
    case 'strong':
      return 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/50';
    case 'very-strong':
      return 'bg-sky-50 text-sky-800 border-sky-300 dark:bg-cyan-400/15 dark:text-cyan-200 dark:border-cyan-400/60';
    default:
      return 'bg-slate-100 text-slate-600 border-slate-300 dark:bg-slate-800/70 dark:text-slate-400 dark:border-slate-700';
  }
}

export function getPrintBadgeClasses(tone: 'empty' | 'weak' | 'medium' | 'strong' | 'very-strong'): string {
  switch (tone) {
    case 'weak':
      return 'bg-red-100 text-red-800 border-red-300';
    case 'medium':
      return 'bg-amber-100 text-amber-900 border-amber-300';
    case 'strong':
      return 'bg-emerald-100 text-emerald-900 border-emerald-300';
    case 'very-strong':
      return 'bg-sky-100 text-sky-900 border-sky-300';
    default:
      return 'bg-slate-100 text-slate-600 border-slate-300';
  }
}
