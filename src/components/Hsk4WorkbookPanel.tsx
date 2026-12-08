import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  BookMarked,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Languages,
  Layers,
  Loader2,
  PenTool,
  RotateCcw,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react';
import {
  HSK30_TRANSLATION_DRILLS,
  HSK30_VOCAB_CARDS,
  HSK4_WORKBOOK_CURRICULUM,
  HSK4_WORKBOOK_DATA,
  getHsk4WorkbookUi,
} from '../data/hsk4Workbook';
import { useI18n } from '../hooks/useI18n';
import type { SpeechSequenceItem } from '../hooks/useSpeech';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import { HighlightedChineseText } from './HighlightedChineseText';

const STORAGE_KEY = 'hsk4_hub_state_v1';

type HubMode = 'workbook' | 'hsk3' | 'mistakes';
type BookFilter = 'all' | 'upper' | 'lower';
type WorkbookSectionFilter =
  | 'all'
  | 'listening'
  | 'reading1'
  | 'reading2'
  | 'reading3'
  | 'writing1'
  | 'writing2';
type Hsk30SubTab = 'flashcards' | 'translation' | 'guide';

interface MistakeEntry {
  id: string;
  lessonId: number;
  lessonTitle: string;
  section: string;
  qNum: number;
  prompt: string;
  userAns: string;
  correctAns: string;
  explanation: string;
}

interface StoredHubState {
  mode: HubMode;
  currentLessonId: number;
  bookFilter: BookFilter;
  showHints: boolean;
  stats: {
    attempted: number;
    correct: number;
    completedLessons: number[];
  };
  mistakes: MistakeEntry[];
}

const DEFAULT_STATE: StoredHubState = {
  mode: 'workbook',
  currentLessonId: 1,
  bookFilter: 'all',
  showHints: true,
  stats: {
    attempted: 0,
    correct: 0,
    completedLessons: [],
  },
  mistakes: [],
};

function loadHubState(): StoredHubState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredHubState>;
    return {
      mode:
        parsed.mode === 'hsk3' || parsed.mode === 'mistakes' ? parsed.mode : 'workbook',
      currentLessonId:
        typeof parsed.currentLessonId === 'number' &&
        parsed.currentLessonId >= 1 &&
        parsed.currentLessonId <= 21
          ? parsed.currentLessonId
          : 1,
      bookFilter:
        parsed.bookFilter === 'upper' || parsed.bookFilter === 'lower'
          ? parsed.bookFilter
          : 'all',
      showHints: typeof parsed.showHints === 'boolean' ? parsed.showHints : true,
      stats: {
        attempted: parsed.stats?.attempted ?? 0,
        correct: parsed.stats?.correct ?? 0,
        completedLessons: Array.isArray(parsed.stats?.completedLessons)
          ? parsed.stats.completedLessons
          : [],
      },
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveHubState(state: StoredHubState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

function buildListeningSequence(script: string, groupKey: string): SpeechSequenceItem[] {
  const cleaned = script.replace(/\s+/g, ' ').trim();
  const segments = cleaned
    .split(/(?=(?:男|女|甲|乙|问|A|B)\s*[：:])/g)
    .map((seg) => seg.replace(/^(?:男|女|甲|乙|A|B)\s*[：:]\s*/i, '').trim())
    .filter(Boolean);
  const turns = segments.length > 0 ? segments : [cleaned];
  return turns.map((text, idx) => ({
    text,
    key: `${groupKey}_turn_${idx}`,
  }));
}

interface Hsk4WorkbookPanelProps {
  speakingKey: string | null;
  speakingGroupKey: string | null;
  loadingKey: string | null;
  speechProgress: number;
  onSpeak: (text: string, key: string) => void;
  onSpeakSequence: (items: SpeechSequenceItem[], groupKey: string) => void;
  onOpenTextbookLesson: (lessonId: number) => void;
  onOpenMockTest: () => void;
}

export const Hsk4WorkbookPanel: React.FC<Hsk4WorkbookPanelProps> = ({
  speakingKey,
  speakingGroupKey,
  loadingKey,
  speechProgress,
  onSpeak,
  onSpeakSequence,
  onOpenTextbookLesson,
  onOpenMockTest,
}) => {
  const { locale, localeConfig } = useI18n();
  const ui = getHsk4WorkbookUi(locale);

  const [hubState, setHubState] = useState<StoredHubState>(() => loadHubState());
  const [activeSection, setActiveSection] = useState<WorkbookSectionFilter>('all');
  const [hsk3Tab, setHsk3Tab] = useState<Hsk30SubTab>('flashcards');
  const [flashcardIdx, setFlashcardIdx] = useState<number>(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState<boolean>(false);
  const [confirmClearMistakes, setConfirmClearMistakes] = useState<boolean>(false);

  // Ephemeral interactive answer states
  const [scoredKeys, setScoredKeys] = useState<Record<string, boolean>>({});
  const [listeningChoices, setListeningChoices] = useState<
    Record<string, boolean | number | undefined>
  >({});
  const [revealedScripts, setRevealedScripts] = useState<Record<string, boolean>>({});
  const [reading1Choices, setReading1Choices] = useState<Record<string, string>>({});
  const [reading2Orders, setReading2Orders] = useState<Record<string, ('A' | 'B' | 'C')[]>>({});
  const [reading3Choices, setReading3Choices] = useState<Record<string, number>>({});
  const [writing1Picked, setWriting1Picked] = useState<Record<string, number[]>>({});
  const [writing2Inputs, setWriting2Inputs] = useState<Record<string, string>>({});
  const [writing2Revealed, setWriting2Revealed] = useState<Record<string, boolean>>({});
  const [translationInputs, setTranslationInputs] = useState<Record<string, string>>({});
  const [translationChecked, setTranslationChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    saveHubState(hubState);
  }, [hubState]);

  const currentLesson = useMemo(
    () =>
      HSK4_WORKBOOK_CURRICULUM.find((l) => l.id === hubState.currentLessonId) ??
      HSK4_WORKBOOK_CURRICULUM[0],
    [hubState.currentLessonId]
  );

  const lessonData = HSK4_WORKBOOK_DATA[currentLesson.id];

  const filteredCurriculum = useMemo(() => {
    if (hubState.bookFilter === 'all') return HSK4_WORKBOOK_CURRICULUM;
    return HSK4_WORKBOOK_CURRICULUM.filter((l) => l.book === hubState.bookFilter);
  }, [hubState.bookFilter]);

  const accuracyPct =
    hubState.stats.attempted > 0
      ? Math.round((hubState.stats.correct / hubState.stats.attempted) * 100)
      : 0;

  const recordResult = useCallback(
    (qKey: string, isCorrect: boolean, meta: Omit<MistakeEntry, 'id'>) => {
      const alreadyScored = qKey in scoredKeys;
      setScoredKeys((prev) => ({ ...prev, [qKey]: isCorrect }));

      setHubState((prev) => {
        const nextAttempted = alreadyScored ? prev.stats.attempted : prev.stats.attempted + 1;
        const nextCorrect = alreadyScored
          ? prev.stats.correct + (isCorrect && !scoredKeys[qKey] ? 1 : 0)
          : prev.stats.correct + (isCorrect ? 1 : 0);

        let nextMistakes = prev.mistakes;
        if (!isCorrect) {
          const entry: MistakeEntry = { id: qKey, ...meta };
          const idx = prev.mistakes.findIndex((m) => m.id === qKey);
          nextMistakes =
            idx >= 0
              ? prev.mistakes.map((m, i) => (i === idx ? entry : m))
              : [entry, ...prev.mistakes];
        } else {
          nextMistakes = prev.mistakes.filter((m) => m.id !== qKey);
        }

        return {
          ...prev,
          stats: {
            ...prev.stats,
            attempted: nextAttempted,
            correct: nextCorrect,
          },
          mistakes: nextMistakes,
        };
      });
    },
    [scoredKeys]
  );

  const toggleLessonComplete = useCallback((lessonId: number) => {
    setHubState((prev) => {
      const exists = prev.stats.completedLessons.includes(lessonId);
      const completedLessons = exists
        ? prev.stats.completedLessons.filter((id) => id !== lessonId)
        : [...prev.stats.completedLessons, lessonId];
      return {
        ...prev,
        stats: {
          ...prev.stats,
          completedLessons,
        },
      };
    });
  }, []);

  const selectLesson = useCallback((lessonId: number) => {
    setHubState((prev) => ({
      ...prev,
      mode: 'workbook',
      currentLessonId: lessonId,
    }));
    setActiveSection('all');
  }, []);

  const sectionTabs: { id: WorkbookSectionFilter; label: string }[] = [
    { id: 'all', label: ui.allSectionsTab },
    { id: 'listening', label: ui.secListening },
    { id: 'reading1', label: ui.secReading1 },
    { id: 'reading2', label: ui.secReading2 },
    { id: 'reading3', label: ui.secReading3 },
    { id: 'writing1', label: ui.secWriting1 },
    { id: 'writing2', label: ui.secWriting2 },
  ];

  const isLessonCompleted = hubState.stats.completedLessons.includes(currentLesson.id);

  return (
    <div className="space-y-5">
      {/* Top HSK 4 & 3.0 Hub Header */}
      <section
        onPointerMove={handleInkCardPointerMove}
        className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs backdrop-blur-xs space-y-4"
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1.5 max-w-3xl">
            <p className="text-xs font-semibold text-jade-700 dark:text-emerald-300 tracking-wide">
              {ui.badge}
            </p>
            <h1
              className="hanzi-serif text-xl sm:text-2xl lg:text-3xl font-bold text-[#231A14] dark:text-slate-100 tracking-tight"
              dir={localeConfig.dir}
            >
              {ui.title}
            </h1>
            <p
              className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300 leading-relaxed"
              dir={localeConfig.dir}
            >
              {ui.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setHubState((prev) => ({ ...prev, showHints: !prev.showHints }))}
            className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            {hubState.showHints ? (
              <Eye className="w-3.5 h-3.5 text-jade-600 dark:text-emerald-300" />
            ) : (
              <EyeOff className="w-3.5 h-3.5 text-[#8E7D6A] dark:text-slate-400" />
            )}
            <span>{ui.hintsLabel}</span>
          </button>
        </div>

        {/* Summary Metrics & Primary Mode Switcher */}
        <div className="pt-3 border-t border-[#E8DEC9] dark:border-[#252E3D] flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300">
            <span>
              <strong className="font-mono tabular-nums text-[#231A14] dark:text-slate-100">
                {hubState.stats.completedLessons.length}/21
              </strong>{' '}
              {ui.lessonsDoneLabel}
            </span>
            <span aria-hidden="true" className="text-[#C7B69B] dark:text-slate-600">
              ·
            </span>
            <span>
              <strong className="font-mono tabular-nums text-jade-700 dark:text-emerald-300">
                {accuracyPct}%
              </strong>{' '}
              ({hubState.stats.correct}/{hubState.stats.attempted}) {ui.accuracyLabel}
            </span>
            <span aria-hidden="true" className="text-[#C7B69B] dark:text-slate-600">
              ·
            </span>
            <span>
              <strong className="font-mono tabular-nums text-crimson-700 dark:text-rose-300">
                {hubState.mistakes.length}
              </strong>{' '}
              {ui.mistakesLabel}
            </span>
          </div>

          <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
            <button
              type="button"
              onClick={() => setHubState((prev) => ({ ...prev, mode: 'workbook' }))}
              className={`min-h-[36px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                hubState.mode === 'workbook'
                  ? 'bg-crimson-600 text-white shadow-xs'
                  : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
              }`}
            >
              <BookMarked className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{ui.modeWorkbook}</span>
            </button>

            <button
              type="button"
              onClick={() => setHubState((prev) => ({ ...prev, mode: 'hsk3' }))}
              className={`min-h-[36px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                hubState.mode === 'hsk3'
                  ? 'bg-jade-600 text-white shadow-xs'
                  : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{ui.modeHsk30}</span>
            </button>

            <button
              type="button"
              onClick={() => setHubState((prev) => ({ ...prev, mode: 'mistakes' }))}
              className={`min-h-[36px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                hubState.mode === 'mistakes'
                  ? 'bg-[#2C2118] dark:bg-[#273244] text-white shadow-xs'
                  : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{ui.modeMistakes}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-crimson-600/15 text-crimson-700 dark:text-rose-300 font-mono text-[10px] tabular-nums">
                {hubState.mistakes.length}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* MODE 1: HSK 4 WORKBOOK (上 & 下 + MOCK EXAM)                        */}
      {/* =================================================================== */}
      {hubState.mode === 'workbook' && (
        <div className="space-y-5">
          {/* Book Filter & Horizontal Lesson Picker Strip */}
          <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-3.5 sm:p-4 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544] overflow-x-auto no-scrollbar max-w-full">
                {(
                  [
                    { id: 'all' as BookFilter, label: ui.filterAll },
                    { id: 'upper' as BookFilter, label: ui.filterUpper },
                    { id: 'lower' as BookFilter, label: ui.filterLower },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setHubState((prev) => ({ ...prev, bookFilter: tab.id }))}
                    className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      hubState.bookFilter === tab.id
                        ? 'bg-crimson-600 text-white shadow-xs'
                        : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <span className="font-mono text-xs font-semibold tabular-nums text-[#7A6856] dark:text-slate-400">
                {currentLesson.num} · {currentLesson.id}/21
              </span>
            </div>

            <div className="flex items-stretch gap-2 overflow-x-auto no-scrollbar pb-0.5 snap-x">
              {filteredCurriculum.map((item) => {
                const isSelected = item.id === currentLesson.id;
                const isDone = hubState.stats.completedLessons.includes(item.id);
                const isMock = item.id === 21;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectLesson(item.id)}
                    className={`snap-start min-w-[152px] sm:min-w-[172px] max-w-[200px] px-3 py-2 rounded-xl border text-start flex flex-col justify-between gap-1 shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? isMock
                          ? 'bg-amber-600 dark:bg-amber-700 border-amber-600 text-white shadow-xs'
                          : 'bg-crimson-600 border-crimson-600 text-white shadow-xs'
                        : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#E2D5BE] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100 hover:border-crimson-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 w-full">
                      <span
                        className={`font-mono text-[11px] font-bold ${
                          isSelected
                            ? 'text-white/95'
                            : isMock
                            ? 'text-amber-700 dark:text-amber-300'
                            : 'text-crimson-700 dark:text-rose-300'
                        }`}
                      >
                        {item.num}
                      </span>
                      {isDone && (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isSelected ? 'text-emerald-200' : 'text-jade-600 dark:text-emerald-400'
                          }`}
                        />
                      )}
                    </div>
                    <p className="hanzi text-xs sm:text-sm font-bold truncate">{item.title}</p>
                    {hubState.showHints && (
                      <p
                        className={`text-[10px] truncate ${
                          isSelected ? 'text-white/80' : 'text-[#7A6856] dark:text-slate-400'
                        }`}
                      >
                        {item.en}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Lesson Banner & Sub-Section Tabs */}
          <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-crimson-600 text-white">
                    {currentLesson.num}
                  </span>
                  <span className="text-xs font-semibold text-[#7A6856] dark:text-slate-400">
                    {currentLesson.book === 'upper' ? 'HSK 4上 Workbook' : 'HSK 4下 Workbook'}
                  </span>
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="hanzi-serif text-2xl sm:text-3xl font-bold text-[#231A14] dark:text-slate-100">
                    <HighlightedChineseText
                      text={currentLesson.title}
                      active={speakingKey === `hsk4wb_title_${currentLesson.id}`}
                      progress={speechProgress}
                    />
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      onSpeak(currentLesson.title, `hsk4wb_title_${currentLesson.id}`)
                    }
                    aria-label={currentLesson.title}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                      speakingKey === `hsk4wb_title_${currentLesson.id}`
                        ? 'bg-crimson-600 text-white'
                        : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-crimson-700 dark:text-rose-300 hover:bg-[#EAE0CE]'
                    }`}
                  >
                    {loadingKey === `hsk4wb_title_${currentLesson.id}` ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {hubState.showHints && (
                  <p className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300">
                    <span className="font-semibold text-crimson-700 dark:text-rose-300">
                      {currentLesson.pinyin}
                    </span>{' '}
                    · {currentLesson.en}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {currentLesson.id <= 20 ? (
                  <button
                    type="button"
                    onClick={() => onOpenTextbookLesson(currentLesson.id)}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#242D3D] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-crimson-600 dark:text-rose-300" />
                    <span>{ui.studyTextbookBtn}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenMockTest}
                    className="min-h-[36px] px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    <span>{ui.openMockExamBtn}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => toggleLessonComplete(currentLesson.id)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isLessonCompleted
                      ? 'bg-jade-600 text-white'
                      : 'border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0] dark:bg-[#1C2330] text-[#3A2D22] dark:text-slate-200 hover:bg-jade-600 hover:text-white'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>{isLessonCompleted ? ui.doneBadge : ui.markDoneBtn}</span>
                </button>

                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    disabled={currentLesson.id <= 1}
                    onClick={() => selectLesson(currentLesson.id - 1)}
                    aria-label={ui.prevBtn}
                    className="w-9 h-9 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] disabled:opacity-40 flex items-center justify-center text-[#3A2D22] dark:text-slate-200 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    disabled={currentLesson.id >= 21}
                    onClick={() => selectLesson(currentLesson.id + 1)}
                    aria-label={ui.nextBtn}
                    className="w-9 h-9 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] disabled:opacity-40 flex items-center justify-center text-[#3A2D22] dark:text-slate-200 cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </div>

            {/* Section Sub-Tabs */}
            <div className="pt-3 border-t border-[#E8DEC9] dark:border-[#252E3D] flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {sectionTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSection(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeSection === tab.id
                      ? 'bg-[#2C2118] dark:bg-crimson-600 text-white shadow-xs'
                      : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EAE0CE] dark:hover:bg-[#242D3D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </section>

          {/* 1. LISTENING COMPREHENSION */}
          {(activeSection === 'all' || activeSection === 'listening') && (
            <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8DEC9] dark:border-[#252E3D]">
                <div className="flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-crimson-600 dark:text-rose-300" />
                  <h3 className="text-sm sm:text-base font-bold text-[#231A14] dark:text-slate-100">
                    一、听力 · {ui.secListening}
                  </h3>
                </div>
              </div>

              <div className="space-y-4">
                {lessonData.listening.map((item) => {
                  const qKey = `L${currentLesson.id}_listen_${item.qNum}`;
                  const seqGroupKey = `${qKey}_seq`;
                  const isPlaying = speakingGroupKey === seqGroupKey || speakingKey === qKey;
                  const isScored = qKey in scoredKeys;
                  const isCorrect = scoredKeys[qKey];
                  const userChoice = listeningChoices[qKey];
                  const showScript = Boolean(revealedScripts[qKey]);

                  return (
                    <div
                      key={qKey}
                      className="p-4 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-crimson-50 dark:bg-rose-950/50 text-crimson-700 dark:text-rose-300 font-mono font-bold text-xs flex items-center justify-center">
                            {item.qNum}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              onSpeakSequence(
                                buildListeningSequence(item.script, seqGroupKey),
                                seqGroupKey
                              )
                            }
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                              isPlaying
                                ? 'bg-crimson-700 text-white'
                                : 'bg-crimson-600 hover:bg-crimson-700 text-white shadow-xs'
                            }`}
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{ui.playAudioBtn}</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setRevealedScripts((prev) => ({
                              ...prev,
                              [qKey]: !prev[qKey],
                            }))
                          }
                          className="text-xs font-semibold text-[#6E5C4B] dark:text-slate-300 hover:text-crimson-600 underline cursor-pointer"
                        >
                          {showScript ? ui.hideScriptBtn : ui.showScriptBtn}
                        </button>
                      </div>

                      {showScript && (
                        <div className="p-3 rounded-xl bg-[#F4EDE0]/70 dark:bg-[#131822] border border-[#E5D8C1] dark:border-[#252E3D] text-sm hanzi text-[#231A14] dark:text-slate-100 leading-relaxed">
                          <span className="text-xs font-bold text-crimson-700 dark:text-rose-300 me-1.5">
                            [听力原文]
                          </span>
                          {item.script}
                        </div>
                      )}

                      {item.type === 'tf' ? (
                        <div className="space-y-2.5">
                          <p className="hanzi font-semibold text-base text-[#231A14] dark:text-slate-100">
                            ★ {item.statement}
                          </p>
                          <div className="flex flex-wrap gap-2.5">
                            {[
                              { val: true, label: ui.trueBtn },
                              { val: false, label: ui.falseBtn },
                            ].map((btn) => {
                              const picked = userChoice === btn.val;
                              let cls =
                                'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100 hover:border-crimson-400';
                              if (isScored) {
                                if (btn.val === item.answer) {
                                  cls = 'bg-jade-600 border-jade-600 text-white';
                                } else if (picked) {
                                  cls = 'bg-crimson-600 border-crimson-600 text-white';
                                }
                              }
                              return (
                                <button
                                  key={String(btn.val)}
                                  type="button"
                                  onClick={() => {
                                    setListeningChoices((prev) => ({
                                      ...prev,
                                      [qKey]: btn.val,
                                    }));
                                    setRevealedScripts((prev) => ({ ...prev, [qKey]: true }));
                                    recordResult(qKey, btn.val === item.answer, {
                                      lessonId: currentLesson.id,
                                      lessonTitle: currentLesson.title,
                                      section: '听力判断',
                                      qNum: item.qNum,
                                      prompt: item.statement ?? item.script,
                                      userAns: btn.label,
                                      correctAns: item.answer ? ui.trueBtn : ui.falseBtn,
                                      explanation: item.explanation,
                                    });
                                  }}
                                  className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors cursor-pointer ${cls}`}
                                >
                                  {btn.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {(item.options ?? []).map((opt, oIdx) => {
                            let cls =
                              'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100 hover:border-crimson-400';
                            if (isScored) {
                              if (oIdx === item.answer) {
                                cls =
                                  'bg-jade-50 dark:bg-emerald-950/60 border-jade-600 text-jade-800 dark:text-emerald-200 font-bold';
                              } else if (userChoice === oIdx) {
                                cls =
                                  'bg-crimson-50 dark:bg-rose-950/60 border-crimson-600 text-crimson-700 dark:text-rose-200 font-bold';
                              }
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => {
                                  setListeningChoices((prev) => ({ ...prev, [qKey]: oIdx }));
                                  setRevealedScripts((prev) => ({ ...prev, [qKey]: true }));
                                  recordResult(qKey, oIdx === item.answer, {
                                    lessonId: currentLesson.id,
                                    lessonTitle: currentLesson.title,
                                    section: '听力选择',
                                    qNum: item.qNum,
                                    prompt: item.script,
                                    userAns: opt,
                                    correctAns: (item.options ?? [])[item.answer as number] ?? '',
                                    explanation: item.explanation,
                                  });
                                }}
                                className={`text-start px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm hanzi transition-colors cursor-pointer ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {isScored && (
                        <div className="pt-2.5 border-t border-[#E8DEC9] dark:border-[#252E3D] text-xs flex items-start gap-2">
                          <span
                            className={`font-bold shrink-0 ${
                              isCorrect
                                ? 'text-jade-700 dark:text-emerald-300'
                                : 'text-crimson-700 dark:text-rose-300'
                            }`}
                          >
                            {isCorrect ? '✓ 正确' : '✕ 解析'}
                          </span>
                          <span className="text-[#5E4E40] dark:text-slate-300">
                            {item.explanation}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 2. READING PART 1 (WORD BANK CLOZE) */}
          {(activeSection === 'all' || activeSection === 'reading1') && (
            <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E8DEC9] dark:border-[#252E3D]">
                <FileText className="w-4 h-4 text-crimson-600 dark:text-rose-300" />
                <h3 className="text-sm sm:text-base font-bold text-[#231A14] dark:text-slate-100">
                  二、{ui.secReading1}
                </h3>
              </div>

              {/* Word Bank */}
              <div className="p-3.5 rounded-xl bg-[#F4EDE0]/80 dark:bg-[#11161F] border border-[#E2D5BE] dark:border-[#2B3544] flex flex-wrap gap-2">
                {lessonData.reading1.bank.map((b) => (
                  <div
                    key={b.key}
                    className="px-3 py-1.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#DFD2BC] dark:border-[#2B3544] inline-flex items-center gap-2"
                  >
                    <span className="font-mono font-bold text-xs text-crimson-700 dark:text-rose-300">
                      {b.key}.
                    </span>
                    <span className="hanzi font-bold text-base text-[#231A14] dark:text-slate-100">
                      {b.word}
                    </span>
                    {hubState.showHints && (
                      <span className="text-[11px] text-[#6E5C4B] dark:text-slate-400">
                        {b.pinyin} ({b.en})
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() =>
                        onSpeak(b.word, `hsk4wb_r1_bank_${currentLesson.id}_${b.key}`)
                      }
                      aria-label={b.word}
                      className="text-[#8E7D6A] hover:text-crimson-600 dark:text-slate-400 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                {lessonData.reading1.questions.map((q) => {
                  const qKey = `L${currentLesson.id}_r1_${q.qNum}`;
                  const selectedKey = reading1Choices[qKey];
                  const isScored = qKey in scoredKeys;
                  const isCorrect = scoredKeys[qKey];
                  const selectedWord = lessonData.reading1.bank.find(
                    (b) => b.key === selectedKey
                  );
                  const correctWord = lessonData.reading1.bank.find((b) => b.key === q.answer);

                  const [beforeBlank, afterBlank] = q.sentence.split('（  ）');
                  const fullSentence = q.sentence.replace('（  ）', correctWord?.word ?? '');

                  return (
                    <div
                      key={qKey}
                      className="p-4 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] space-y-2.5"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="w-7 h-7 rounded-lg bg-crimson-50 dark:bg-rose-950/50 text-crimson-700 dark:text-rose-300 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                            {q.qNum}
                          </span>
                          <p className="hanzi text-base text-[#231A14] dark:text-slate-100 leading-relaxed">
                            {beforeBlank}
                            {selectedWord ? (
                              <span
                                className={`px-2 py-0.5 mx-1 rounded font-bold underline ${
                                  isCorrect
                                    ? 'bg-jade-50 dark:bg-emerald-950/60 text-jade-700 dark:text-emerald-300'
                                    : 'bg-crimson-50 dark:bg-rose-950/60 text-crimson-700 dark:text-rose-300'
                                }`}
                              >
                                {selectedWord.word}
                              </span>
                            ) : (
                              '（  ）'
                            )}
                            {afterBlank ?? ''}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                          {lessonData.reading1.bank.map((b) => {
                            let cls =
                              'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100 hover:border-crimson-400';
                            if (isScored) {
                              if (b.key === q.answer) {
                                cls = 'bg-jade-600 border-jade-600 text-white';
                              } else if (b.key === selectedKey) {
                                cls = 'bg-crimson-600 border-crimson-600 text-white';
                              }
                            }
                            return (
                              <button
                                key={b.key}
                                type="button"
                                onClick={() => {
                                  setReading1Choices((prev) => ({ ...prev, [qKey]: b.key }));
                                  recordResult(qKey, b.key === q.answer, {
                                    lessonId: currentLesson.id,
                                    lessonTitle: currentLesson.title,
                                    section: '阅读一·选词填空',
                                    qNum: q.qNum,
                                    prompt: q.sentence,
                                    userAns: `${b.key}. ${b.word}`,
                                    correctAns: `${q.answer}. ${correctWord?.word ?? ''}`,
                                    explanation: q.explanation,
                                  });
                                }}
                                className={`w-9 h-9 rounded-lg border font-mono font-bold text-xs transition-colors cursor-pointer ${cls}`}
                              >
                                {b.key}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {isScored && (
                        <div className="pt-2 border-t border-[#E8DEC9] dark:border-[#252E3D] text-xs flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span
                              className={`font-bold ${
                                isCorrect
                                  ? 'text-jade-700 dark:text-emerald-300'
                                  : 'text-crimson-700 dark:text-rose-300'
                              }`}
                            >
                              {isCorrect ? '✓ 正确' : `✕ 正确答案：${q.answer}`}
                            </span>
                            <span className="text-[#5E4E40] dark:text-slate-300 ms-2">
                              {q.explanation}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => onSpeak(fullSentence, `${qKey}_read`)}
                            className="inline-flex items-center gap-1 font-semibold text-crimson-700 dark:text-rose-300 hover:underline cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>朗读完整句子</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. READING PART 2 (SENTENCE ORDERING) */}
          {(activeSection === 'all' || activeSection === 'reading2') && (
            <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E8DEC9] dark:border-[#252E3D]">
                <Layers className="w-4 h-4 text-crimson-600 dark:text-rose-300" />
                <h3 className="text-sm sm:text-base font-bold text-[#231A14] dark:text-slate-100">
                  三、{ui.secReading2}
                </h3>
              </div>

              <div className="space-y-4">
                {lessonData.reading2.map((q) => {
                  const qKey = `L${currentLesson.id}_r2_${q.qNum}`;
                  const order = reading2Orders[qKey] ?? [];
                  const isScored = qKey in scoredKeys && order.length === 3;
                  const isCorrect = scoredKeys[qKey];

                  return (
                    <div
                      key={qKey}
                      className="p-4 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-crimson-50 dark:bg-rose-950/50 text-crimson-700 dark:text-rose-300 font-mono font-bold text-xs flex items-center justify-center">
                            {q.qNum}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {[0, 1, 2].map((slot) => (
                              <span
                                key={slot}
                                className={`w-8 h-7 rounded-lg border font-mono font-bold text-xs flex items-center justify-center ${
                                  order[slot]
                                    ? 'bg-crimson-600 text-white border-crimson-600'
                                    : 'bg-[#FCF8F0] dark:bg-[#161B24] border-dashed border-[#CBBBA0] dark:border-[#344055] text-[#8E7D6A]'
                                }`}
                              >
                                {order[slot] ?? slot + 1}
                              </span>
                            ))}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setReading2Orders((prev) => ({ ...prev, [qKey]: [] }));
                            setScoredKeys((prev) => {
                              const next = { ...prev };
                              delete next[qKey];
                              return next;
                            });
                          }}
                          className="text-xs font-semibold text-[#6E5C4B] dark:text-slate-300 hover:text-crimson-600 inline-flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>{ui.resetBtn}</span>
                        </button>
                      </div>

                      <div className="space-y-2">
                        {(['A', 'B', 'C'] as const).map((letter) => {
                          const posIdx = order.indexOf(letter);
                          const isPicked = posIdx !== -1;
                          return (
                            <button
                              key={letter}
                              type="button"
                              onClick={() => {
                                const nextOrder = isPicked
                                  ? order.filter((l) => l !== letter)
                                  : [...order, letter];
                                setReading2Orders((prev) => ({ ...prev, [qKey]: nextOrder }));

                                if (nextOrder.length === 3) {
                                  const ok = nextOrder.join('') === q.answer.join('');
                                  recordResult(qKey, ok, {
                                    lessonId: currentLesson.id,
                                    lessonTitle: currentLesson.title,
                                    section: '阅读二·排列顺序',
                                    qNum: q.qNum,
                                    prompt: `A: ${q.items.A} / B: ${q.items.B} / C: ${q.items.C}`,
                                    userAns: nextOrder.join(' → '),
                                    correctAns: q.answer.join(' → '),
                                    explanation: q.explanation,
                                  });
                                } else {
                                  setScoredKeys((prev) => {
                                    const next = { ...prev };
                                    delete next[qKey];
                                    return next;
                                  });
                                }
                              }}
                              className={`w-full text-start p-3 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                                isPicked
                                  ? 'bg-crimson-50/80 dark:bg-rose-950/40 border-crimson-300 dark:border-rose-500/50'
                                  : 'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] hover:border-crimson-400'
                              }`}
                            >
                              <span
                                className={`px-2 py-0.5 rounded-md font-mono font-bold text-xs shrink-0 mt-0.5 ${
                                  isPicked
                                    ? 'bg-crimson-600 text-white'
                                    : 'bg-[#EFE6D5] dark:bg-[#232D3D] text-[#3A2D22] dark:text-slate-200'
                                }`}
                              >
                                {isPicked ? `${posIdx + 1}·${letter}` : letter}
                              </span>
                              <span className="hanzi text-sm sm:text-base text-[#231A14] dark:text-slate-100 leading-relaxed">
                                {q.items[letter]}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {isScored && (
                        <div className="pt-2.5 border-t border-[#E8DEC9] dark:border-[#252E3D] text-xs flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span
                              className={`font-bold ${
                                isCorrect
                                  ? 'text-jade-700 dark:text-emerald-300'
                                  : 'text-crimson-700 dark:text-rose-300'
                              }`}
                            >
                              {isCorrect
                                ? '✓ 排序完全正确！'
                                : `✕ 正确顺序：${q.answer.join(' → ')}`}
                            </span>
                            <span className="text-[#5E4E40] dark:text-slate-300 ms-2">
                              {q.explanation}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onSpeak(q.answer.map((k) => q.items[k]).join('。'), `${qKey}_read`)
                            }
                            className="inline-flex items-center gap-1 font-semibold text-crimson-700 dark:text-rose-300 hover:underline cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>朗读全段</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. READING PART 3 (COMPREHENSION PASSAGES) */}
          {(activeSection === 'all' || activeSection === 'reading3') && (
            <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E8DEC9] dark:border-[#252E3D]">
                <BookOpen className="w-4 h-4 text-crimson-600 dark:text-rose-300" />
                <h3 className="text-sm sm:text-base font-bold text-[#231A14] dark:text-slate-100">
                  四、{ui.secReading3}
                </h3>
              </div>

              <div className="space-y-4">
                {lessonData.reading3.map((q) => {
                  const qKey = `L${currentLesson.id}_r3_${q.qNum}`;
                  const isScored = qKey in scoredKeys;
                  const isCorrect = scoredKeys[qKey];
                  const userChoice = reading3Choices[qKey];

                  return (
                    <div
                      key={qKey}
                      className="p-4 sm:p-5 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] space-y-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg bg-crimson-50 dark:bg-rose-950/50 text-crimson-700 dark:text-rose-300 font-mono font-bold text-xs">
                          Q{q.qNum}
                        </span>
                        <button
                          type="button"
                          onClick={() => onSpeak(q.passage, `${qKey}_passage`)}
                          className="px-3 py-1 rounded-lg bg-[#FCF8F0] dark:bg-[#161B24] border border-[#DFD2BC] dark:border-[#2B3544] hover:border-crimson-400 text-xs font-semibold text-crimson-700 dark:text-rose-300 inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>朗读短文</span>
                        </button>
                      </div>

                      <p className="hanzi text-base text-[#231A14] dark:text-slate-100 leading-loose bg-[#FCF8F0] dark:bg-[#141923] p-4 rounded-xl border border-[#E8DEC9] dark:border-[#252E3D]">
                        <HighlightedChineseText
                          text={q.passage}
                          active={speakingKey === `${qKey}_passage`}
                          progress={speechProgress}
                        />
                      </p>

                      <p className="hanzi font-bold text-sm sm:text-base text-[#231A14] dark:text-slate-100">
                        问题：{q.question}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options.map((opt, idx) => {
                          let cls =
                            'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100 hover:border-crimson-400';
                          if (isScored) {
                            if (idx === q.answer) {
                              cls =
                                'bg-jade-50 dark:bg-emerald-950/60 border-jade-600 text-jade-800 dark:text-emerald-200 font-bold';
                            } else if (userChoice === idx) {
                              cls =
                                'bg-crimson-50 dark:bg-rose-950/60 border-crimson-600 text-crimson-700 dark:text-rose-200 font-bold';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setReading3Choices((prev) => ({ ...prev, [qKey]: idx }));
                                recordResult(qKey, idx === q.answer, {
                                  lessonId: currentLesson.id,
                                  lessonTitle: currentLesson.title,
                                  section: '阅读三·阅读理解',
                                  qNum: q.qNum,
                                  prompt: `${q.passage} — ${q.question}`,
                                  userAns: opt,
                                  correctAns: q.options[q.answer] ?? '',
                                  explanation: q.explanation,
                                });
                              }}
                              className={`text-start px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm hanzi transition-colors cursor-pointer ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {isScored && (
                        <div className="pt-2.5 border-t border-[#E8DEC9] dark:border-[#252E3D] text-xs flex items-start gap-2">
                          <span
                            className={`font-bold shrink-0 ${
                              isCorrect
                                ? 'text-jade-700 dark:text-emerald-300'
                                : 'text-crimson-700 dark:text-rose-300'
                            }`}
                          >
                            {isCorrect ? '✓ 回答正确！' : '✕ 解析'}
                          </span>
                          <span className="text-[#5E4E40] dark:text-slate-300">
                            {q.explanation}
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 5. WRITING PART 1 (WORD-TILE UNSCRAMBLING) */}
          {(activeSection === 'all' || activeSection === 'writing1') && (
            <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E8DEC9] dark:border-[#252E3D]">
                <PenTool className="w-4 h-4 text-crimson-600 dark:text-rose-300" />
                <h3 className="text-sm sm:text-base font-bold text-[#231A14] dark:text-slate-100">
                  五、{ui.secWriting1}
                </h3>
              </div>

              <div className="space-y-4">
                {lessonData.writing1.map((q) => {
                  const qKey = `L${currentLesson.id}_w1_${q.qNum}`;
                  const pickedIndices = writing1Picked[qKey] ?? [];
                  const isScored = qKey in scoredKeys;
                  const isCorrect = scoredKeys[qKey];

                  return (
                    <div
                      key={qKey}
                      className="p-4 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="w-7 h-7 rounded-lg bg-crimson-50 dark:bg-rose-950/50 text-crimson-700 dark:text-rose-300 font-mono font-bold text-xs flex items-center justify-center">
                          {q.qNum}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setWriting1Picked((prev) => ({ ...prev, [qKey]: [] }));
                              setScoredKeys((prev) => {
                                const next = { ...prev };
                                delete next[qKey];
                                return next;
                              });
                            }}
                            className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#6E5C4B] dark:text-slate-300 hover:text-crimson-600 cursor-pointer"
                          >
                            {ui.resetBtn}
                          </button>
                          <button
                            type="button"
                            disabled={pickedIndices.length === 0}
                            onClick={() => {
                              const userRaw = pickedIndices.map((i) => q.words[i]).join('');
                              const cleanUser = userRaw.replace(/[。，！？、\s]/g, '');
                              const cleanTarget = q.answer.replace(/[。，！？、\s]/g, '');
                              recordResult(qKey, cleanUser === cleanTarget, {
                                lessonId: currentLesson.id,
                                lessonTitle: currentLesson.title,
                                section: '书写一·完成句子',
                                qNum: q.qNum,
                                prompt: q.words.join(' / '),
                                userAns: userRaw,
                                correctAns: q.answer,
                                explanation: q.grammar,
                              });
                            }}
                            className="px-3.5 py-1.5 rounded-xl bg-[#2C2118] dark:bg-crimson-600 hover:bg-crimson-600 text-white disabled:opacity-40 text-xs font-bold transition-colors cursor-pointer"
                          >
                            {ui.checkBtn}
                          </button>
                        </div>
                      </div>

                      {/* Constructed sentence box */}
                      <div
                        className={`min-h-[48px] p-3 rounded-xl border-2 flex flex-wrap items-center gap-1.5 ${
                          isScored
                            ? isCorrect
                              ? 'border-jade-600 bg-jade-50/40 dark:bg-emerald-950/30'
                              : 'border-crimson-600 bg-crimson-50/40 dark:bg-rose-950/30'
                            : 'border-dashed border-[#CBBBA0] dark:border-[#344055] bg-[#FCF8F0] dark:bg-[#141923]'
                        }`}
                      >
                        {pickedIndices.length === 0 ? (
                          <span className="text-xs text-[#8E7D6A] dark:text-slate-400">
                            点击下方词语连成句子…
                          </span>
                        ) : (
                          pickedIndices.map((wordIdx) => (
                            <button
                              key={`${qKey}_slot_${wordIdx}`}
                              type="button"
                              onClick={() => {
                                setWriting1Picked((prev) => ({
                                  ...prev,
                                  [qKey]: (prev[qKey] ?? []).filter((i) => i !== wordIdx),
                                }));
                                setScoredKeys((prev) => {
                                  const next = { ...prev };
                                  delete next[qKey];
                                  return next;
                                });
                              }}
                              className="px-3 py-1.5 rounded-lg bg-crimson-600 text-white hanzi font-semibold text-sm shadow-2xs cursor-pointer"
                            >
                              {q.words[wordIdx]}
                            </button>
                          ))
                        )}
                      </div>

                      {/* Available scrambled tiles */}
                      <div className="flex flex-wrap gap-2">
                        {q.words.map((word, idx) => {
                          const used = pickedIndices.includes(idx);
                          return (
                            <button
                              key={`${qKey}_word_${idx}`}
                              type="button"
                              disabled={used}
                              onClick={() => {
                                setWriting1Picked((prev) => ({
                                  ...prev,
                                  [qKey]: [...(prev[qKey] ?? []), idx],
                                }));
                                setScoredKeys((prev) => {
                                  const next = { ...prev };
                                  delete next[qKey];
                                  return next;
                                });
                              }}
                              className={`px-3.5 py-2 rounded-xl border hanzi font-medium text-sm transition-colors ${
                                used
                                  ? 'bg-[#EFE6D5]/50 dark:bg-[#141923] border-[#E5D8C1] dark:border-[#242D3B] text-[#B5A690] dark:text-slate-600 cursor-not-allowed'
                                  : 'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100 hover:border-crimson-400 cursor-pointer'
                              }`}
                            >
                              {word}
                            </button>
                          );
                        })}
                      </div>

                      {isScored && (
                        <div className="pt-2.5 border-t border-[#E8DEC9] dark:border-[#252E3D] text-xs space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`font-bold ${
                                isCorrect
                                  ? 'text-jade-700 dark:text-emerald-300'
                                  : 'text-crimson-700 dark:text-rose-300'
                              }`}
                            >
                              {isCorrect ? '✓ 组句完全正确！' : `✕ 参考答案：${q.answer}`}
                            </span>
                            <button
                              type="button"
                              onClick={() => onSpeak(q.answer, `${qKey}_read`)}
                              className="inline-flex items-center gap-1 font-semibold text-crimson-700 dark:text-rose-300 hover:underline cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>朗读标准句</span>
                            </button>
                          </div>
                          <p className="text-[#5E4E40] dark:text-slate-300">
                            <strong className="text-[#231A14] dark:text-slate-100">语法结构：</strong>
                            {q.grammar}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 6. WRITING PART 2 (SCENE + KEYWORD SENTENCE CREATION) */}
          {(activeSection === 'all' || activeSection === 'writing2') && (
            <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-[#E8DEC9] dark:border-[#252E3D]">
                <Languages className="w-4 h-4 text-crimson-600 dark:text-rose-300" />
                <h3 className="text-sm sm:text-base font-bold text-[#231A14] dark:text-slate-100">
                  六、{ui.secWriting2}
                </h3>
              </div>

              <div className="space-y-4">
                {lessonData.writing2.map((q) => {
                  const qKey = `L${currentLesson.id}_w2_${q.qNum}`;
                  const revealed = Boolean(writing2Revealed[qKey]);
                  const userText = writing2Inputs[qKey] ?? '';

                  return (
                    <div
                      key={qKey}
                      className="p-4 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] space-y-3"
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-crimson-50 dark:bg-rose-950/50 text-crimson-700 dark:text-rose-300 font-mono font-bold text-xs flex items-center justify-center">
                          {q.qNum}
                        </span>
                        <span className="px-3 py-1 rounded-lg bg-crimson-600 text-white hanzi font-bold text-base">
                          {q.keyword}
                        </span>
                        {hubState.showHints && (
                          <span className="text-xs font-medium text-[#6E5C4B] dark:text-slate-300">
                            {q.pinyin}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => onSpeak(q.keyword, `${qKey}_kw`)}
                          aria-label={q.keyword}
                          className="w-8 h-8 rounded-lg bg-[#F4EDE0] dark:bg-[#161B24] text-crimson-700 dark:text-rose-300 flex items-center justify-center cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="p-3 rounded-xl bg-[#FCF8F0] dark:bg-[#141923] border border-[#E8DEC9] dark:border-[#252E3D] text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300">
                        <strong className="text-[#231A14] dark:text-slate-100">图片场景：</strong>
                        {q.scene}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          type="text"
                          value={userText}
                          onChange={(e) =>
                            setWriting2Inputs((prev) => ({ ...prev, [qKey]: e.target.value }))
                          }
                          placeholder={`请用“${q.keyword}”写一个句子……`}
                          className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#141923] hanzi text-sm text-[#231A14] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-crimson-500/40"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setWriting2Revealed((prev) => ({
                              ...prev,
                              [qKey]: !prev[qKey],
                            }))
                          }
                          className="px-4 py-2.5 rounded-xl bg-[#2C2118] dark:bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-bold shrink-0 cursor-pointer"
                        >
                          {revealed ? ui.hideSampleBtn : ui.revealSampleBtn}
                        </button>
                      </div>

                      {revealed && (
                        <div className="p-3.5 rounded-xl bg-jade-50/70 dark:bg-emerald-950/35 border border-jade-500/35 dark:border-emerald-500/35 text-xs space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-jade-700 dark:text-emerald-300">
                              ✓ 参考范句：
                            </span>
                            <button
                              type="button"
                              onClick={() => onSpeak(q.sample, `${qKey}_sample`)}
                              className="inline-flex items-center gap-1 font-semibold text-crimson-700 dark:text-rose-300 hover:underline cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span>朗读范句</span>
                            </button>
                          </div>
                          <p className="hanzi text-sm font-semibold text-[#231A14] dark:text-slate-100">
                            {q.sample}
                          </p>
                          <p className="text-[#5E4E40] dark:text-slate-300">
                            <strong className="text-[#231A14] dark:text-slate-100">用法提示：</strong>
                            {q.tip}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* MODE 2: NEW HSK 3.0 PRACTICE STUDIO                                 */}
      {/* =================================================================== */}
      {hubState.mode === 'hsk3' && (
        <section className="space-y-5">
          <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="hanzi-serif text-lg sm:text-xl font-bold text-[#231A14] dark:text-slate-100">
                新汉语水平考试 (HSK 3.0) 强化工作室
              </h2>
              <p className="text-xs text-[#6E5C4B] dark:text-slate-400">
                International Chinese Language Education Standards · Bands 4–5
              </p>
            </div>

            <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
              {(
                [
                  { id: 'flashcards' as Hsk30SubTab, label: ui.hsk30TabCards },
                  { id: 'translation' as Hsk30SubTab, label: ui.hsk30TabTranslation },
                  { id: 'guide' as Hsk30SubTab, label: ui.hsk30TabGuide },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setHsk3Tab(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    hsk3Tab === tab.id
                      ? 'bg-crimson-600 text-white shadow-xs'
                      : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {hsk3Tab === 'flashcards' && (
            <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-8 shadow-xs max-w-2xl mx-auto space-y-5 text-center">
              {(() => {
                const card = HSK30_VOCAB_CARDS[flashcardIdx % HSK30_VOCAB_CARDS.length];
                const cardAudioKey = `hsk30_fc_${card.hanzi}`;
                const exAudioKey = `hsk30_ex_${card.hanzi}`;
                return (
                  <>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6E5C4B] dark:text-slate-400">
                      <span className="px-2.5 py-1 rounded-lg bg-[#F4EDE0] dark:bg-[#1C2330] font-semibold">
                        {card.lesson} · {card.band}
                      </span>
                      <span className="font-mono tabular-nums font-semibold">
                        {flashcardIdx + 1} / {HSK30_VOCAB_CARDS.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSpeak(card.hanzi, cardAudioKey)}
                        className="px-3 py-1 rounded-lg bg-crimson-50 dark:bg-rose-950/50 text-crimson-700 dark:text-rose-300 font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>读生词</span>
                      </button>
                    </div>

                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setFlashcardFlipped((prev) => !prev)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setFlashcardFlipped((prev) => !prev);
                        }
                      }}
                      className="cursor-pointer py-8 px-4 rounded-2xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#DFD2BC] dark:border-[#2B3544] hover:border-crimson-400 transition-colors select-none space-y-3"
                    >
                      <div className="hanzi text-5xl sm:text-6xl font-bold text-[#231A14] dark:text-slate-100">
                        <HighlightedChineseText
                          text={card.hanzi}
                          active={speakingKey === cardAudioKey}
                          progress={speechProgress}
                        />
                      </div>

                      {(hubState.showHints || flashcardFlipped) && (
                        <>
                          <div className="text-lg font-semibold text-crimson-700 dark:text-rose-300">
                            {card.pinyin}
                          </div>
                          <div className="text-xs text-[#8E7D6A] dark:text-slate-400">
                            {card.pos}
                          </div>
                        </>
                      )}

                      {flashcardFlipped && (
                        <div className="mt-4 pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D] text-start max-w-md mx-auto space-y-2.5">
                          <p className="text-base font-bold text-jade-700 dark:text-emerald-300 text-center">
                            {card.en}
                          </p>
                          <div className="p-3 rounded-xl bg-[#FCF8F0] dark:bg-[#141923] border border-[#E2D5BE] dark:border-[#2B3544] space-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <p className="hanzi text-sm font-medium text-[#231A14] dark:text-slate-100">
                                <HighlightedChineseText
                                  text={card.example}
                                  active={speakingKey === exAudioKey}
                                  progress={speechProgress}
                                />
                              </p>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onSpeak(card.example, exAudioKey);
                                }}
                                aria-label={card.example}
                                className="text-crimson-700 dark:text-rose-300 shrink-0 cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                            </div>
                            <p className="text-xs text-[#6E5C4B] dark:text-slate-400">
                              {card.exEn}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-center gap-3">
                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() => {
                          setFlashcardIdx(
                            (prev) =>
                              (prev - 1 + HSK30_VOCAB_CARDS.length) % HSK30_VOCAB_CARDS.length
                          );
                          setFlashcardFlipped(false);
                        }}
                        className="px-4 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] text-xs font-bold text-[#3A2D22] dark:text-slate-200 cursor-pointer"
                      >
                        ← {ui.prevBtn}
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() => setFlashcardFlipped((prev) => !prev)}
                        className="px-5 py-2 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-bold shadow-xs cursor-pointer"
                      >
                        {flashcardFlipped ? ui.hideMeaningBtn : ui.flipBtn}
                      </motion.button>
                      <motion.button
                        whileTap={{ scale: 0.96 }}
                        type="button"
                        onClick={() => {
                          setFlashcardIdx((prev) => (prev + 1) % HSK30_VOCAB_CARDS.length);
                          setFlashcardFlipped(false);
                        }}
                        className="px-4 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] text-xs font-bold text-[#3A2D22] dark:text-slate-200 cursor-pointer"
                      >
                        {ui.nextBtn} →
                      </motion.button>
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {hsk3Tab === 'translation' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-crimson-50/70 dark:bg-rose-950/35 border border-crimson-200 dark:border-rose-500/35 text-xs sm:text-sm text-[#3A2D22] dark:text-slate-200">
                <strong className="text-crimson-700 dark:text-rose-300">
                  New HSK 3.0 Skill Focus — 翻译 (Translation):
                </strong>{' '}
                Starting at Intermediate Level (Bands 4–6), HSK 3.0 introduces formal Translation
                tasks alongside Speaking and Handwriting. Translate the English sentences below using
                the target HSK 4 grammar pattern.
              </div>

              {HSK30_TRANSLATION_DRILLS.map((drill, idx) => {
                const checked = Boolean(translationChecked[drill.id]);
                const val = translationInputs[drill.id] ?? '';
                const trKey = `hsk30_tr_${drill.id}`;
                return (
                  <div
                    key={drill.id}
                    className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-3"
                  >
                    <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#F4EDE0] dark:bg-[#1C2330] text-crimson-700 dark:text-rose-300 font-bold text-xs">
                      Drill {idx + 1} · {drill.pattern}
                    </span>

                    <p className="text-sm sm:text-base font-semibold text-[#231A14] dark:text-slate-100">
                      “{drill.enPrompt}”
                    </p>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={val}
                        onChange={(e) =>
                          setTranslationInputs((prev) => ({
                            ...prev,
                            [drill.id]: e.target.value,
                          }))
                        }
                        placeholder="请输入中文翻译……"
                        className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hanzi text-sm text-[#231A14] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-crimson-500/40"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setTranslationChecked((prev) => ({
                            ...prev,
                            [drill.id]: !prev[drill.id],
                          }))
                        }
                        className="px-4 py-2.5 rounded-xl bg-[#2C2118] dark:bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-bold shrink-0 cursor-pointer"
                      >
                        {ui.checkBtn}
                      </button>
                    </div>

                    {checked && (
                      <div className="p-3.5 rounded-xl bg-jade-50/70 dark:bg-emerald-950/35 border border-jade-500/35 dark:border-emerald-500/35 text-xs space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold text-jade-700 dark:text-emerald-300">
                            参考译文 (Model Translation)：
                          </span>
                          <button
                            type="button"
                            onClick={() => onSpeak(drill.cnAnswer, trKey)}
                            className="inline-flex items-center gap-1 font-semibold text-crimson-700 dark:text-rose-300 hover:underline cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>朗读译文</span>
                          </button>
                        </div>
                        <p className="hanzi text-base font-bold text-[#231A14] dark:text-slate-100">
                          <HighlightedChineseText
                            text={drill.cnAnswer}
                            active={speakingKey === trKey}
                            progress={speechProgress}
                          />
                        </p>
                        <p className="text-[#5E4E40] dark:text-slate-300">
                          <strong className="text-[#231A14] dark:text-slate-100">核心考点：</strong>
                          {drill.note}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {hsk3Tab === 'guide' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-3">
                <h3 className="text-base font-bold text-crimson-700 dark:text-rose-300">
                  1. 三等九级架构 (3 Stages, 9 Bands)
                </h3>
                <p className="text-sm text-[#5E4E40] dark:text-slate-300 leading-relaxed">
                  New HSK 3.0 expands the traditional 6 levels into{' '}
                  <strong>3 Stages (初等 Elementary, 中等 Intermediate, 高等 Advanced)</strong> and{' '}
                  <strong>9 Bands</strong>.
                </p>
                <ul className="text-xs space-y-2 text-[#231A14] dark:text-slate-100">
                  <li className="p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544]">
                    <strong>Elementary (Bands 1–3):</strong> 500 → 1,272 → 2,245 words
                  </li>
                  <li className="p-2.5 rounded-xl bg-crimson-50/70 dark:bg-rose-950/35 border border-crimson-200 dark:border-rose-500/35">
                    <strong>Intermediate (Bands 4–6):</strong> 3,245 → 4,316 → 5,456 words (Direct
                    bridge from HSK 4 Standard Course)
                  </li>
                  <li className="p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544]">
                    <strong>Advanced (Bands 7–9):</strong> Up to 11,092 words for academic &amp;
                    professional mastery
                  </li>
                </ul>
              </div>

              <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-3">
                <h3 className="text-base font-bold text-crimson-700 dark:text-rose-300">
                  2. 五项语言技能 (Five Core Skills)
                </h3>
                <p className="text-sm text-[#5E4E40] dark:text-slate-300 leading-relaxed">
                  Unlike HSK 2.0 (which tested Listening, Reading, and Writing separately from
                  HSKK Speaking), HSK 3.0 integrates <strong>Five Skills</strong>:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs text-[#231A14] dark:text-slate-100">
                  <div className="p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] font-semibold">
                    听 · Listening
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] font-semibold">
                    说 · Speaking (Integrated)
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] font-semibold">
                    读 · Reading
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] font-semibold">
                    写 · Writing + Handwriting
                  </div>
                  <div className="col-span-2 p-2.5 rounded-xl bg-jade-50/70 dark:bg-emerald-950/35 border border-jade-500/35 dark:border-emerald-500/35 text-jade-700 dark:text-emerald-300 font-semibold">
                    译 · Translation — Added from Band 4+
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* =================================================================== */}
      {/* MODE 3: MISTAKE NOTEBOOK (错题本)                                   */}
      {/* =================================================================== */}
      {hubState.mode === 'mistakes' && (
        <section className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E8DEC9] dark:border-[#252E3D]">
            <div>
              <h2 className="hanzi-serif text-lg sm:text-xl font-bold text-[#231A14] dark:text-slate-100">
                错题本 · Mistake Notebook
              </h2>
              <p className="text-xs text-[#6E5C4B] dark:text-slate-400">
                答错的练习题会自动保存在这里，重新做对后自动移除。
              </p>
            </div>

            {hubState.mistakes.length > 0 &&
              (!confirmClearMistakes ? (
                <button
                  type="button"
                  onClick={() => setConfirmClearMistakes(true)}
                  className="px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] text-xs font-semibold text-[#6E5C4B] dark:text-slate-300 hover:text-crimson-600 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{ui.clearMistakesBtn}</span>
                </button>
              ) : (
                <div className="inline-flex items-center gap-1.5 bg-crimson-50 dark:bg-rose-950/40 border border-crimson-200 dark:border-rose-500/40 rounded-xl p-1">
                  <button
                    type="button"
                    onClick={() => {
                      setHubState((prev) => ({ ...prev, mistakes: [] }));
                      setConfirmClearMistakes(false);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-crimson-600 text-white text-xs font-bold cursor-pointer"
                  >
                    {ui.clearMistakesBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClearMistakes(false)}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold text-[#5E4E40] dark:text-slate-300 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              ))}
          </div>

          {hubState.mistakes.length === 0 ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-jade-50 dark:bg-emerald-950/50 text-jade-700 dark:text-emerald-300 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-[#231A14] dark:text-slate-100">
                {ui.mistakeEmptyTitle}
              </h3>
              <p className="text-xs text-[#6E5C4B] dark:text-slate-400 max-w-md mx-auto">
                {ui.mistakeEmptyDesc}
              </p>
              <button
                type="button"
                onClick={() => setHubState((prev) => ({ ...prev, mode: 'workbook' }))}
                className="px-4 py-2 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-bold cursor-pointer"
              >
                {ui.modeWorkbook}
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {hubState.mistakes.map((m) => (
                <div
                  key={m.id}
                  className="p-4 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-crimson-600 text-white text-[11px] font-bold">
                        第{m.lessonId}课 · {m.lessonTitle}
                      </span>
                      <span className="text-xs font-semibold text-[#6E5C4B] dark:text-slate-400">
                        {m.section} · Q{m.qNum}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectLesson(m.lessonId)}
                      className="text-xs font-bold text-crimson-700 dark:text-rose-300 hover:underline cursor-pointer"
                    >
                      {ui.jumpToQuestionBtn} →
                    </button>
                  </div>

                  <p className="hanzi text-sm text-[#231A14] dark:text-slate-100">{m.prompt}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-lg bg-crimson-50/70 dark:bg-rose-950/35 text-crimson-700 dark:text-rose-300">
                      <strong>你的答案：</strong>
                      {m.userAns}
                    </div>
                    <div className="p-2 rounded-lg bg-jade-50/70 dark:bg-emerald-950/35 text-jade-700 dark:text-emerald-300">
                      <strong>正确答案：</strong>
                      {m.correctAns}
                    </div>
                  </div>

                  <p className="text-xs text-[#5E4E40] dark:text-slate-300">
                    <strong className="text-[#231A14] dark:text-slate-100">解析：</strong>
                    {m.explanation}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
