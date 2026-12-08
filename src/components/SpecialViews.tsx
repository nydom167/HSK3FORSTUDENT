import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Search, Star } from 'lucide-react';
import { getLessonLocalizedMeta } from '../i18n/locales';
import { formatTemplate } from '../i18n/translations';
import { useI18n } from '../hooks/useI18n';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import type { CourseId, GrammarPoint, Lesson, StudyTab, VocabItem } from '../types/hsk';
import { VocabCard } from './VocabCard';

interface StarredBankViewProps {
  course: CourseId;
  lessons: Lesson[];
  starredWords: Record<string, boolean>;
  masteredWords: Record<string, boolean>;
  showPinyin: boolean;
  showMeaning: boolean;
  speakingKey: string | null;
  loadingKey?: string | null;
  speechProgress?: number;
  onSpeak: (text: string, key: string) => void;
  onToggleMastered: (lessonId: number, word: string) => void;
  onToggleStarred: (lessonId: number, word: string) => void;
  onBackToLesson: () => void;
  onOpenLesson: (lessonId: number, tab?: StudyTab) => void;
}

export const StarredBankView: React.FC<StarredBankViewProps> = ({
  course,
  lessons,
  starredWords,
  masteredWords,
  showPinyin,
  showMeaning,
  speakingKey,
  loadingKey = null,
  speechProgress = 0,
  onSpeak,
  onToggleMastered,
  onToggleStarred,
  onBackToLesson,
  onOpenLesson,
}) => {
  const { locale, localizeLesson, t } = useI18n();

  const starredEntries = useMemo(() => {
    const items: { lessonId: number; volume?: '4A' | '4B'; theme: string; item: VocabItem }[] = [];
    for (const rawLesson of lessons) {
      const lesson = localizeLesson(rawLesson);
      const theme = getLessonLocalizedMeta(locale, lesson.id, rawLesson.course ?? 'hsk3').theme;
      for (const item of lesson.vocab) {
        if (starredWords[`${lesson.id}_${item.w}`]) {
          items.push({ lessonId: lesson.id, volume: rawLesson.volume, theme, item });
        }
      }
    }
    return items;
  }, [lessons, locale, localizeLesson, starredWords]);

  return (
    <div className="space-y-5">
      <section
        onPointerMove={handleInkCardPointerMove}
        className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-xs"
      >
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-bronze-600 dark:text-amber-300">
            {t.starredBankTag} · {course === 'hsk4' ? 'HSK 4' : 'HSK 3'}
          </p>
          <h1 className="hanzi-serif text-2xl font-bold text-[#231A14] dark:text-slate-100">
            {t.starredBankTitle}
          </h1>
          <p className="text-sm text-[#5E4E40] dark:text-slate-300">
            {formatTemplate(t.starredBankDesc, { count: lessons.length })}
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={onBackToLesson}
          className="self-start sm:self-auto px-4 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1E2532] hover:bg-[#F0E6D2] dark:hover:bg-[#273142] text-sm font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.backToLesson}</span>
        </motion.button>
      </section>

      {starredEntries.length === 0 ? (
        <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-10 text-center space-y-2.5 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-bronze-100 dark:bg-amber-950/60 text-bronze-600 dark:text-amber-300 flex items-center justify-center mx-auto">
            <Star className="w-6 h-6" />
          </div>
          <h2 className="hanzi-serif text-lg font-bold text-[#231A14] dark:text-slate-100">
            {t.noStarredTitle}
          </h2>
          <p className="text-sm text-[#7A6856] dark:text-slate-400 max-w-md mx-auto">
            {t.noStarredDesc}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4">
          {starredEntries.map(({ lessonId, volume, theme, item }, idx) => {
            const key = `${lessonId}_${item.w}`;
            const courseTag = course === 'hsk4' ? `HSK ${volume ?? '4'} · ` : '';
            const badge =
              locale === 'zh'
                ? `${courseTag}${t.lessonBadgePrefix} ${lessonId} 课 · ${theme}`
                : `${courseTag}${t.lessonBadgePrefix} ${lessonId} · ${theme}`;

            return (
              <VocabCard
                key={key}
                lessonId={lessonId}
                item={item}
                cardIndex={idx}
                isMastered={Boolean(masteredWords[key])}
                isStarred={true}
                showPinyin={showPinyin}
                showMeaning={showMeaning}
                speakingKey={speakingKey}
                loadingKey={loadingKey}
                speechProgress={speechProgress}
                onSpeak={onSpeak}
                onToggleMastered={onToggleMastered}
                onToggleStarred={onToggleStarred}
                lessonBadge={badge}
                onOpenLesson={(id) => onOpenLesson(id, 'vocab')}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

interface GlobalSearchViewProps {
  course: CourseId;
  lessons: Lesson[];
  query: string;
  masteredWords: Record<string, boolean>;
  starredWords: Record<string, boolean>;
  showPinyin: boolean;
  showMeaning: boolean;
  speakingKey: string | null;
  loadingKey?: string | null;
  speechProgress?: number;
  onSpeak: (text: string, key: string) => void;
  onToggleMastered: (lessonId: number, word: string) => void;
  onToggleStarred: (lessonId: number, word: string) => void;
  onClearSearch: () => void;
  onOpenLesson: (lessonId: number, tab?: StudyTab) => void;
}

export const GlobalSearchView: React.FC<GlobalSearchViewProps> = ({
  course,
  lessons,
  query,
  masteredWords,
  starredWords,
  showPinyin,
  showMeaning,
  speakingKey,
  loadingKey = null,
  speechProgress = 0,
  onSpeak,
  onToggleMastered,
  onToggleStarred,
  onClearSearch,
  onOpenLesson,
}) => {
  const { locale, localeConfig, localizeLesson, t } = useI18n();

  const { vocabMatches, grammarMatches } = useMemo(() => {
    const q = query.trim().toLowerCase();
    const vMatches: { lessonId: number; volume?: '4A' | '4B'; item: VocabItem }[] = [];
    const gMatches: { lessonId: number; volume?: '4A' | '4B'; point: GrammarPoint }[] = [];

    if (!q) return { vocabMatches: vMatches, grammarMatches: gMatches };

    for (const rawLesson of lessons) {
      const lesson = localizeLesson(rawLesson);
      for (const item of lesson.vocab) {
        const haystack = `${item.w} ${item.py} ${item.en} ${item.ex} ${item.exEn}`.toLowerCase();
        if (haystack.includes(q)) {
          vMatches.push({ lessonId: lesson.id, volume: rawLesson.volume, item });
        }
      }

      for (const gp of lesson.grammar) {
        const exText = gp.examples.map((e) => `${e.cn} ${e.py} ${e.en}`).join(' ');
        const haystack = `${gp.title} ${gp.pattern} ${gp.explanation} ${exText}`.toLowerCase();
        if (haystack.includes(q)) {
          gMatches.push({ lessonId: lesson.id, volume: rawLesson.volume, point: gp });
        }
      }
    }

    return { vocabMatches: vMatches, grammarMatches: gMatches };
  }, [lessons, localizeLesson, query]);

  return (
    <div className="space-y-6">
      <section
        onPointerMove={handleInkCardPointerMove}
        className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 backdrop-blur-xs"
      >
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-crimson-600 dark:text-rose-300">
            {t.globalSearchTag} · {course === 'hsk4' ? t.courseHsk4Short : 'HSK 3'}
          </p>
          <h1 className="hanzi-serif text-2xl font-bold text-[#231A14] dark:text-slate-100">
            {t.searchResultsFor} “{query}”
          </h1>
          <p className="text-sm text-[#5E4E40] dark:text-slate-300 tabular-nums">
            {formatTemplate(t.searchSummary, {
              vocab: vocabMatches.length,
              grammar: grammarMatches.length,
              count: lessons.length,
            })}
          </p>
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={onClearSearch}
          className="self-start sm:self-auto px-4 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1E2532] hover:bg-[#F0E6D2] dark:hover:bg-[#273142] text-sm font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.backToLesson}</span>
        </motion.button>
      </section>

      {vocabMatches.length === 0 && grammarMatches.length === 0 ? (
        <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-10 text-center space-y-2.5 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-[#F4EDE0] dark:bg-[#1E2532] text-[#8E7D6A] dark:text-slate-400 flex items-center justify-center mx-auto">
            <Search className="w-6 h-6" />
          </div>
          <p className="text-sm text-[#7A6856] dark:text-slate-400 max-w-md mx-auto">
            {t.noSearchResults}
          </p>
        </div>
      ) : (
        <>
          {vocabMatches.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#6E5C4B] dark:text-slate-300 tabular-nums">
                {t.vocabMatches} ({vocabMatches.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4">
                {vocabMatches.slice(0, 36).map(({ lessonId, volume, item }, idx) => {
                  const key = `${lessonId}_${item.w}`;
                  const courseTag = course === 'hsk4' ? `HSK ${volume ?? '4'} · ` : '';
                  const badge =
                    locale === 'zh'
                      ? `${courseTag}${t.lessonBadgePrefix} ${lessonId} 课`
                      : `${courseTag}${t.lessonBadgePrefix} ${lessonId}`;

                  return (
                    <VocabCard
                      key={key}
                      lessonId={lessonId}
                      item={item}
                      cardIndex={idx}
                      isMastered={Boolean(masteredWords[key])}
                      isStarred={Boolean(starredWords[key])}
                      showPinyin={showPinyin}
                      showMeaning={showMeaning}
                      speakingKey={speakingKey}
                      loadingKey={loadingKey}
                      speechProgress={speechProgress}
                      onSpeak={onSpeak}
                      onToggleMastered={onToggleMastered}
                      onToggleStarred={onToggleStarred}
                      lessonBadge={badge}
                      onOpenLesson={(id) => onOpenLesson(id, 'vocab')}
                    />
                  );
                })}
              </div>
            </section>
          )}

          {grammarMatches.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#6E5C4B] dark:text-slate-300 tabular-nums">
                {t.grammarMatches} ({grammarMatches.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {grammarMatches.map(({ lessonId, volume, point }, idx) => (
                  <motion.article
                    whileHover={{ y: -2 }}
                    key={`gmatch_${lessonId}_${idx}`}
                    onPointerMove={handleInkCardPointerMove}
                    className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-3 backdrop-blur-xs"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-crimson-600 dark:text-rose-300 tabular-nums">
                          {course === 'hsk4' ? `HSK ${volume ?? '4'} · ` : ''}
                          {locale === 'zh'
                            ? `${t.lessonBadgePrefix} ${lessonId} 课`
                            : `${t.lessonBadgePrefix} ${lessonId}`}
                        </p>
                        <h3 className="hanzi text-base font-bold text-[#231A14] dark:text-slate-100 mt-0.5">
                          {point.title}
                        </h3>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={() => onOpenLesson(lessonId, 'grammar')}
                        className="text-xs font-semibold text-crimson-600 dark:text-rose-300 hover:text-crimson-700 dark:hover:text-rose-200 cursor-pointer shrink-0"
                      >
                        {t.openInLesson} →
                      </motion.button>
                    </div>

                    <p
                      className="font-mono text-xs text-crimson-700 dark:text-rose-300 bg-[#F4EDE0] dark:bg-[#1C2330] border border-[#E2D4BC] dark:border-[#2B3544] rounded-lg px-3 py-2"
                      dir="ltr"
                    >
                      {point.pattern}
                    </p>
                    <p
                      className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300 line-clamp-3"
                      dir={localeConfig.dir}
                    >
                      {point.explanation}
                    </p>
                  </motion.article>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};
