import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  getCachedLessonPack,
  getLocalizedLesson,
  loadLessonPack,
} from '../i18n/lessonPacks';
import {
  detectBrowserLocale,
  getLocaleConfig,
  isSupportedLocale,
  LOCALE_CONFIGS,
} from '../i18n/locales';
import { TRANSLATIONS, type UIStrings } from '../i18n/translations';
import type { Lesson, LocaleCode, LocaleConfig, LocaleLessonPack, LocaleSource } from '../types/hsk';

const STORAGE_LOCALE_KEY = 'hsk3_locale_preference_v1';
const STORAGE_SOURCE_KEY = 'hsk3_locale_source_v1';

interface I18nContextValue {
  locale: LocaleCode;
  localeConfig: LocaleConfig;
  source: LocaleSource;
  browserTag: string;
  t: UIStrings;
  lessonPack: LocaleLessonPack | null;
  localizeLesson: (lesson: Lesson) => Lesson;
  setLocale: (next: LocaleCode) => void;
  resetToAutoDetect: () => void;
  allLocales: LocaleConfig[];
}

const I18nContext = createContext<I18nContextValue | null>(null);

function resolveInitialLocale(): {
  locale: LocaleCode;
  source: LocaleSource;
  browserTag: string;
} {
  const detected = detectBrowserLocale();
  try {
    const savedSource = localStorage.getItem(STORAGE_SOURCE_KEY);
    const savedLocale = localStorage.getItem(STORAGE_LOCALE_KEY);
    if (savedSource === 'manual' && savedLocale && isSupportedLocale(savedLocale)) {
      return {
        locale: savedLocale,
        source: 'manual',
        browserTag: detected.browserTag,
      };
    }
  } catch {
    // Ignore storage access errors in private browsing
  }
  return {
    locale: detected.locale,
    source: 'auto',
    browserTag: detected.browserTag,
  };
}

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => resolveInitialLocale(), []);
  const [locale, setLocaleState] = useState<LocaleCode>(initial.locale);
  const [source, setSource] = useState<LocaleSource>(initial.source);
  const [browserTag, setBrowserTag] = useState<string>(initial.browserTag);
  const [lessonPack, setLessonPack] = useState<LocaleLessonPack | null>(() =>
    getCachedLessonPack(initial.locale, 'hsk3')
  );
  const [hsk4LessonPack, setHsk4LessonPack] = useState<LocaleLessonPack | null>(() =>
    getCachedLessonPack(initial.locale, 'hsk4')
  );

  const localeConfig = useMemo(() => getLocaleConfig(locale), [locale]);
  const t = useMemo(() => TRANSLATIONS[locale] ?? TRANSLATIONS.en, [locale]);

  useEffect(() => {
    let cancelled = false;
    if (locale === 'en' || locale === 'en-NG') {
      setLessonPack(null);
      setHsk4LessonPack(null);
      return;
    }

    const cached3 = getCachedLessonPack(locale, 'hsk3');
    const cached4 = getCachedLessonPack(locale, 'hsk4');
    if (cached3) setLessonPack(cached3);
    if (cached4) setHsk4LessonPack(cached4);

    if (cached3 && cached4) {
      return;
    }

    Promise.all([
      cached3 ? Promise.resolve(cached3) : loadLessonPack(locale, 'hsk3'),
      cached4 ? Promise.resolve(cached4) : loadLessonPack(locale, 'hsk4'),
    ])
      .then(([pack3, pack4]) => {
        if (!cancelled) {
          setLessonPack(pack3);
          setHsk4LessonPack(pack4);
        }
      })
      .catch(() => {
        if (!cancelled) {
          if (!cached3) setLessonPack(null);
          if (!cached4) setHsk4LessonPack(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [locale]);

  const localizeLesson = useCallback(
    (lesson: Lesson) =>
      getLocalizedLesson(
        lesson,
        lesson.course === 'hsk4' ? hsk4LessonPack : lessonPack,
        locale
      ),
    [hsk4LessonPack, lessonPack, locale]
  );

  // Sync HTML lang, RTL/LTR direction, and SEO meta tags on locale change
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = localeConfig.code;
    document.documentElement.dir = localeConfig.dir;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t.seoDescription);
    }
  }, [localeConfig, t.seoDescription]);

  // Listen to browser language changes automatically when in 'auto' mode
  useEffect(() => {
    if (typeof window === 'undefined' || source !== 'auto') return;
    const handleLanguageChange = () => {
      const detected = detectBrowserLocale();
      setLocaleState(detected.locale);
      setBrowserTag(detected.browserTag);
    };
    window.addEventListener('languagechange', handleLanguageChange);
    return () => window.removeEventListener('languagechange', handleLanguageChange);
  }, [source]);

  const setLocale = useCallback((next: LocaleCode) => {
    setLocaleState(next);
    setSource('manual');
    try {
      localStorage.setItem(STORAGE_LOCALE_KEY, next);
      localStorage.setItem(STORAGE_SOURCE_KEY, 'manual');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const resetToAutoDetect = useCallback(() => {
    const detected = detectBrowserLocale();
    setLocaleState(detected.locale);
    setBrowserTag(detected.browserTag);
    setSource('auto');
    try {
      localStorage.removeItem(STORAGE_LOCALE_KEY);
      localStorage.setItem(STORAGE_SOURCE_KEY, 'auto');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      localeConfig,
      source,
      browserTag,
      t,
      lessonPack,
      localizeLesson,
      setLocale,
      resetToAutoDetect,
      allLocales: LOCALE_CONFIGS,
    }),
    [locale, localeConfig, source, browserTag, t, lessonPack, localizeLesson, setLocale, resetToAutoDetect]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return ctx;
}
