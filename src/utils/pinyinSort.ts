import type { LocaleCode } from '../types/hsk';

export type WordSortMode = 'lesson' | 'bpmf';

/** Official Mandarin Pinyin Initial (声母) sequence + zero-initial vowels */
export const BPMF_INITIAL_ORDER = [
  'b',
  'p',
  'm',
  'f',
  'd',
  't',
  'n',
  'l',
  'g',
  'k',
  'h',
  'j',
  'q',
  'x',
  'zh',
  'ch',
  'sh',
  'r',
  'z',
  'c',
  's',
  'y',
  'w',
  'a/o/e',
] as const;

const BPMF_ORDER_INDEX = new Map<string, number>(
  BPMF_INITIAL_ORDER.map((initial, idx) => [initial, idx])
);

const TONE_CHAR_MAP: Record<string, string> = {
  ā: 'a',
  á: 'a',
  ǎ: 'a',
  à: 'a',
  ē: 'e',
  é: 'e',
  ě: 'e',
  è: 'e',
  ī: 'i',
  í: 'i',
  ǐ: 'i',
  ì: 'i',
  ō: 'o',
  ó: 'o',
  ǒ: 'o',
  ò: 'o',
  ū: 'u',
  ú: 'u',
  ǔ: 'u',
  ù: 'u',
  ǖ: 'u',
  ǘ: 'u',
  ǚ: 'u',
  ǜ: 'u',
  ü: 'u',
  ń: 'n',
  ň: 'n',
  ǹ: 'n',
  ḿ: 'm',
};

/**
 * Normalizes tone-marked Mandarin Pinyin into lowercase ASCII letters for sorting.
 */
export function normalizePinyin(py: string): string {
  const lowered = py.trim().toLowerCase();
  let mapped = '';
  for (const ch of lowered) {
    mapped += TONE_CHAR_MAP[ch] ?? ch;
  }
  return mapped
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extracts the official Mandarin Pinyin initial (声母: b, p, m, f, ..., zh, ch, sh, ..., w, or a/o/e).
 */
export function getPinyinBpmfGroup(py: string): string {
  const clean = normalizePinyin(py).replace(/[^a-z]/g, '');
  if (!clean) return 'a/o/e';

  if (clean.startsWith('zh')) return 'zh';
  if (clean.startsWith('ch')) return 'ch';
  if (clean.startsWith('sh')) return 'sh';

  const first = clean[0];
  if (BPMF_ORDER_INDEX.has(first)) {
    return first;
  }
  return 'a/o/e';
}

export function compareWordsByInitials(
  a: { w: string; py: string },
  b: { w: string; py: string }
): number {
  const groupA = getPinyinBpmfGroup(a.py);
  const groupB = getPinyinBpmfGroup(b.py);
  const idxA = BPMF_ORDER_INDEX.get(groupA) ?? 99;
  const idxB = BPMF_ORDER_INDEX.get(groupB) ?? 99;
  if (idxA !== idxB) return idxA - idxB;

  const normA = normalizePinyin(a.py);
  const normB = normalizePinyin(b.py);
  const normCmp = normA.localeCompare(normB, 'en');
  if (normCmp !== 0) return normCmp;

  const pyCmp = a.py.localeCompare(b.py, 'en');
  if (pyCmp !== 0) return pyCmp;

  return a.w.localeCompare(b.w, 'zh-CN');
}

export interface WordSortGroup<T> {
  key: string;
  label: string;
  items: T[];
}

export function sortAndGroupWords<T extends { w: string; py: string }>(
  items: readonly T[],
  mode: WordSortMode
): { items: T[]; groups: WordSortGroup<T>[] } {
  if (mode === 'lesson') {
    return {
      items: [...items],
      groups: [],
    };
  }

  const sorted = [...items].sort(compareWordsByInitials);
  const groupMap = new Map<string, T[]>();

  for (const item of sorted) {
    const key = getPinyinBpmfGroup(item.py);
    const bucket = groupMap.get(key);
    if (bucket) {
      bucket.push(item);
    } else {
      groupMap.set(key, [item]);
    }
  }

  const groups: WordSortGroup<T>[] = Array.from(groupMap.entries()).map(
    ([key, groupItems]) => ({
      key,
      label: key,
      items: groupItems,
    })
  );

  return { items: sorted, groups };
}

export interface VocabSortUiCopy {
  sortLabel: string;
  lessonOrder: string;
  bpmfOrder: string;
  bpmfHint: string;
  allFilter: string;
  wordsUnit: string;
}

const SORT_UI_BY_LOCALE: Partial<Record<LocaleCode, VocabSortUiCopy>> = {
  en: {
    sortLabel: 'Order',
    lessonOrder: 'Lesson',
    bpmfOrder: 'Initials',
    bpmfHint: 'Mandarin Pinyin initials (b, p, m, f...)',
    allFilter: 'All',
    wordsUnit: 'words',
  },
  zh: {
    sortLabel: '排序',
    lessonOrder: '课文顺序',
    bpmfOrder: '声母顺序',
    bpmfHint: '按汉语拼音声母顺序 (b, p, m, f...)',
    allFilter: '全部',
    wordsUnit: '词',
  },
  km: {
    sortLabel: 'តម្រៀប',
    lessonOrder: 'តាមមេរៀន',
    bpmfOrder: 'ព្យញ្ជនៈចិន',
    bpmfHint: 'តាមលំដាប់ព្យញ្ជនៈភីងអ៊ីន (b, p, m, f...)',
    allFilter: 'ទាំងអស់',
    wordsUnit: 'ពាក្យ',
  },
  vi: {
    sortLabel: 'Sắp xếp',
    lessonOrder: 'Theo bài',
    bpmfOrder: 'Thanh mẫu',
    bpmfHint: 'Thứ tự thanh mẫu Bính âm (b, p, m, f...)',
    allFilter: 'Tất cả',
    wordsUnit: 'từ',
  },
  ru: {
    sortLabel: 'Порядок',
    lessonOrder: 'По уроку',
    bpmfOrder: 'Инициали',
    bpmfHint: 'Порядок инициалей пиньинь (b, p, m, f...)',
    allFilter: 'Все',
    wordsUnit: 'слов',
  },
  ko: {
    sortLabel: '정렬',
    lessonOrder: '과별 순서',
    bpmfOrder: '성모순',
    bpmfHint: '병음 성모 순서 (b, p, m, f...)',
    allFilter: '전체',
    wordsUnit: '단어',
  },
  lo: {
    sortLabel: 'ຈັດລຽງ',
    lessonOrder: 'ຕາມບົດ',
    bpmfOrder: 'ພະຍັນຊະນະ',
    bpmfHint: 'ຕາມລຳດັບພະຍັນຊະນະພິນອິນ (b, p, m, f...)',
    allFilter: 'ທັງໝົດ',
    wordsUnit: 'ຄຳ',
  },
  'ar-DZ': {
    sortLabel: 'الترتيب',
    lessonOrder: 'حسب الدرس',
    bpmfOrder: 'الحروف الصينية',
    bpmfHint: 'ترتيب الحروف الصوتية الصينية (b, p, m, f...)',
    allFilter: 'الكل',
    wordsUnit: 'كلمات',
  },
  'fr-TD': {
    sortLabel: 'Trier',
    lessonOrder: 'Par leçon',
    bpmfOrder: 'Initiales',
    bpmfHint: 'Ordre des initiales pinyin (b, p, m, f...)',
    allFilter: 'Tout',
    wordsUnit: 'mots',
  },
};

export function getVocabSortUi(locale: LocaleCode): VocabSortUiCopy {
  return SORT_UI_BY_LOCALE[locale] ?? SORT_UI_BY_LOCALE.en!;
}
