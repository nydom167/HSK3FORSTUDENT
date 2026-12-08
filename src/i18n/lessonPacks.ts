import type { CourseId, Lesson, LocaleCode, LocaleLessonPack } from '../types/hsk';
import { getLessonLocalizedMeta } from './locales';

const hsk3PackCache: Partial<Record<LocaleCode, LocaleLessonPack>> = {};
const hsk4PackCache: Partial<Record<LocaleCode, LocaleLessonPack>> = {};

export function getCachedLessonPack(
  locale: LocaleCode,
  course: CourseId = 'hsk3'
): LocaleLessonPack | null {
  return (course === 'hsk4' ? hsk4PackCache[locale] : hsk3PackCache[locale]) ?? null;
}

export async function loadLessonPack(
  locale: LocaleCode,
  course: CourseId = 'hsk3'
): Promise<LocaleLessonPack | null> {
  if (locale === 'en' || locale === 'en-NG') {
    return null;
  }

  const cache = course === 'hsk4' ? hsk4PackCache : hsk3PackCache;
  const cached = cache[locale];
  if (cached) {
    return cached;
  }

  let loaded: LocaleLessonPack | null = null;

  if (course === 'hsk4') {
    switch (locale) {
      case 'zh': {
        const mod = await import('./packs/hsk4/zh');
        loaded = mod.ZH_HSK4_LESSON_PACK;
        break;
      }
      case 'km': {
        const mod = await import('./packs/hsk4/km');
        loaded = mod.KM_HSK4_LESSON_PACK;
        break;
      }
      case 'vi': {
        const mod = await import('./packs/hsk4/vi');
        loaded = mod.VI_HSK4_LESSON_PACK;
        break;
      }
      case 'ru': {
        const mod = await import('./packs/hsk4/ru');
        loaded = mod.RU_HSK4_LESSON_PACK;
        break;
      }
      case 'ko': {
        const mod = await import('./packs/hsk4/ko');
        loaded = mod.KO_HSK4_LESSON_PACK;
        break;
      }
      case 'lo': {
        const mod = await import('./packs/hsk4/lo');
        loaded = mod.LO_HSK4_LESSON_PACK;
        break;
      }
      case 'ar-DZ': {
        const mod = await import('./packs/hsk4/ar-DZ');
        loaded = mod.AR_DZ_HSK4_LESSON_PACK;
        break;
      }
      case 'ha-NG': {
        const mod = await import('./packs/hsk4/ha-NG');
        loaded = mod.HA_NG_HSK4_LESSON_PACK;
        break;
      }
      case 'ur-PK': {
        const mod = await import('./packs/hsk4/ur-PK');
        loaded = mod.UR_PK_HSK4_LESSON_PACK;
        break;
      }
      case 'fr-TD': {
        const mod = await import('./packs/hsk4/fr-TD');
        loaded = mod.FR_TD_HSK4_LESSON_PACK;
        break;
      }
      default:
        loaded = null;
    }
  } else {
    switch (locale) {
      case 'zh': {
        const mod = await import('./packs/zh');
        loaded = mod.ZH_LESSON_PACK;
        break;
      }
      case 'km': {
        const mod = await import('./packs/km');
        loaded = mod.KM_LESSON_PACK;
        break;
      }
      case 'vi': {
        const mod = await import('./packs/vi');
        loaded = mod.VI_LESSON_PACK;
        break;
      }
      case 'ru': {
        const mod = await import('./packs/ru');
        loaded = mod.RU_LESSON_PACK;
        break;
      }
      case 'ko': {
        const mod = await import('./packs/ko');
        loaded = mod.KO_LESSON_PACK;
        break;
      }
      case 'lo': {
        const mod = await import('./packs/lo');
        loaded = mod.LO_LESSON_PACK;
        break;
      }
      case 'ar-DZ': {
        const mod = await import('./packs/ar-DZ');
        loaded = mod.AR_DZ_LESSON_PACK;
        break;
      }
      case 'ha-NG': {
        const mod = await import('./packs/ha-NG');
        loaded = mod.HA_NG_LESSON_PACK;
        break;
      }
      case 'ur-PK': {
        const mod = await import('./packs/ur-PK');
        loaded = mod.UR_PK_LESSON_PACK;
        break;
      }
      case 'fr-TD': {
        const mod = await import('./packs/fr-TD');
        loaded = mod.FR_TD_LESSON_PACK;
        break;
      }
      default:
        loaded = null;
    }
  }

  if (loaded) {
    cache[locale] = loaded;
  }
  return loaded;
}

function stripEnglishParen(text: string): string {
  return text.replace(/\s*\([A-Za-z][^)]*\)\s*$/g, '').trim();
}

export function getLocalizedLesson(
  lesson: Lesson,
  pack: LocaleLessonPack | null,
  locale: LocaleCode
): Lesson {
  if (locale === 'en' || locale === 'en-NG') {
    return lesson;
  }

  const course: CourseId = lesson.course ?? 'hsk3';
  const isChineseOnly = locale === 'zh';
  const entry = pack?.[lesson.id];
  const meta = getLessonLocalizedMeta(locale, lesson.id, course);

  return {
    ...lesson,
    titleEn: isChineseOnly ? '' : meta.title,
    theme: meta.theme,
    vocab: lesson.vocab.map((item, idx) => {
      if (isChineseOnly) {
        return {
          ...item,
          en: '',
          exEn: '',
        };
      }
      const pair = entry?.vocab[idx];
      return {
        ...item,
        en: pair?.[0] ?? item.en,
        exEn: pair?.[1] ?? item.exEn,
      };
    }),
    texts: lesson.texts.map((textItem, tIdx) => {
      const tEntry = entry?.texts[tIdx];
      return {
        ...textItem,
        title: tEntry?.title ?? (isChineseOnly ? stripEnglishParen(textItem.title) : textItem.title),
        context: tEntry?.context ?? textItem.context,
        lines: textItem.lines.map((line, lIdx) => ({
          ...line,
          en: isChineseOnly ? '' : tEntry?.lines[lIdx] ?? line.en,
        })),
      };
    }),
    grammar: lesson.grammar.map((gp, gIdx) => {
      const gEntry = entry?.grammar[gIdx];
      return {
        ...gp,
        title: gEntry?.title ?? (isChineseOnly ? stripEnglishParen(gp.title) : gp.title),
        pattern: gEntry?.pattern ?? gp.pattern,
        explanation: gEntry?.explanation ?? gp.explanation,
        examples: gp.examples.map((ex, eIdx) => ({
          ...ex,
          en: isChineseOnly ? '' : gEntry?.examples[eIdx] ?? ex.en,
        })),
      };
    }),
  };
}
