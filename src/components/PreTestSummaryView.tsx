import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ClipboardCheck,
  Eye,
  EyeOff,
  Layers,
  Loader2,
  Search,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import { PRETEST_UI_BY_LOCALE } from '../data/fastTrackContent';
import { useI18n } from '../hooks/useI18n';
import { getLessonLocalizedMeta } from '../i18n/locales';
import type { CourseId, Lesson, StudyTab } from '../types/hsk';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import {
  getVocabSortUi,
  sortAndGroupWords,
  type WordSortMode,
} from '../utils/pinyinSort';
import { HighlightedChineseText } from './HighlightedChineseText';

interface PreTestSummaryViewProps {
  course: CourseId;
  onChangeCourse: (course: CourseId) => void;
  lessons: Lesson[];
  masteredWords: Record<string, boolean>;
  starredWords: Record<string, boolean>;
  speakingKey: string | null;
  loadingKey: string | null;
  speechProgress: number;
  onSpeak: (text: string, key: string) => void;
  onToggleMastered: (lessonId: number, word: string) => void;
  onToggleStarred: (lessonId: number, word: string) => void;
  onOpenLesson: (lessonId: number, tab?: StudyTab) => void;
  onOpenMockTest: () => void;
  onOpenFastTrack: () => void;
  onBackToStudy: () => void;
}

type SummaryTab = 'vocab' | 'grammar' | 'lessons';
type VocabFilter = 'all' | 'unmastered' | 'starred';
type RangeFilter = 'all' | 'm1' | 'm2' | 'm3' | '4A' | '4B';

export const PreTestSummaryView: React.FC<PreTestSummaryViewProps> = ({
  course,
  onChangeCourse,
  lessons,
  masteredWords,
  starredWords,
  speakingKey,
  loadingKey,
  speechProgress,
  onSpeak,
  onToggleMastered,
  onToggleStarred,
  onOpenLesson,
  onOpenMockTest,
  onOpenFastTrack,
  onBackToStudy,
}) => {
  const { locale, localeConfig, localizeLesson, t } = useI18n();
  const ui = PRETEST_UI_BY_LOCALE[locale];
  const sortUi = getVocabSortUi(locale);

  const [activeTab, setActiveTab] = useState<SummaryTab>('vocab');
  const [vocabFilter, setVocabFilter] = useState<VocabFilter>('all');
  const [sortMode, setSortMode] = useState<WordSortMode>('lesson');
  const [activeInitialFilter, setActiveInitialFilter] = useState<string>('ALL');
  const [rangeFilter, setRangeFilter] = useState<RangeFilter>('all');
  const [query, setQuery] = useState<string>('');
  const [hideMeanings, setHideMeanings] = useState<boolean>(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});

  const localizedLessons = useMemo(
    () => lessons.map((raw) => localizeLesson(raw)),
    [lessons, localizeLesson]
  );

  const rangeFilteredLessons = useMemo(() => {
    if (rangeFilter === 'all') return localizedLessons;
    if (course === 'hsk4') {
      if (rangeFilter === '4A' || rangeFilter === '4B') {
        return localizedLessons.filter((l) => l.volume === rangeFilter);
      }
      return localizedLessons;
    }
    if (rangeFilter === 'm1') return localizedLessons.filter((l) => l.id >= 1 && l.id <= 6);
    if (rangeFilter === 'm2') return localizedLessons.filter((l) => l.id >= 7 && l.id <= 12);
    if (rangeFilter === 'm3') return localizedLessons.filter((l) => l.id >= 13 && l.id <= 18);
    return localizedLessons;
  }, [course, localizedLessons, rangeFilter]);

  const normalizedQuery = query.trim().toLowerCase();

  const summaryStats = useMemo(() => {
    let totalWords = 0;
    let totalMastered = 0;
    let totalGrammar = 0;
    for (const lesson of rangeFilteredLessons) {
      totalWords += lesson.vocab.length;
      totalGrammar += lesson.grammar.length;
      for (const item of lesson.vocab) {
        if (masteredWords[`${lesson.id}_${item.w}`]) {
          totalMastered += 1;
        }
      }
    }
    return {
      lessonsCount: rangeFilteredLessons.length,
      totalWords,
      totalMastered,
      totalGrammar,
    };
  }, [masteredWords, rangeFilteredLessons]);

  const filteredVocabRows = useMemo(() => {
    const rows: {
      lessonId: number;
      lessonTitleCn: string;
      volume?: '4A' | '4B';
      wordKey: string;
      w: string;
      py: string;
      pos: string;
      en: string;
      ex: string;
      exPy: string;
      exEn: string;
      isMastered: boolean;
      isStarred: boolean;
    }[] = [];

    for (const lesson of rangeFilteredLessons) {
      for (const item of lesson.vocab) {
        const wordKey = `${lesson.id}_${item.w}`;
        const isMastered = Boolean(masteredWords[wordKey]);
        const isStarred = Boolean(starredWords[wordKey]);

        if (vocabFilter === 'unmastered' && isMastered) continue;
        if (vocabFilter === 'starred' && !isStarred) continue;

        if (normalizedQuery) {
          const haystack = `${item.w} ${item.py} ${item.en} ${item.ex} ${item.exEn}`.toLowerCase();
          if (!haystack.includes(normalizedQuery)) continue;
        }

        rows.push({
          lessonId: lesson.id,
          lessonTitleCn: lesson.titleCn,
          volume: lesson.volume,
          wordKey,
          ...item,
          isMastered,
          isStarred,
        });
      }
    }
    return rows;
  }, [masteredWords, normalizedQuery, rangeFilteredLessons, starredWords, vocabFilter]);

  const sortedVocabData = useMemo(
    () => sortAndGroupWords(filteredVocabRows, sortMode),
    [filteredVocabRows, sortMode]
  );

  const visibleVocabGroups = useMemo(() => {
    if (sortMode === 'lesson') return [];
    if (activeInitialFilter === 'ALL') return sortedVocabData.groups;
    return sortedVocabData.groups.filter((g) => g.key === activeInitialFilter);
  }, [activeInitialFilter, sortMode, sortedVocabData.groups]);

  const filteredGrammarGroups = useMemo(() => {
    return rangeFilteredLessons
      .map((lesson) => {
        const points = lesson.grammar.filter((gp) => {
          if (!normalizedQuery) return true;
          const examplesText = gp.examples.map((e) => `${e.cn} ${e.py} ${e.en}`).join(' ');
          const haystack = `${gp.title} ${gp.pattern} ${gp.explanation} ${examplesText}`.toLowerCase();
          return haystack.includes(normalizedQuery);
        });
        return { lesson, points };
      })
      .filter((group) => group.points.length > 0);
  }, [normalizedQuery, rangeFilteredLessons]);

  const handleCourseSwitch = (nextCourse: CourseId) => {
    setRangeFilter('all');
    setActiveInitialFilter('ALL');
    setRevealedKeys({});
    onChangeCourse(nextCourse);
  };

  const toggleRevealCard = (wordKey: string) => {
    if (!hideMeanings) return;
    setRevealedKeys((prev) => ({ ...prev, [wordKey]: !prev[wordKey] }));
  };

  return (
    <div className="space-y-5">
      {/* Header Summary Card */}
      <section
        onPointerMove={handleInkCardPointerMove}
        className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs backdrop-blur-xs space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onBackToStudy}
            className="min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
            <span>{ui.backToStudyBtn}</span>
          </button>

          <button
            type="button"
            onClick={onOpenFastTrack}
            className="min-h-[38px] sm:min-h-0 sm:ms-auto px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0] dark:bg-[#1C2330] hover:bg-[#EAE0CE] dark:hover:bg-[#242D3D] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-bronze-600 dark:text-amber-300" />
            <span>{t.navFastTrack}</span>
          </button>

          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={onOpenMockTest}
            className="w-full sm:w-auto min-h-[42px] sm:min-h-0 px-4 py-2 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>{ui.goToMockBtn}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
          </motion.button>
        </div>

        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-semibold text-crimson-700 dark:text-rose-300 tracking-wide">
            {ui.badge}
          </p>
          <h1
            className="hanzi-serif text-2xl sm:text-3xl font-bold text-[#231A14] dark:text-slate-100 tracking-tight"
            dir={localeConfig.dir}
          >
            {ui.title}
          </h1>
          <p
            className="text-sm sm:text-base text-[#5E4E40] dark:text-slate-300 leading-relaxed"
            dir={localeConfig.dir}
          >
            {ui.subtitle}
          </p>
        </div>

        {/* Unboxed Tabular Summary Metrics */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300 pt-1">
          <span>
            <strong className="font-mono tabular-nums text-[#231A14] dark:text-slate-100">
              {summaryStats.lessonsCount}
            </strong>{' '}
            {ui.lessonsLabel}
          </span>
          <span aria-hidden="true" className="text-[#C7B69B] dark:text-slate-600">
            ·
          </span>
          <span>
            <strong className="font-mono tabular-nums text-[#231A14] dark:text-slate-100">
              {summaryStats.totalWords}
            </strong>{' '}
            {ui.wordsLabel}
          </span>
          <span aria-hidden="true" className="text-[#C7B69B] dark:text-slate-600">
            ·
          </span>
          <span>
            <strong className="font-mono tabular-nums text-[#231A14] dark:text-slate-100">
              {summaryStats.totalGrammar}
            </strong>{' '}
            {ui.grammarLabel}
          </span>
          <span aria-hidden="true" className="text-[#C7B69B] dark:text-slate-600">
            ·
          </span>
          <span>
            <strong className="font-mono tabular-nums text-jade-700 dark:text-emerald-300">
              {summaryStats.totalMastered} / {summaryStats.totalWords}
            </strong>{' '}
            {ui.masteredLabel}
          </span>
        </div>

        {/* Course Switcher + Range Filter + Primary View Tabs */}
        <div className="pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* HSK 3 / HSK 4 Switcher */}
            <div className="inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
              <button
                type="button"
                onClick={() => handleCourseSwitch('hsk3')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  course === 'hsk3'
                    ? 'bg-crimson-600 text-white shadow-xs'
                    : 'text-[#5E4E40] dark:text-slate-300 hover:text-[#231A14] dark:hover:text-slate-100'
                }`}
              >
                {t.courseHsk3Short}
              </button>
              <button
                type="button"
                onClick={() => handleCourseSwitch('hsk4')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  course === 'hsk4'
                    ? 'bg-jade-600 text-white shadow-xs'
                    : 'text-[#5E4E40] dark:text-slate-300 hover:text-[#231A14] dark:hover:text-slate-100'
                }`}
              >
                {t.courseHsk4Short}
              </button>
            </div>

            {/* Module / Volume Filter */}
            <div className="inline-flex flex-wrap max-w-full items-center gap-1 bg-[#F4EDE0] dark:bg-[#11161F] p-1 rounded-xl border border-[#E5D8C1] dark:border-[#2B3544]">
              {(course === 'hsk4'
                ? ([
                    { id: 'all', label: ui.moduleAll },
                    { id: '4A', label: t.vol4AButton },
                    { id: '4B', label: t.vol4BButton },
                  ] as const)
                : ([
                    { id: 'all', label: ui.moduleAll },
                    { id: 'm1', label: ui.module1 },
                    { id: 'm2', label: ui.module2 },
                    { id: 'm3', label: ui.module3 },
                  ] as const)
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRangeFilter(item.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    rangeFilter === item.id
                      ? 'bg-[#FFFDF9] dark:bg-[#273244] text-[#231A14] dark:text-slate-100 shadow-xs'
                      : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Summary Section Tabs */}
          <div className="inline-flex flex-wrap max-w-full items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
            {(
              [
                { id: 'vocab', label: ui.tabVocab },
                { id: 'grammar', label: ui.tabGrammar },
                { id: 'lessons', label: ui.tabLessons },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#2C2118] dark:bg-crimson-600 text-[#FFFDF9] dark:text-white shadow-xs'
                    : 'text-[#5E4E40] dark:text-slate-300 hover:text-[#231A14] dark:hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Self-Test Toolbar (for Vocab & Grammar tabs) */}
      {activeTab !== 'lessons' && (
        <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-4 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 min-w-[210px]">
              <Search className="w-4 h-4 text-[#867462] dark:text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full h-10 ps-9 pe-9 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] text-xs sm:text-sm text-[#231A14] dark:text-slate-100 placeholder:text-[#8E7D6A] dark:placeholder:text-slate-500 focus:border-crimson-500 dark:focus:border-rose-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute end-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-lg flex items-center justify-center text-[#867462] hover:text-[#231A14] dark:hover:text-slate-100 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {activeTab === 'vocab' && (
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex flex-wrap max-w-full items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
                  {(
                    [
                      { id: 'all', label: ui.filterAllWords },
                      { id: 'unmastered', label: ui.filterUnmastered },
                      { id: 'starred', label: ui.filterStarred },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setVocabFilter(item.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        vocabFilter === item.id
                          ? 'bg-[#FFFDF9] dark:bg-[#273244] text-[#231A14] dark:text-slate-100 shadow-xs'
                          : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setHideMeanings((prev) => !prev);
                    setRevealedKeys({});
                  }}
                  aria-pressed={hideMeanings}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                    hideMeanings
                      ? 'bg-crimson-600 border-crimson-600 text-white'
                      : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D]'
                  }`}
                >
                  {hideMeanings ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{hideMeanings ? ui.rapidRecallOn : ui.rapidRecallLabel}</span>
                </button>
              </div>
            )}
          </div>

          {/* Sort Mode (Lesson / Initials) & Single-Row Scrollable Initial Filter Bar */}
          {activeTab === 'vocab' && (
            <div className="pt-3 border-t border-[#E8DEC9] dark:border-[#252E3D] space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#6E5C4B] dark:text-slate-300">
                  {sortUi.sortLabel}:
                </span>

                <div
                  role="group"
                  aria-label={sortUi.sortLabel}
                  className="grid grid-cols-2 sm:inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544] w-full sm:w-auto"
                >
                  {(
                    [
                      { id: 'lesson' as WordSortMode, label: sortUi.lessonOrder, hint: undefined },
                      { id: 'bpmf' as WordSortMode, label: sortUi.bpmfOrder, hint: sortUi.bpmfHint },
                    ] as const
                  ).map((opt) => {
                    const active = sortMode === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        title={opt.hint}
                        onClick={() => {
                          setSortMode(opt.id);
                          setActiveInitialFilter('ALL');
                        }}
                        aria-pressed={active}
                        className={`min-h-[34px] sm:min-h-0 px-3 py-1 rounded-lg text-xs font-bold text-center transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-crimson-600 text-white shadow-xs'
                            : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {sortMode !== 'lesson' && sortedVocabData.groups.length > 1 && (
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  <button
                    type="button"
                    onClick={() => setActiveInitialFilter('ALL')}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      activeInitialFilter === 'ALL'
                        ? 'bg-[#2C2118] dark:bg-crimson-600 text-white'
                        : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EAE0CE] dark:hover:bg-[#242D3D]'
                    }`}
                  >
                    {sortUi.allFilter} ({sortedVocabData.items.length})
                  </button>

                  {sortedVocabData.groups.map((grp) => {
                    const active = activeInitialFilter === grp.key;
                    return (
                      <button
                        key={grp.key}
                        type="button"
                        onClick={() => setActiveInitialFilter(active ? 'ALL' : grp.key)}
                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-crimson-600 text-white shadow-xs'
                            : 'bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:border-crimson-400'
                        }`}
                      >
                        {grp.label}{' '}
                        <span className="opacity-65 text-[10px] tabular-nums">
                          {grp.items.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* TAB 1: ALL VOCABULARY SUMMARY */}
      {activeTab === 'vocab' && (
        <section className="space-y-4">
          {filteredVocabRows.length === 0 ? (
            <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-8 text-center text-sm text-[#7A6856] dark:text-slate-400">
              {ui.emptyVocab}
            </div>
          ) : sortMode === 'lesson' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredVocabRows.map((item) => {
                const audioKey = `summary_vocab_${course}_${item.wordKey}`;
                const isSpeaking = speakingKey === audioKey;
                const isLoading = loadingKey === audioKey;
                const isHidden = hideMeanings && !revealedKeys[item.wordKey];

                return (
                  <article
                    key={item.wordKey}
                    onClick={() => toggleRevealCard(item.wordKey)}
                    className={`bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border p-4 shadow-xs flex flex-col justify-between gap-3 transition-colors ${
                      hideMeanings ? 'cursor-pointer' : ''
                    } ${
                      item.isMastered
                        ? 'border-jade-500/45 dark:border-emerald-500/40'
                        : 'border-[#DFD2BC] dark:border-[#2B3544]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#7A6856] dark:text-slate-400">
                        <span className="font-mono tabular-nums font-semibold">
                          L{String(item.lessonId).padStart(2, '0')}
                          {item.volume ? ` · ${item.volume}` : ''} · {item.pos}
                        </span>

                        <div
                          className="flex items-center gap-1"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() => onSpeak(item.w, audioKey)}
                            aria-label={`${t.listen} ${item.w}`}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                              isSpeaking
                                ? 'bg-crimson-600 text-white'
                                : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EAE0CE] dark:hover:bg-[#242D3D]'
                            }`}
                          >
                            {isLoading ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleStarred(item.lessonId, item.w)}
                            aria-label={t.starWord}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                              item.isStarred
                                ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300'
                                : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-[#8E7D6A] dark:text-slate-400 hover:text-amber-600'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 ${item.isStarred ? 'fill-current' : ''}`} />
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleMastered(item.lessonId, item.w)}
                            aria-label={t.markMastered}
                            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                              item.isMastered
                                ? 'bg-jade-600 text-white'
                                : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-[#8E7D6A] dark:text-slate-400 hover:text-jade-600'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-baseline gap-2.5 flex-wrap">
                        <h2 className="hanzi text-2xl font-bold text-[#231A14] dark:text-slate-100">
                          <HighlightedChineseText
                            text={item.w}
                            active={isSpeaking}
                            progress={speechProgress}
                          />
                        </h2>
                        {!isHidden && (
                          <span className="text-sm font-semibold text-crimson-700 dark:text-rose-300">
                            {item.py}
                          </span>
                        )}
                      </div>

                      {isHidden ? (
                        <p className="text-xs italic text-[#8E7D6A] dark:text-slate-400 pt-1">
                          {ui.revealHint}
                        </p>
                      ) : (
                        <>
                          <p
                            className="text-sm text-[#3A2D22] dark:text-slate-200 font-medium"
                            dir={localeConfig.dir}
                          >
                            {item.en}
                          </p>
                          <p className="hanzi text-xs text-[#6E5C4B] dark:text-slate-400 pt-1 border-t border-[#ECE2CE] dark:border-[#242D3B]">
                            {item.ex}
                          </p>
                        </>
                      )}
                    </div>

                    <div
                      className="flex items-center justify-between gap-2 pt-1 text-[11px] text-[#7A6856] dark:text-slate-400"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="hanzi truncate">{item.lessonTitleCn}</span>
                      <button
                        type="button"
                        onClick={() => onOpenLesson(item.lessonId, 'vocab')}
                        className="font-semibold text-crimson-700 dark:text-rose-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {ui.openLessonBtn} →
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="space-y-5">
              {visibleVocabGroups.map((group) => (
                <div key={group.key} className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm sm:text-base font-bold text-crimson-700 dark:text-rose-300 bg-[#FCF8F0] dark:bg-[#161B24] border border-[#DFD2BC] dark:border-[#2B3544] px-3 py-1 rounded-xl shadow-2xs">
                      {group.label}
                    </span>
                    <div className="h-px flex-1 bg-[#E5D8C1] dark:bg-[#263040]" />
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#7A6856] dark:text-slate-400">
                      {group.items.length} {sortUi.wordsUnit}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {group.items.map((item) => {
                      const audioKey = `summary_vocab_${course}_${item.wordKey}`;
                      const isSpeaking = speakingKey === audioKey;
                      const isLoading = loadingKey === audioKey;
                      const isHidden = hideMeanings && !revealedKeys[item.wordKey];

                      return (
                        <article
                          key={item.wordKey}
                          onClick={() => toggleRevealCard(item.wordKey)}
                          className={`bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border p-4 shadow-xs flex flex-col justify-between gap-3 transition-colors ${
                            hideMeanings ? 'cursor-pointer' : ''
                          } ${
                            item.isMastered
                              ? 'border-jade-500/45 dark:border-emerald-500/40'
                              : 'border-[#DFD2BC] dark:border-[#2B3544]'
                          }`}
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2 text-xs text-[#7A6856] dark:text-slate-400">
                              <span className="font-mono tabular-nums font-semibold">
                                L{String(item.lessonId).padStart(2, '0')}
                                {item.volume ? ` · ${item.volume}` : ''} · {item.pos}
                              </span>

                              <div
                                className="flex items-center gap-1"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <button
                                  type="button"
                                  onClick={() => onSpeak(item.w, audioKey)}
                                  aria-label={`${t.listen} ${item.w}`}
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                                    isSpeaking
                                      ? 'bg-crimson-600 text-white'
                                      : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EAE0CE] dark:hover:bg-[#242D3D]'
                                  }`}
                                >
                                  {isLoading ? (
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  ) : (
                                    <Volume2 className="w-3.5 h-3.5" />
                                  )}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => onToggleStarred(item.lessonId, item.w)}
                                  aria-label={t.starWord}
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                                    item.isStarred
                                      ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-300'
                                      : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-[#8E7D6A] dark:text-slate-400 hover:text-amber-600'
                                  }`}
                                >
                                  <Star
                                    className={`w-3.5 h-3.5 ${item.isStarred ? 'fill-current' : ''}`}
                                  />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => onToggleMastered(item.lessonId, item.w)}
                                  aria-label={t.markMastered}
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                                    item.isMastered
                                      ? 'bg-jade-600 text-white'
                                      : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-[#8E7D6A] dark:text-slate-400 hover:text-jade-600'
                                  }`}
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>

                            <div className="flex items-baseline gap-2.5 flex-wrap">
                              <h2 className="hanzi text-2xl font-bold text-[#231A14] dark:text-slate-100">
                                <HighlightedChineseText
                                  text={item.w}
                                  active={isSpeaking}
                                  progress={speechProgress}
                                />
                              </h2>
                              {!isHidden && (
                                <span className="text-sm font-semibold text-crimson-700 dark:text-rose-300">
                                  {item.py}
                                </span>
                              )}
                            </div>

                            {isHidden ? (
                              <p className="text-xs italic text-[#8E7D6A] dark:text-slate-400 pt-1">
                                {ui.revealHint}
                              </p>
                            ) : (
                              <>
                                <p
                                  className="text-sm text-[#3A2D22] dark:text-slate-200 font-medium"
                                  dir={localeConfig.dir}
                                >
                                  {item.en}
                                </p>
                                <p className="hanzi text-xs text-[#6E5C4B] dark:text-slate-400 pt-1 border-t border-[#ECE2CE] dark:border-[#242D3B]">
                                  {item.ex}
                                </p>
                              </>
                            )}
                          </div>

                          <div
                            className="flex items-center justify-between gap-2 pt-1 text-[11px] text-[#7A6856] dark:text-slate-400"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="hanzi truncate">{item.lessonTitleCn}</span>
                            <button
                              type="button"
                              onClick={() => onOpenLesson(item.lessonId, 'vocab')}
                              className="font-semibold text-crimson-700 dark:text-rose-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                            >
                              {ui.openLessonBtn} →
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: ALL GRAMMAR SUMMARY */}
      {activeTab === 'grammar' && (
        <section className="space-y-4">
          {filteredGrammarGroups.length === 0 ? (
            <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-8 text-center text-sm text-[#7A6856] dark:text-slate-400">
              {ui.emptyGrammar}
            </div>
          ) : (
            filteredGrammarGroups.map(({ lesson, points }) => (
              <div
                key={`gram_group_${lesson.id}`}
                className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8DEC9] dark:border-[#252E3D]">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-crimson-600 dark:text-rose-300 tabular-nums shrink-0">
                      L{String(lesson.id).padStart(2, '0')}
                      {lesson.volume ? ` · ${lesson.volume}` : ''}
                    </span>
                    <h2 className="hanzi-serif text-lg font-bold text-[#231A14] dark:text-slate-100 truncate">
                      {lesson.titleCn}
                    </h2>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id, 'grammar')}
                    className="text-xs font-semibold text-crimson-700 dark:text-rose-300 hover:underline whitespace-nowrap cursor-pointer"
                  >
                    {ui.jumpGrammarBtn} →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {points.map((gp, gIdx) => {
                    const primaryEx = gp.examples[0];
                    const exAudioKey = `summary_gram_${lesson.id}_${gIdx}`;
                    const isSpeaking = speakingKey === exAudioKey;

                    return (
                      <div
                        key={`${lesson.id}_gp_${gIdx}`}
                        className="rounded-xl bg-[#F4EDE0]/75 dark:bg-[#1C2330] border border-[#E5D8C1] dark:border-[#2B3544] p-4 space-y-2.5"
                      >
                        <div className="space-y-1">
                          <h3 className="hanzi text-base font-bold text-[#231A14] dark:text-slate-100">
                            {gp.title}
                          </h3>
                          <p className="font-mono text-xs font-semibold text-crimson-700 dark:text-rose-300">
                            {gp.pattern}
                          </p>
                        </div>

                        <p
                          className="text-xs sm:text-sm text-[#4A3B2E] dark:text-slate-300 leading-relaxed"
                          dir={localeConfig.dir}
                        >
                          {gp.explanation}
                        </p>

                        {primaryEx && (
                          <div className="pt-2 border-t border-[#E2D5BE] dark:border-[#2B3544] flex items-start justify-between gap-2">
                            <div className="min-w-0 space-y-0.5">
                              <p className="hanzi text-sm font-semibold text-[#231A14] dark:text-slate-100">
                                <HighlightedChineseText
                                  text={primaryEx.cn}
                                  active={isSpeaking}
                                  progress={speechProgress}
                                />
                              </p>
                              <p className="text-xs text-[#7A6856] dark:text-slate-400" dir="ltr">
                                {primaryEx.py}
                              </p>
                              <p className="text-xs text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                                {primaryEx.en}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onSpeak(primaryEx.cn, exAudioKey)}
                              aria-label={t.listen}
                              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                                isSpeaking
                                  ? 'bg-crimson-600 text-white'
                                  : 'bg-[#FFFDF9] dark:bg-[#242D3D] border border-[#DFD2BC] dark:border-[#364357] text-[#5E4E40] dark:text-slate-200 hover:bg-[#EFE6D5]'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </section>
      )}

      {/* TAB 3: ALL LESSONS MAP */}
      {activeTab === 'lessons' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rangeFilteredLessons.map((lesson) => {
            const meta = getLessonLocalizedMeta(locale, lesson.id, course);
            const masteredCount = lesson.vocab.filter(
              (v) => masteredWords[`${lesson.id}_${v.w}`]
            ).length;
            const pct =
              lesson.vocab.length > 0
                ? Math.round((masteredCount / lesson.vocab.length) * 100)
                : 0;
            const titleAudioKey = `summary_lesson_${course}_${lesson.id}`;
            const isSpeaking = speakingKey === titleAudioKey;

            return (
              <article
                key={`lesson_map_${lesson.id}`}
                onPointerMove={handleInkCardPointerMove}
                className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#7A6856] dark:text-slate-400">
                    <span className="font-mono tabular-nums text-crimson-600 dark:text-rose-300 font-bold">
                      L{String(lesson.id).padStart(2, '0')}
                      {lesson.volume ? ` · ${lesson.volume}` : ''} · {meta.theme}
                    </span>
                    <span className="font-mono tabular-nums text-jade-700 dark:text-emerald-300 font-bold">
                      {masteredCount}/{lesson.vocab.length} ({pct}%)
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="hanzi-serif text-lg font-bold text-[#231A14] dark:text-slate-100">
                        <HighlightedChineseText
                          text={lesson.titleCn}
                          active={isSpeaking}
                          progress={speechProgress}
                        />
                      </h2>
                      <p className="text-xs text-[#7A6856] dark:text-slate-400 mt-0.5" dir="ltr">
                        {lesson.titlePy}
                      </p>
                      <p className="text-sm font-medium text-[#4A3B2E] dark:text-slate-300 mt-1" dir={localeConfig.dir}>
                        {locale === 'zh' ? lesson.titleEn : meta.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSpeak(lesson.titleCn, titleAudioKey)}
                      aria-label={t.listen}
                      className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        isSpeaking
                          ? 'bg-crimson-600 border-crimson-600 text-white'
                          : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#5E4E40] dark:text-slate-200 hover:bg-[#F0E6D2]'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-xs text-[#6E5C4B] dark:text-slate-400 flex flex-wrap gap-x-3 gap-y-1 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      {lesson.vocab.length} {ui.wordsLabel}
                    </span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5" />
                      {lesson.grammar.length} {ui.grammarLabel}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E8DEC9] dark:border-[#252E3D] flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id, 'vocab')}
                    className="px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 cursor-pointer"
                  >
                    {ui.openLessonBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(lesson.id, 'grammar')}
                    className="px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0] dark:bg-[#1C2330] hover:bg-[#EAE0CE] dark:hover:bg-[#232D3D] text-xs font-semibold text-crimson-700 dark:text-rose-300 cursor-pointer"
                  >
                    {ui.jumpGrammarBtn} →
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};
