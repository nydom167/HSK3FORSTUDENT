import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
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
  GraduationCap,
  Headphones,
  HelpCircle,
  LayoutGrid,
  Loader2,
  PenTool,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { HSK3_WORKBOOK_LESSONS, type WorkbookLesson } from '../data/hsk3Workbook';
import { getHsk4WorkbookUi } from '../data/hsk4Workbook';
import { WORKBOOK_UI_BY_LOCALE } from '../data/workbookUiCopy';
import { useI18n } from '../hooks/useI18n';
import type { SpeechSequenceItem } from '../hooks/useSpeech';
import { formatTemplate } from '../i18n/translations';
import type { CourseId } from '../types/hsk';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import { HighlightedChineseText } from './HighlightedChineseText';
import { Hsk4WorkbookPanel } from './Hsk4WorkbookPanel';

const WORKBOOK_STORAGE_KEY = 'hsk3_workbook_state_v1';

interface WorkbookLessonProgress {
  completed?: boolean;
  practiceScore?: number;
}

interface WorkbookStoredState {
  progress: Record<number, WorkbookLessonProgress>;
}

function loadWorkbookState(): WorkbookStoredState {
  try {
    const raw = localStorage.getItem(WORKBOOK_STORAGE_KEY);
    if (!raw) return { progress: {} };
    const parsed = JSON.parse(raw) as Partial<WorkbookStoredState>;
    if (parsed && typeof parsed.progress === 'object' && parsed.progress !== null) {
      return { progress: parsed.progress };
    }
  } catch {
    // Ignore storage errors
  }
  return { progress: {} };
}

function saveWorkbookState(state: WorkbookStoredState): void {
  try {
    localStorage.setItem(WORKBOOK_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

/** Extract clean Mandarin text before parenthetical annotations like "请问 (qǐngwèn · excuse me)" */
function extractChinesePhrase(text: string): string {
  const beforeParen = text.split('(')[0].split('（')[0].trim();
  return beforeParen || text.trim();
}

/** Split a listening dialogue script into natural spoken turns and play twice (2x) */
function buildListeningSequence(script: string, groupKey: string): SpeechSequenceItem[] {
  const cleaned = script.replace(/\s+/g, ' ').trim();
  const segments = cleaned
    .split(/(?=(?:男|女|甲|乙|A|B)\s*[：:])/g)
    .map((seg) => seg.replace(/^(?:男|女|甲|乙|A|B)\s*[：:]\s*/i, '').trim())
    .filter(Boolean);
  const turns = segments.length > 0 ? segments : [cleaned];
  const repeated = [...turns, ...turns];
  return repeated.map((text, idx) => ({
    text,
    key: `${groupKey}_turn_${idx}`,
  }));
}

interface WorkbookViewProps {
  course: CourseId;
  onChangeCourse: (course: CourseId) => void;
  initialLessonId?: number;
  speakingKey: string | null;
  speakingGroupKey: string | null;
  loadingKey: string | null;
  speechProgress: number;
  onSpeak: (text: string, key: string) => void;
  onSpeakSequence: (items: SpeechSequenceItem[], groupKey: string) => void;
  onOpenTextbookLesson: (lessonId: number, targetCourse?: CourseId) => void;
  onOpenMockTest: () => void;
  onBackToStudy: () => void;
  onNotifyScore?: (lessonId: number, correct: number, total: number, pct: number) => void;
}

type WorkbookSubTab = 'classroom' | 'practice';

export const WorkbookView: React.FC<WorkbookViewProps> = ({
  course,
  onChangeCourse,
  initialLessonId,
  speakingKey,
  speakingGroupKey,
  loadingKey,
  speechProgress,
  onSpeak,
  onSpeakSequence,
  onOpenTextbookLesson,
  onOpenMockTest,
  onBackToStudy,
  onNotifyScore,
}) => {
  const { locale, localeConfig, t } = useI18n();
  const ui = WORKBOOK_UI_BY_LOCALE[locale];
  const hsk4Ui = getHsk4WorkbookUi(locale);
  const isRtl = localeConfig.dir === 'rtl';

  const [storedState, setStoredState] = useState<WorkbookStoredState>(() => loadWorkbookState());
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(initialLessonId ?? null);
  const [activeSubTab, setActiveSubTab] = useState<WorkbookSubTab>('classroom');
  const [showPinyin, setShowPinyin] = useState<boolean>(true);
  const [showMeaning, setShowMeaning] = useState<boolean>(true);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  // Per-lesson interactive answer states (reset cleanly when switching lessons)
  const [drillAnswers, setDrillAnswers] = useState<Record<number, string>>({});
  const [listeningAnswers, setListeningAnswers] = useState<Record<number, number>>({});
  const [revealedScripts, setRevealedScripts] = useState<Record<number, boolean>>({});
  const [reading1Answers, setReading1Answers] = useState<Record<number, string>>({});
  const [reading2Answers, setReading2Answers] = useState<Record<number, string>>({});
  const [reading3Answers, setReading3Answers] = useState<Record<number, number>>({});
  const [writing1Inputs, setWriting1Inputs] = useState<Record<number, string>>({});
  const [writing1Revealed, setWriting1Revealed] = useState<Record<number, boolean>>({});
  const [writing2Inputs, setWriting2Inputs] = useState<Record<number, string>>({});
  const [writing2Revealed, setWriting2Revealed] = useState<Record<number, boolean>>({});
  const [practiceChecked, setPracticeChecked] = useState<boolean>(false);
  const [lastResult, setLastResult] = useState<{ correct: number; total: number; pct: number } | null>(
    null
  );

  useEffect(() => {
    saveWorkbookState(storedState);
  }, [storedState]);

  const currentLesson: WorkbookLesson | null = useMemo(() => {
    if (selectedLessonId === null) return null;
    return HSK3_WORKBOOK_LESSONS.find((l) => l.id === selectedLessonId) ?? HSK3_WORKBOOK_LESSONS[0];
  }, [selectedLessonId]);

  const clearInteractiveInputs = useCallback(() => {
    setDrillAnswers({});
    setListeningAnswers({});
    setRevealedScripts({});
    setReading1Answers({});
    setReading2Answers({});
    setReading3Answers({});
    setWriting1Inputs({});
    setWriting1Revealed({});
    setWriting2Inputs({});
    setWriting2Revealed({});
    setPracticeChecked(false);
    setLastResult(null);
  }, []);

  const handleOpenLesson = useCallback(
    (lessonId: number, subTab: WorkbookSubTab = 'classroom') => {
      if (lessonId !== selectedLessonId) {
        clearInteractiveInputs();
      }
      setSelectedLessonId(lessonId);
      setActiveSubTab(subTab);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [clearInteractiveInputs, selectedLessonId]
  );

  const handleToggleCompleted = useCallback((lessonId: number) => {
    setStoredState((prev) => {
      const existing = prev.progress[lessonId] ?? {};
      return {
        progress: {
          ...prev.progress,
          [lessonId]: {
            ...existing,
            completed: !existing.completed,
          },
        },
      };
    });
  }, []);

  const handleResetWorkbook = useCallback(() => {
    setStoredState({ progress: {} });
    setConfirmReset(false);
    clearInteractiveInputs();
  }, [clearInteractiveInputs]);

  const stats = useMemo(() => {
    let completedCount = 0;
    const scores: number[] = [];
    for (const lesson of HSK3_WORKBOOK_LESSONS) {
      const entry = storedState.progress[lesson.id];
      if (entry?.completed) completedCount += 1;
      if (typeof entry?.practiceScore === 'number') scores.push(entry.practiceScore);
    }
    const avgScore =
      scores.length > 0 ? Math.round(scores.reduce((sum, s) => sum + s, 0) / scores.length) : null;
    return { completedCount, avgScore, attemptedCount: scores.length };
  }, [storedState]);

  const handleGradeAndSave = useCallback(() => {
    if (!currentLesson) return;
    let total = 0;
    let correct = 0;

    currentLesson.practice.listening.forEach((item, idx) => {
      total += 1;
      if (listeningAnswers[idx] === item.answer) correct += 1;
    });

    currentLesson.practice.readingPart1.items.forEach((item) => {
      total += 1;
      if ((reading1Answers[item.id] ?? '').toUpperCase() === item.answer.toUpperCase()) {
        correct += 1;
      }
    });

    currentLesson.practice.readingPart2.items.forEach((item) => {
      total += 1;
      if ((reading2Answers[item.id] ?? '').toUpperCase() === item.answer.toUpperCase()) {
        correct += 1;
      }
    });

    currentLesson.practice.readingPart3.forEach((item) => {
      total += 1;
      if (reading3Answers[item.id] === item.answer) correct += 1;
    });

    currentLesson.practice.writingPart1.forEach((item) => {
      total += 1;
      if ((writing1Inputs[item.id] ?? '').trim() === item.answer.trim()) {
        correct += 1;
      }
    });

    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    setPracticeChecked(true);
    setLastResult({ correct, total, pct });

    setStoredState((prev) => {
      const existing = prev.progress[currentLesson.id] ?? {};
      const bestScore =
        typeof existing.practiceScore === 'number'
          ? Math.max(existing.practiceScore, pct)
          : pct;
      return {
        progress: {
          ...prev.progress,
          [currentLesson.id]: {
            ...existing,
            completed: existing.completed || pct >= 60,
            practiceScore: bestScore,
          },
        },
      };
    });

    if (onNotifyScore) {
      onNotifyScore(currentLesson.id, correct, total, pct);
    }
  }, [
    currentLesson,
    listeningAnswers,
    onNotifyScore,
    reading1Answers,
    reading2Answers,
    reading3Answers,
    writing1Inputs,
  ]);

  const currentProgress = currentLesson ? storedState.progress[currentLesson.id] ?? {} : {};

  return (
    <div className="space-y-5" dir={localeConfig.dir}>
      {/* Top Workbook Course Edition Switcher (HSK 3 | HSK 4 & New 3.0) */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-2.5 sm:px-4 shadow-xs">
        <button
          type="button"
          onClick={onBackToStudy}
          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#EFE6D5] dark:hover:bg-[#263040] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 transition-colors cursor-pointer"
        >
          {isRtl ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
          <span>{t.backToLessons}</span>
        </button>

        <div
          role="group"
          aria-label="Workbook Course Switcher"
          className="grid grid-cols-2 sm:inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544] w-full sm:w-auto"
        >
          <button
            type="button"
            onClick={() => onChangeCourse('hsk3')}
            aria-pressed={course === 'hsk3'}
            className={`min-h-[34px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              course === 'hsk3'
                ? 'bg-crimson-600 text-white shadow-xs'
                : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
            }`}
          >
            {t.navWorkbook} (18)
          </button>
          <button
            type="button"
            onClick={() => onChangeCourse('hsk4')}
            aria-pressed={course === 'hsk4'}
            className={`min-h-[34px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              course === 'hsk4'
                ? 'bg-jade-600 text-white shadow-xs'
                : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
            }`}
          >
            {hsk4Ui.navLabelShort} (21)
          </button>
        </div>
      </div>

      {course === 'hsk4' ? (
        <Hsk4WorkbookPanel
          speakingKey={speakingKey}
          speakingGroupKey={speakingGroupKey}
          loadingKey={loadingKey}
          speechProgress={speechProgress}
          onSpeak={onSpeak}
          onSpeakSequence={onSpeakSequence}
          onOpenTextbookLesson={(lessonId) => onOpenTextbookLesson(lessonId, 'hsk4')}
          onOpenMockTest={onOpenMockTest}
        />
      ) : (
        <>
      {/* Top Workbook Header Banner */}
      <section className="relative rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 sm:p-6 shadow-xs overflow-hidden">
        <div className="h-1 inset-x-0 top-0 absolute bg-gradient-to-r from-crimson-700 via-bronze-400 to-jade-600" />

        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <div className="order-3 sm:order-2 sm:ms-auto grid grid-cols-2 sm:flex items-center gap-1.5 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setShowPinyin((prev) => !prev)}
              aria-pressed={showPinyin}
              className={`min-h-[38px] sm:min-h-0 px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                showPinyin
                  ? 'bg-[#2C2118] dark:bg-slate-100 text-white dark:text-slate-900 border-[#2C2118] dark:border-slate-100'
                  : 'bg-[#FFFDF9] dark:bg-[#1C2330] text-[#5E4E40] dark:text-slate-300 border-[#DFD2BC] dark:border-[#2B3544]'
              }`}
            >
              {showPinyin ? <Eye className="w-3.5 h-3.5 shrink-0" /> : <EyeOff className="w-3.5 h-3.5 shrink-0" />}
              <span className="truncate">
                {t.togglePinyin}: {showPinyin ? t.on : t.off}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowMeaning((prev) => !prev)}
              aria-pressed={showMeaning}
              className={`min-h-[38px] sm:min-h-0 px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                showMeaning
                  ? 'bg-jade-600 text-white border-jade-600'
                  : 'bg-[#FFFDF9] dark:bg-[#1C2330] text-[#5E4E40] dark:text-slate-300 border-[#DFD2BC] dark:border-[#2B3544]'
              }`}
            >
              {showMeaning ? <Eye className="w-3.5 h-3.5 shrink-0" /> : <EyeOff className="w-3.5 h-3.5 shrink-0" />}
              <span className="truncate">
                {t.toggleMeaning}: {showMeaning ? t.on : t.off}
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenMockTest}
            className="order-2 sm:order-3 min-h-[38px] sm:min-h-0 px-2.5 py-1.5 rounded-xl border border-crimson-200 dark:border-rose-500/40 bg-crimson-50 dark:bg-rose-950/50 hover:bg-crimson-100 dark:hover:bg-rose-900/60 text-xs font-bold text-crimson-700 dark:text-rose-200 flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
            <span>{ui.openMockTestBtn}</span>
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-wider text-crimson-700 dark:text-rose-300 flex items-center gap-1.5">
              <BookMarked className="w-3.5 h-3.5 shrink-0" />
              <span>{ui.badge}</span>
            </p>
            <h1 className="hanzi-serif text-xl sm:text-2xl lg:text-[26px] font-bold text-[#231A14] dark:text-slate-100 leading-tight">
              {ui.title}
            </h1>
            <p className="text-xs sm:text-sm text-[#6E5C4B] dark:text-slate-300 max-w-3xl leading-relaxed">
              {ui.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 md:flex items-center gap-3 w-full md:w-auto shrink-0 bg-[#F4EDE0]/90 dark:bg-[#11161F] border border-[#E2D5BE] dark:border-[#252E3D] rounded-xl px-3.5 py-2.5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7A6856] dark:text-slate-400">
                {ui.completedCountLabel}
              </p>
              <p className="font-mono text-base font-bold tabular-nums text-[#231A14] dark:text-slate-100">
                {stats.completedCount} / {HSK3_WORKBOOK_LESSONS.length}
              </p>
            </div>
            <div className="hidden md:block h-7 w-px bg-[#DFD2BC] dark:bg-[#2B3544]" aria-hidden="true" />
            <div className="border-s md:border-s-0 border-[#DFD2BC] dark:border-[#2B3544] ps-3 md:ps-0">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7A6856] dark:text-slate-400">
                {ui.avgScoreLabel}
              </p>
              <p className="font-mono text-base font-bold tabular-nums text-jade-700 dark:text-emerald-300">
                {stats.avgScore !== null ? `${stats.avgScore}%` : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Strip: Overview + Quick Jump 1–18 */}
        <div className="mt-4 pt-3.5 border-t border-[#E6DAC5] dark:border-[#263040] flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSelectedLessonId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border ${
              selectedLessonId === null
                ? 'bg-crimson-600 border-crimson-600 text-white shadow-xs'
                : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#EFE6D5] dark:hover:bg-[#242D3D]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>{ui.overviewTab}</span>
          </button>

          <div className="flex-1 overflow-x-auto no-scrollbar flex items-center gap-1 py-0.5">
            {HSK3_WORKBOOK_LESSONS.map((l) => {
              const entry = storedState.progress[l.id];
              const isSelected = selectedLessonId === l.id;
              const isDone = Boolean(entry?.completed);
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => handleOpenLesson(l.id, activeSubTab)}
                  aria-current={isSelected ? 'page' : undefined}
                  title={`${ui.lessonPrefix} ${l.id}: ${l.title}`}
                  className={`min-w-[34px] h-8 px-2 rounded-lg font-mono text-xs font-bold tabular-nums flex items-center justify-center gap-1 transition-colors cursor-pointer shrink-0 border ${
                    isSelected
                      ? 'bg-crimson-600 border-crimson-600 text-white shadow-xs'
                      : isDone
                      ? 'bg-jade-50 dark:bg-emerald-950/40 border-jade-300 dark:border-emerald-500/40 text-jade-800 dark:text-emerald-200 hover:bg-jade-100'
                      : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EFE6D5] dark:hover:bg-[#242D3D]'
                  }`}
                >
                  <span>{String(l.id).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* OVERVIEW MODE: All 18 Lessons Grid */}
      {currentLesson === null ? (
        <section className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {HSK3_WORKBOOK_LESSONS.map((lesson) => {
              const entry = storedState.progress[lesson.id] ?? {};
              const isDone = Boolean(entry.completed);
              const score = entry.practiceScore;

              return (
                <div
                  key={lesson.id}
                  onPointerMove={handleInkCardPointerMove}
                  className="ink-card min-w-0 overflow-hidden rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 flex flex-col justify-between gap-3.5 shadow-xs hover:border-crimson-300 dark:hover:border-rose-400/50 transition-colors"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-bold tabular-nums text-crimson-700 dark:text-rose-300">
                        {ui.lessonPrefix} {String(lesson.id).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-semibold flex items-center gap-1 ${
                          isDone
                            ? 'text-jade-700 dark:text-emerald-300'
                            : 'text-[#8E7D6A] dark:text-slate-400'
                        }`}
                      >
                        {isDone && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                        <span>{isDone ? ui.completedBadge : ui.pendingBadge}</span>
                        {typeof score === 'number' && (
                          <span className="font-mono tabular-nums text-[#5E4E40] dark:text-slate-300">
                            · {score}%
                          </span>
                        )}
                      </span>
                    </div>

                    <h2 className="hanzi-serif text-lg font-bold text-[#231A14] dark:text-slate-100 leading-snug">
                      {lesson.title}
                    </h2>
                    {showPinyin && (
                      <p className="text-xs font-medium text-[#7A6856] dark:text-slate-400">
                        {lesson.pinyin}
                      </p>
                    )}
                    {showMeaning && (
                      <p className="text-xs text-[#5E4E40] dark:text-slate-300">{lesson.en}</p>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-[#EAE0CE] dark:border-[#242D3D] grid grid-cols-1 min-[440px]:grid-cols-2 gap-2">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => handleOpenLesson(lesson.id, 'classroom')}
                      className="w-full min-w-0 min-h-[40px] px-2.5 py-2 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#DFD2BC] dark:border-[#2B3544] hover:bg-[#EFE6D5] dark:hover:bg-[#252E3F] text-xs font-bold text-[#231A14] dark:text-slate-100 flex items-center justify-center gap-1.5 text-center leading-snug transition-colors cursor-pointer"
                    >
                      <GraduationCap className="w-3.5 h-3.5 text-crimson-600 dark:text-rose-300 shrink-0" />
                      <span className="break-words">{ui.tabClassroom}</span>
                    </motion.button>

                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      type="button"
                      onClick={() => handleOpenLesson(lesson.id, 'practice')}
                      className="w-full min-w-0 min-h-[40px] px-2.5 py-2 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 text-center leading-snug transition-colors cursor-pointer shadow-xs"
                    >
                      <PenTool className="w-3.5 h-3.5 shrink-0" />
                      <span className="break-words">{ui.tabPractice}</span>
                    </motion.button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] hover:border-crimson-400 text-xs font-semibold text-[#7A6856] dark:text-slate-400 hover:text-crimson-600 dark:hover:text-rose-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{ui.resetWorkbookBtn}</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-crimson-50 dark:bg-rose-950/40 border border-crimson-300 dark:border-rose-500/40 rounded-xl px-3 py-1.5">
                <span className="text-xs font-semibold text-crimson-800 dark:text-rose-200">
                  {ui.resetWorkbookBtn}?
                </span>
                <button
                  type="button"
                  onClick={handleResetWorkbook}
                  className="px-2.5 py-1 rounded-lg bg-crimson-600 text-white text-xs font-bold cursor-pointer"
                >
                  {t.confirmReset}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-lg bg-[#FFFDF9] dark:bg-[#1C2330] text-xs font-semibold text-[#5E4E40] dark:text-slate-300 border border-[#DFD2BC] dark:border-[#2B3544] cursor-pointer"
                >
                  {t.cancel}
                </button>
              </div>
            )}
          </div>
        </section>
      ) : (
        /* ACTIVE LESSON WORKSPACE */
        <section className="space-y-5">
          {/* Lesson Identity + Mode Tabs */}
          <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold tabular-nums text-crimson-700 dark:text-rose-300">
                    {ui.lessonPrefix} {String(currentLesson.id).padStart(2, '0')} / 18
                  </span>
                  <span className="text-[#C7B69B] dark:text-slate-600">·</span>
                  <span
                    className={`font-semibold ${
                      currentProgress.completed
                        ? 'text-jade-700 dark:text-emerald-300'
                        : 'text-[#7A6856] dark:text-slate-400'
                    }`}
                  >
                    {currentProgress.completed ? ui.completedBadge : ui.pendingBadge}
                  </span>
                  {typeof currentProgress.practiceScore === 'number' && (
                    <>
                      <span className="text-[#C7B69B] dark:text-slate-600">·</span>
                      <span className="font-mono font-bold tabular-nums text-jade-700 dark:text-emerald-300">
                        {t.quizBestLabel}: {currentProgress.practiceScore}%
                      </span>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="hanzi-serif text-xl sm:text-2xl font-bold text-[#231A14] dark:text-slate-100">
                    <HighlightedChineseText
                      text={currentLesson.title}
                      active={speakingKey === `wb_title_${currentLesson.id}`}
                      progress={speechProgress}
                    />
                  </h2>
                  <button
                    type="button"
                    onClick={() => onSpeak(currentLesson.title, `wb_title_${currentLesson.id}`)}
                    aria-label={t.listen}
                    className="w-8 h-8 rounded-lg border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#EFE6D5] dark:hover:bg-[#252E3F] text-crimson-600 dark:text-rose-300 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    {loadingKey === `wb_title_${currentLesson.id}` ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {showPinyin && (
                  <p className="text-xs sm:text-sm font-medium text-[#7A6856] dark:text-slate-400">
                    {currentLesson.pinyin}
                  </p>
                )}
                {showMeaning && (
                  <p className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300">
                    {currentLesson.en}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:flex items-center gap-2 w-full md:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleCompleted(currentLesson.id)}
                  className={`min-h-[40px] md:min-h-0 px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 text-center leading-snug transition-colors cursor-pointer ${
                    currentProgress.completed
                      ? 'bg-jade-600 border-jade-600 text-white shadow-xs'
                      : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#EFE6D5] dark:hover:bg-[#252E3F]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {currentProgress.completed ? ui.markedCompleteBtn : ui.markCompleteBtn}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTextbookLesson(currentLesson.id)}
                  className="min-h-[40px] md:min-h-0 px-3 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#EFE6D5] dark:hover:bg-[#252E3F] text-xs font-bold text-[#3A2D22] dark:text-slate-200 flex items-center justify-center gap-1.5 text-center leading-snug transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-crimson-600 dark:text-rose-300 shrink-0" />
                  <span>{ui.openTextbookLessonBtn}</span>
                </button>
              </div>
            </div>

            {/* Classroom / Practice Mode Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#EFE6D5] dark:bg-[#11161F] border border-[#E2D5BE] dark:border-[#252E3D]">
              <button
                type="button"
                onClick={() => setActiveSubTab('classroom')}
                aria-pressed={activeSubTab === 'classroom'}
                className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  activeSubTab === 'classroom'
                    ? 'bg-[#FFFDF9] dark:bg-[#1F2837] text-crimson-700 dark:text-rose-300 shadow-xs border border-[#DFD2BC] dark:border-[#344156]'
                    : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-200'
                }`}
              >
                <GraduationCap className="w-4 h-4 shrink-0" />
                <span>{ui.tabClassroom}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveSubTab('practice')}
                aria-pressed={activeSubTab === 'practice'}
                className={`min-h-[42px] px-3 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  activeSubTab === 'practice'
                    ? 'bg-crimson-600 text-white shadow-xs'
                    : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-200'
                }`}
              >
                <PenTool className="w-4 h-4 shrink-0" />
                <span>{ui.tabPractice}</span>
              </button>
            </div>
          </div>

          {/* ==========================================================
              CLASSROOM TAB
             ========================================================== */}
          {activeSubTab === 'classroom' ? (
            <div className="space-y-5">
              {/* 1. Similar Characters */}
              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 sm:p-5 space-y-4">
                <div>
                  <h3 className="hanzi-serif text-base sm:text-lg font-bold text-[#231A14] dark:text-slate-100">
                    {ui.similarCharsTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E5C4B] dark:text-slate-400 mt-0.5">
                    {ui.similarCharsDesc}
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {currentLesson.classroom.similarChars.map((sc, scIdx) => (
                    <div
                      key={scIdx}
                      className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          {sc.pair.map((ch, pIdx) => {
                            const key = `wb_sc_${currentLesson.id}_${scIdx}_${pIdx}`;
                            return (
                              <button
                                key={pIdx}
                                type="button"
                                onClick={() => onSpeak(ch, key)}
                                title={t.pronounceWord}
                                className="group flex flex-col items-center gap-1 cursor-pointer"
                              >
                                <span className="relative w-14 h-14 rounded-lg border-2 border-crimson-300/80 dark:border-rose-400/50 bg-[#FFF9EF] dark:bg-[#141A24] flex items-center justify-center hanzi text-2xl font-bold text-[#231A14] dark:text-slate-100 group-hover:border-crimson-600 transition-colors">
                                  {/* Tianzige Crosshairs */}
                                  <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-crimson-200/80 dark:border-rose-400/20"
                                  />
                                  <span
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-y-0 left-1/2 border-s border-dashed border-crimson-200/80 dark:border-rose-400/20"
                                  />
                                  <span className="relative z-10">{ch}</span>
                                </span>
                                {showPinyin && (
                                  <span className="font-mono text-xs font-semibold text-crimson-700 dark:text-rose-300">
                                    {sc.pinyins[pIdx]}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <div className="text-xs text-[#6E5C4B] dark:text-slate-300 space-y-0.5 text-end">
                          <span className="block font-semibold text-[#8E7D6A] dark:text-slate-400">
                            {ui.structureHintLabel}
                          </span>
                          <span className="hanzi font-bold text-[#231A14] dark:text-slate-100">
                            {sc.radicals}
                          </span>
                        </div>
                      </div>

                      {showMeaning && (
                        <p className="text-xs sm:text-sm text-[#4A3B2F] dark:text-slate-200 bg-[#F4EDE0]/70 dark:bg-[#141A24] rounded-lg px-3 py-2 border border-[#E7DBC5] dark:border-[#263040] leading-relaxed">
                          {sc.tip}
                        </p>
                      )}

                      <div className="space-y-2 pt-1">
                        {sc.examples.map((ex, eIdx) => (
                          <div key={eIdx} className="flex flex-wrap items-center gap-1.5">
                            <span className="hanzi font-bold text-sm text-crimson-700 dark:text-rose-300 me-1">
                              {ex.char}:
                            </span>
                            {ex.words.map((w, wIdx) => {
                              const phrase = extractChinesePhrase(w);
                              const key = `wb_scex_${currentLesson.id}_${scIdx}_${eIdx}_${wIdx}`;
                              return (
                                <button
                                  key={wIdx}
                                  type="button"
                                  onClick={() => onSpeak(phrase, key)}
                                  className={`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1.5 transition-colors cursor-pointer ${
                                    speakingKey === key
                                      ? 'bg-crimson-50 dark:bg-rose-950/50 border-crimson-500 text-crimson-800 dark:text-rose-200'
                                      : 'bg-[#FCF8F0] dark:bg-[#161B24] border-[#E2D5BE] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]'
                                  }`}
                                >
                                  <Volume2 className="w-3 h-3 text-crimson-600 dark:text-rose-300 shrink-0" />
                                  <span className="hanzi font-medium">
                                    {showMeaning ? w : phrase}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Polyphonic Characters */}
              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 sm:p-5 space-y-4">
                <div>
                  <h3 className="hanzi-serif text-base sm:text-lg font-bold text-[#231A14] dark:text-slate-100">
                    {ui.polyphonesTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E5C4B] dark:text-slate-400 mt-0.5">
                    {ui.polyphonesDesc}
                  </p>
                </div>

                <div className="space-y-3.5">
                  {currentLesson.classroom.polyphones.map((poly, pIdx) => (
                    <div
                      key={pIdx}
                      className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-4 flex flex-col md:flex-row gap-4 items-start"
                    >
                      <button
                        type="button"
                        onClick={() => onSpeak(poly.char, `wb_poly_char_${currentLesson.id}_${pIdx}`)}
                        className="relative w-16 h-16 rounded-xl border-2 border-bronze-400/80 dark:border-amber-400/50 bg-[#FFF9EF] dark:bg-[#141A24] flex items-center justify-center hanzi text-3xl font-bold text-[#231A14] dark:text-slate-100 shrink-0 cursor-pointer hover:border-crimson-600 transition-colors"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-1/2 border-t border-dashed border-bronze-300/70 dark:border-amber-400/20"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-1/2 border-s border-dashed border-bronze-300/70 dark:border-amber-400/20"
                        />
                        <span className="relative z-10">{poly.char}</span>
                      </button>

                      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
                        {poly.readings.map((r, rIdx) => {
                          const key = `wb_poly_sent_${currentLesson.id}_${pIdx}_${rIdx}`;
                          return (
                            <div
                              key={rIdx}
                              className="rounded-xl border border-[#E8DEC9] dark:border-[#273142] bg-[#FCF8F0]/90 dark:bg-[#151B25] p-3 flex flex-col justify-between gap-2.5"
                            >
                              <div className="space-y-1.5">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-sm font-bold text-crimson-700 dark:text-rose-300">
                                    {r.pinyin}
                                  </span>
                                  {showMeaning && (
                                    <span className="text-xs font-medium text-[#6E5C4B] dark:text-slate-300">
                                      {r.meaning}
                                    </span>
                                  )}
                                </div>

                                <p className="hanzi text-sm sm:text-base font-semibold text-[#231A14] dark:text-slate-100 leading-relaxed">
                                  <HighlightedChineseText
                                    text={r.sentence}
                                    active={speakingKey === key}
                                    progress={speechProgress}
                                  />
                                </p>

                                {showPinyin && (
                                  <p className="text-xs text-[#7A6856] dark:text-slate-400">
                                    {r.sentencePy}
                                  </p>
                                )}
                                {showMeaning && (
                                  <p className="text-xs text-[#5E4E40] dark:text-slate-300">
                                    {r.sentenceEn}
                                  </p>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => onSpeak(r.sentence, key)}
                                className="self-start px-2.5 py-1 rounded-lg border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#EFE6D5] dark:hover:bg-[#252E3F] text-xs font-semibold text-crimson-700 dark:text-rose-300 flex items-center gap-1.5 cursor-pointer transition-colors"
                              >
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>{ui.listenExampleBtn}</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3. Word Bank & Collocation Drill */}
              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 sm:p-5 space-y-5">
                <div>
                  <h3 className="hanzi-serif text-base sm:text-lg font-bold text-[#231A14] dark:text-slate-100">
                    {ui.wordBankTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6E5C4B] dark:text-slate-400 mt-0.5">
                    {ui.wordBankDesc}
                  </p>
                </div>

                {currentLesson.classroom.wordGroups.map((group, gIdx) => (
                  <div key={gIdx} className="space-y-3">
                    <h4 className="text-xs sm:text-sm font-bold text-crimson-700 dark:text-rose-300">
                      {group.theme}
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {group.words.map((w, wIdx) => {
                        const key = `wb_word_${currentLesson.id}_${gIdx}_${wIdx}`;
                        const isActive = speakingKey === key;
                        return (
                          <button
                            key={wIdx}
                            type="button"
                            onClick={() => onSpeak(`${w.zh}。${w.collocation}`, key)}
                            onPointerMove={handleInkCardPointerMove}
                            className={`ink-card text-start rounded-xl border p-3.5 transition-colors cursor-pointer space-y-1.5 ${
                              isActive
                                ? 'bg-crimson-50/90 dark:bg-rose-950/40 border-crimson-500 dark:border-rose-400'
                                : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#E5D8C1] dark:border-[#2A3444] hover:border-crimson-300 dark:hover:border-rose-400/50'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <span className="hanzi text-lg font-bold text-[#231A14] dark:text-slate-100">
                                  {w.zh}
                                </span>
                                {showPinyin && (
                                  <span className="ms-2 font-mono text-xs text-crimson-700 dark:text-rose-300">
                                    {w.py}
                                  </span>
                                )}
                              </div>
                              <Volume2 className="w-4 h-4 text-crimson-600 dark:text-rose-300 shrink-0 mt-0.5" />
                            </div>

                            {showMeaning && (
                              <p className="text-xs font-medium text-[#5E4E40] dark:text-slate-300">
                                {w.en}
                              </p>
                            )}

                            <p className="text-xs text-[#7A6856] dark:text-slate-400 pt-1 border-t border-[#EFE5D4] dark:border-[#252E3E] hanzi">
                              <span className="font-semibold text-[#8E7D6A] dark:text-slate-400 me-1">
                                {ui.collocationLabel}:
                              </span>
                              {w.collocation}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Interactive Collocation Drill */}
                <div className="pt-4 border-t border-[#E6DAC5] dark:border-[#263040] space-y-3">
                  <div>
                    <h4 className="hanzi-serif text-base font-bold text-[#231A14] dark:text-slate-100 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-300" />
                      <span>{ui.collocationDrillTitle}</span>
                    </h4>
                    <p className="text-xs text-[#6E5C4B] dark:text-slate-400 mt-0.5">
                      {ui.collocationDrillDesc}
                    </p>
                  </div>

                  <div className="space-y-3">
                    {currentLesson.classroom.collocationDrill.map((drill, dIdx) => {
                      const chosen = drillAnswers[dIdx];
                      const isCorrect = chosen === drill.answer;

                      return (
                        <div
                          key={dIdx}
                          className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-3.5 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="hanzi text-sm sm:text-base font-semibold text-[#231A14] dark:text-slate-100">
                              <span className="font-mono text-xs text-[#8E7D6A] dark:text-slate-400 me-2">
                                {dIdx + 1}.
                              </span>
                              {drill.sentence.replace(
                                '______',
                                chosen ? `【 ${chosen} 】` : '______'
                              )}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                onSpeak(
                                  drill.sentence.replace('______', drill.answer),
                                  `wb_drill_${currentLesson.id}_${dIdx}`
                                )
                              }
                              aria-label={t.listen}
                              className="w-7 h-7 rounded-lg border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] text-crimson-600 dark:text-rose-300 flex items-center justify-center shrink-0 cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {showMeaning && (
                            <p className="text-xs text-[#7A6856] dark:text-slate-400">{drill.en}</p>
                          )}

                          <div className="flex flex-wrap items-center gap-2">
                            {drill.options.map((opt) => {
                              const picked = chosen === opt;
                              const isRightOpt = opt === drill.answer;
                              let cls =
                                'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]';
                              if (chosen) {
                                if (isRightOpt) {
                                  cls =
                                    'bg-jade-50 dark:bg-emerald-950/60 border-jade-500 text-jade-800 dark:text-emerald-200 font-bold';
                                } else if (picked) {
                                  cls =
                                    'bg-crimson-50 dark:bg-rose-950/60 border-crimson-500 text-crimson-800 dark:text-rose-200 font-bold';
                                }
                              }
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() =>
                                    setDrillAnswers((prev) => ({ ...prev, [dIdx]: opt }))
                                  }
                                  className={`hanzi px-3 py-1.5 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {chosen && (
                            <p
                              className={`text-xs font-semibold flex items-center gap-1.5 ${
                                isCorrect
                                  ? 'text-jade-700 dark:text-emerald-300'
                                  : 'text-crimson-700 dark:text-rose-300'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>{ui.correctFeedback}</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>
                                    {ui.incorrectFeedbackPrefix} {drill.answer}
                                  </span>
                                </>
                              )}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={() => {
                    setActiveSubTab('practice');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <PenTool className="w-4 h-4" />
                  <span>{ui.goToPracticeBtn}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </motion.button>
              </div>
            </div>
          ) : (
            /* ==========================================================
               PRACTICE TAB
               ========================================================== */
            <div className="space-y-5">
              {/* 1. Listening Practice */}
              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 sm:p-5 space-y-4">
                <div className="flex items-start gap-2.5">
                  <Headphones className="w-5 h-5 text-crimson-600 dark:text-rose-300 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="hanzi-serif text-base sm:text-lg font-bold text-[#231A14] dark:text-slate-100">
                      {ui.listeningTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6E5C4B] dark:text-slate-400 mt-0.5">
                      {ui.listeningDesc}
                    </p>
                  </div>
                </div>

                <div className="space-y-3.5">
                  {currentLesson.practice.listening.map((item, idx) => {
                    const groupKey = `wb_listen_${currentLesson.id}_${idx}`;
                    const isPlaying = speakingGroupKey === groupKey;
                    const chosen = listeningAnswers[idx];
                    const showScript = Boolean(revealedScripts[idx]);
                    const isCorrect = chosen === item.answer;

                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-4 space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <span className="text-xs font-bold text-crimson-700 dark:text-rose-300">
                            {ui.questionPrefix} {idx + 1} · {item.part}
                          </span>

                          <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
                            <button
                              type="button"
                              onClick={() =>
                                onSpeakSequence(buildListeningSequence(item.script, groupKey), groupKey)
                              }
                              className={`min-h-[38px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                                isPlaying
                                  ? 'bg-crimson-600 text-white'
                                  : 'bg-crimson-50 dark:bg-rose-950/50 border border-crimson-200 dark:border-rose-500/40 text-crimson-700 dark:text-rose-200 hover:bg-crimson-100'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{ui.playTwiceBtn}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setRevealedScripts((prev) => ({
                                  ...prev,
                                  [idx]: !prev[idx],
                                }))
                              }
                              className="min-h-[38px] sm:min-h-0 px-2.5 py-1.5 rounded-lg border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] text-xs font-semibold text-[#5E4E40] dark:text-slate-300 hover:bg-[#EFE6D5] dark:hover:bg-[#242D3D] flex items-center justify-center cursor-pointer"
                            >
                              <span className="truncate">
                                {showScript ? ui.hideTranscriptBtn : ui.showTranscriptBtn}
                              </span>
                            </button>
                          </div>
                        </div>

                        {showScript && (
                          <div className="rounded-lg border border-[#E7DBC5] dark:border-[#263040] bg-[#F4EDE0]/70 dark:bg-[#141A24] p-3 text-xs sm:text-sm text-[#3A2D22] dark:text-slate-200 hanzi leading-relaxed">
                            <span className="font-bold text-[#7A6856] dark:text-slate-400 me-1.5">
                              {ui.transcriptLabel}:
                            </span>
                            {item.script}
                          </div>
                        )}

                        <p className="hanzi text-sm sm:text-base font-bold text-[#231A14] dark:text-slate-100">
                          {item.question}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          {item.options.map((opt, optIdx) => {
                            const selected = chosen === optIdx;
                            let cls =
                              'bg-[#FCF8F0] dark:bg-[#161B24] border-[#E2D5BE] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#EFE6D5] dark:hover:bg-[#242D3D]';
                            if (practiceChecked) {
                              if (optIdx === item.answer) {
                                cls =
                                  'bg-jade-50 dark:bg-emerald-950/60 border-jade-500 text-jade-800 dark:text-emerald-200 font-bold';
                              } else if (selected) {
                                cls =
                                  'bg-crimson-50 dark:bg-rose-950/60 border-crimson-500 text-crimson-800 dark:text-rose-200 font-bold';
                              }
                            } else if (selected) {
                              cls =
                                'bg-crimson-600 border-crimson-600 text-white font-bold shadow-xs';
                            }

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                onClick={() =>
                                  setListeningAnswers((prev) => ({ ...prev, [idx]: optIdx }))
                                }
                                className={`hanzi text-start px-3 py-2 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {practiceChecked && (
                          <p
                            className={`text-xs font-semibold flex items-center gap-1.5 ${
                              isCorrect
                                ? 'text-jade-700 dark:text-emerald-300'
                                : 'text-crimson-700 dark:text-rose-300'
                            }`}
                          >
                            {isCorrect ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>{ui.correctFeedback}</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="w-3.5 h-3.5" />
                                <span>
                                  {ui.incorrectFeedbackPrefix} {item.options[item.answer]}
                                </span>
                              </>
                            )}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 2. Reading Practice */}
              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 sm:p-5 space-y-5">
                <div className="flex items-start gap-2.5">
                  <FileText className="w-5 h-5 text-jade-600 dark:text-emerald-300 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="hanzi-serif text-base sm:text-lg font-bold text-[#231A14] dark:text-slate-100">
                      {ui.readingTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6E5C4B] dark:text-slate-400 mt-0.5">
                      {ui.readingDesc}
                    </p>
                  </div>
                </div>

                {/* Part I: Sentence Matching (11-15) */}
                <div className="space-y-3">
                  <h4 className="text-xs sm:text-sm font-bold text-[#231A14] dark:text-slate-100">
                    {ui.readingPart1Title}
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-3">
                    {currentLesson.practice.readingPart1.options.map((opt) => (
                      <div
                        key={opt.key}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#3A2D22] dark:text-slate-200"
                      >
                        <span className="font-mono font-bold text-crimson-700 dark:text-rose-300 shrink-0">
                          {opt.key}.
                        </span>
                        <span className="hanzi leading-relaxed">{opt.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    {currentLesson.practice.readingPart1.items.map((item) => {
                      const chosen = reading1Answers[item.id] ?? '';
                      const isCorrect =
                        chosen.toUpperCase() === item.answer.toUpperCase();
                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                        >
                          <p className="hanzi text-xs sm:text-sm font-medium text-[#231A14] dark:text-slate-100 flex-1">
                            <span className="font-mono font-bold text-[#8E7D6A] dark:text-slate-400 me-2">
                              {item.id}.
                            </span>
                            {item.prompt}
                          </p>

                          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                            <div className="grid grid-cols-6 sm:flex items-center gap-1.5 flex-1 sm:flex-initial">
                              {currentLesson.practice.readingPart1.options.map((opt) => {
                                const active = chosen === opt.key;
                                let cls =
                                  'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EFE6D5]';
                                if (practiceChecked) {
                                  if (opt.key === item.answer) {
                                    cls =
                                      'bg-jade-600 border-jade-600 text-white font-bold';
                                  } else if (active) {
                                    cls =
                                      'bg-crimson-600 border-crimson-600 text-white font-bold';
                                  }
                                } else if (active) {
                                  cls =
                                    'bg-crimson-600 border-crimson-600 text-white font-bold';
                                }
                                return (
                                  <button
                                    key={opt.key}
                                    type="button"
                                    onClick={() =>
                                      setReading1Answers((prev) => ({
                                        ...prev,
                                        [item.id]: opt.key,
                                      }))
                                    }
                                    className={`w-full sm:w-8 h-9 sm:h-8 rounded-lg border font-mono text-xs font-bold flex items-center justify-center transition-colors cursor-pointer ${cls}`}
                                  >
                                    {opt.key}
                                  </button>
                                );
                              })}
                            </div>
                            {practiceChecked && (
                              <span
                                className={`font-mono text-xs font-bold shrink-0 ${
                                  isCorrect
                                    ? 'text-jade-700 dark:text-emerald-300'
                                    : 'text-crimson-700 dark:text-rose-300'
                                }`}
                              >
                                {isCorrect ? '✓' : item.answer}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Part II: Word Bank Cloze (16-20) */}
                <div className="pt-4 border-t border-[#E6DAC5] dark:border-[#263040] space-y-3">
                  <h4 className="text-xs sm:text-sm font-bold text-[#231A14] dark:text-slate-100">
                    {ui.readingPart2Title}
                  </h4>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                    {currentLesson.practice.readingPart2.wordBank.map((wb) => (
                      <button
                        key={wb.key}
                        type="button"
                        onClick={() =>
                          onSpeak(wb.word, `wb_r2_bank_${currentLesson.id}_${wb.key}`)
                        }
                        className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#EFE6D5] dark:hover:bg-[#242D3D] p-2.5 text-start transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-mono text-xs font-bold text-crimson-700 dark:text-rose-300">
                            {wb.key}
                          </span>
                          <Volume2 className="w-3 h-3 text-[#8E7D6A] dark:text-slate-400" />
                        </div>
                        <p className="hanzi text-sm font-bold text-[#231A14] dark:text-slate-100 mt-0.5">
                          {wb.word}
                        </p>
                        {showPinyin && (
                          <p className="font-mono text-[11px] text-[#7A6856] dark:text-slate-400">
                            {wb.py}
                          </p>
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    {currentLesson.practice.readingPart2.items.map((item) => {
                      const chosenKey = reading2Answers[item.id] ?? '';
                      const chosenWord = currentLesson.practice.readingPart2.wordBank.find(
                        (w) => w.key === chosenKey
                      )?.word;
                      const isCorrect =
                        chosenKey.toUpperCase() === item.answer.toUpperCase();

                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                        >
                          <p className="hanzi text-xs sm:text-sm font-medium text-[#231A14] dark:text-slate-100 flex-1">
                            <span className="font-mono font-bold text-[#8E7D6A] dark:text-slate-400 me-2">
                              {item.id}.
                            </span>
                            {item.before}
                            <span className="mx-1 px-2 py-0.5 rounded bg-[#F4EDE0] dark:bg-[#141A24] border border-[#DFD2BC] dark:border-[#2B3544] font-bold text-crimson-700 dark:text-rose-300">
                              {chosenWord || '____'}
                            </span>
                            {item.after}
                          </p>

                          <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                            <div className="grid grid-cols-6 sm:flex items-center gap-1.5 flex-1 sm:flex-initial">
                              {currentLesson.practice.readingPart2.wordBank.map((wb) => {
                                const active = chosenKey === wb.key;
                                let cls =
                                  'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EFE6D5]';
                                if (practiceChecked) {
                                  if (wb.key === item.answer) {
                                    cls =
                                      'bg-jade-600 border-jade-600 text-white font-bold';
                                  } else if (active) {
                                    cls =
                                      'bg-crimson-600 border-crimson-600 text-white font-bold';
                                  }
                                } else if (active) {
                                  cls =
                                    'bg-crimson-600 border-crimson-600 text-white font-bold';
                                }
                                return (
                                  <button
                                    key={wb.key}
                                    type="button"
                                    onClick={() =>
                                      setReading2Answers((prev) => ({
                                        ...prev,
                                        [item.id]: wb.key,
                                      }))
                                    }
                                    className={`w-full sm:w-8 h-9 sm:h-8 rounded-lg border font-mono text-xs font-bold flex items-center justify-center transition-colors cursor-pointer ${cls}`}
                                  >
                                    {wb.key}
                                  </button>
                                );
                              })}
                            </div>
                            {practiceChecked && (
                              <span
                                className={`font-mono text-xs font-bold shrink-0 ${
                                  isCorrect
                                    ? 'text-jade-700 dark:text-emerald-300'
                                    : 'text-crimson-700 dark:text-rose-300'
                                }`}
                              >
                                {isCorrect ? '✓' : item.answer}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Part III: Short Passage Comprehension */}
                <div className="pt-4 border-t border-[#E6DAC5] dark:border-[#263040] space-y-3">
                  <h4 className="text-xs sm:text-sm font-bold text-[#231A14] dark:text-slate-100">
                    {ui.readingPart3Title}
                  </h4>

                  <div className="space-y-3">
                    {currentLesson.practice.readingPart3.map((item) => {
                      const chosen = reading3Answers[item.id];
                      const isCorrect = chosen === item.answer;
                      const key = `wb_r3_${currentLesson.id}_${item.id}`;

                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="hanzi text-sm sm:text-base text-[#231A14] dark:text-slate-100 leading-relaxed flex-1">
                              <span className="font-mono text-xs font-bold text-[#8E7D6A] dark:text-slate-400 me-2">
                                {item.id}.
                              </span>
                              <HighlightedChineseText
                                text={item.passage}
                                active={speakingKey === key}
                                progress={speechProgress}
                              />
                            </p>
                            <button
                              type="button"
                              onClick={() => onSpeak(item.passage, key)}
                              aria-label={t.listen}
                              className="w-8 h-8 rounded-lg border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] text-crimson-600 dark:text-rose-300 flex items-center justify-center shrink-0 cursor-pointer"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>

                          <p className="hanzi text-xs sm:text-sm font-bold text-[#3A2D22] dark:text-slate-200">
                            {item.question}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {item.options.map((opt, oIdx) => {
                              const active = chosen === oIdx;
                              let cls =
                                'bg-[#FCF8F0] dark:bg-[#161B24] border-[#E2D5BE] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#EFE6D5]';
                              if (practiceChecked) {
                                if (oIdx === item.answer) {
                                  cls =
                                    'bg-jade-50 dark:bg-emerald-950/60 border-jade-500 text-jade-800 dark:text-emerald-200 font-bold';
                                } else if (active) {
                                  cls =
                                    'bg-crimson-50 dark:bg-rose-950/60 border-crimson-500 text-crimson-800 dark:text-rose-200 font-bold';
                                }
                              } else if (active) {
                                cls =
                                  'bg-crimson-600 border-crimson-600 text-white font-bold shadow-xs';
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() =>
                                    setReading3Answers((prev) => ({
                                      ...prev,
                                      [item.id]: oIdx,
                                    }))
                                  }
                                  className={`hanzi text-start px-3 py-2 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {practiceChecked && (
                            <p
                              className={`text-xs font-semibold flex items-center gap-1.5 ${
                                isCorrect
                                  ? 'text-jade-700 dark:text-emerald-300'
                                  : 'text-crimson-700 dark:text-rose-300'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>{ui.correctFeedback}</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>
                                    {ui.incorrectFeedbackPrefix} {item.options[item.answer]}
                                  </span>
                                </>
                              )}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* 3. New HSK 3.0 Writing Practice */}
              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 sm:p-5 space-y-5">
                <div className="flex items-start gap-2.5">
                  <PenTool className="w-5 h-5 text-bronze-600 dark:text-amber-300 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="hanzi-serif text-base sm:text-lg font-bold text-[#231A14] dark:text-slate-100">
                      {ui.writingTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6E5C4B] dark:text-slate-400 mt-0.5">
                      {ui.writingDesc}
                    </p>
                  </div>
                </div>

                {/* Part I: Pinyin to Hanzi (25-27) */}
                <div className="space-y-3">
                  <h4 className="text-xs sm:text-sm font-bold text-[#231A14] dark:text-slate-100">
                    {ui.writingPart1Title}
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {currentLesson.practice.writingPart1.map((item) => {
                      const val = writing1Inputs[item.id] ?? '';
                      const isRevealed = Boolean(writing1Revealed[item.id]);
                      const isCorrect = val.trim() === item.answer.trim();

                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-3.5 flex flex-col justify-between gap-3"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2 text-xs">
                              <span className="font-mono font-bold text-[#8E7D6A] dark:text-slate-400">
                                {item.id}.
                              </span>
                              <span className="font-mono font-bold text-crimson-700 dark:text-rose-300">
                                {item.pinyin}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 hanzi text-base font-semibold text-[#231A14] dark:text-slate-100">
                              <span>{item.contextBefore}</span>
                              <input
                                type="text"
                                value={val}
                                onChange={(e) =>
                                  setWriting1Inputs((prev) => ({
                                    ...prev,
                                    [item.id]: e.target.value,
                                  }))
                                }
                                maxLength={4}
                                placeholder={ui.hanziInputPlaceholder}
                                aria-label={`${item.id} ${item.pinyin}`}
                                className={`w-14 h-12 text-center hanzi text-xl font-bold rounded-lg border-2 bg-[#FFF9EF] dark:bg-[#141A24] text-[#231A14] dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-crimson-500 ${
                                  practiceChecked
                                    ? isCorrect
                                      ? 'border-jade-500'
                                      : 'border-crimson-500'
                                    : 'border-crimson-300/80 dark:border-rose-400/50'
                                }`}
                              />
                              <span>{item.contextAfter}</span>
                            </div>

                            {showMeaning && (
                              <p className="text-xs text-[#7A6856] dark:text-slate-400">
                                {item.hint}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#EFE5D4] dark:border-[#252E3E]">
                            <button
                              type="button"
                              onClick={() =>
                                setWriting1Revealed((prev) => ({
                                  ...prev,
                                  [item.id]: !prev[item.id],
                                }))
                              }
                              className="text-xs font-semibold text-crimson-700 dark:text-rose-300 hover:underline cursor-pointer"
                            >
                              {ui.showAnswerBtn}
                            </button>

                            {(isRevealed || practiceChecked) && (
                              <span
                                className={`hanzi text-sm font-bold ${
                                  practiceChecked && isCorrect
                                    ? 'text-jade-700 dark:text-emerald-300'
                                    : 'text-[#231A14] dark:text-slate-100'
                                }`}
                              >
                                {item.answer}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Part II: Scenario Sentence Writing (28-30) */}
                <div className="pt-4 border-t border-[#E6DAC5] dark:border-[#263040] space-y-3">
                  <h4 className="text-xs sm:text-sm font-bold text-[#231A14] dark:text-slate-100">
                    {ui.writingPart2Title}
                  </h4>

                  <div className="space-y-3">
                    {currentLesson.practice.writingPart2.map((item) => {
                      const val = writing2Inputs[item.id] ?? '';
                      const isRevealed = Boolean(writing2Revealed[item.id]);
                      const sampleKey = `wb_w2_sample_${currentLesson.id}_${item.id}`;

                      return (
                        <div
                          key={item.id}
                          className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#FFFDF9] dark:bg-[#1C2330] p-4 space-y-2.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-mono font-bold text-[#8E7D6A] dark:text-slate-400">
                              {item.id}. · {ui.keywordLabel}:{' '}
                              <span className="hanzi text-sm font-bold text-crimson-700 dark:text-rose-300">
                                {item.keyword}
                              </span>
                            </span>

                            <button
                              type="button"
                              onClick={() =>
                                setWriting2Revealed((prev) => ({
                                  ...prev,
                                  [item.id]: !prev[item.id],
                                }))
                              }
                              className="text-xs font-semibold text-crimson-700 dark:text-rose-300 hover:underline flex items-center gap-1 cursor-pointer"
                            >
                              <HelpCircle className="w-3.5 h-3.5" />
                              <span>{isRevealed ? ui.hideSampleBtn : ui.showSampleBtn}</span>
                            </button>
                          </div>

                          <p className="hanzi text-xs sm:text-sm text-[#4A3B2F] dark:text-slate-300">
                            <span className="font-semibold text-[#7A6856] dark:text-slate-400 me-1.5">
                              {ui.scenarioLabel}:
                            </span>
                            {item.scenario}
                          </p>

                          <textarea
                            rows={2}
                            value={val}
                            onChange={(e) =>
                              setWriting2Inputs((prev) => ({
                                ...prev,
                                [item.id]: e.target.value,
                              }))
                            }
                            placeholder={ui.sentenceInputPlaceholder}
                            className="w-full rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#141A24] px-3 py-2 text-xs sm:text-sm hanzi text-[#231A14] dark:text-slate-100 placeholder:text-[#9B8976] dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-crimson-500"
                          />

                          {isRevealed && (
                            <div className="rounded-lg border border-[#E7DBC5] dark:border-[#263040] bg-[#F4EDE0]/75 dark:bg-[#141A24] p-3 space-y-1.5 text-xs sm:text-sm">
                              <div className="flex items-start justify-between gap-2">
                                <p className="hanzi font-semibold text-[#231A14] dark:text-slate-100">
                                  <span className="font-bold text-jade-700 dark:text-emerald-300 me-1.5">
                                    {ui.sampleLabel}:
                                  </span>
                                  {item.sample}
                                </p>
                                <button
                                  type="button"
                                  onClick={() => onSpeak(item.sample, sampleKey)}
                                  aria-label={t.listen}
                                  className="w-7 h-7 rounded-lg border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] text-crimson-600 dark:text-rose-300 flex items-center justify-center shrink-0 cursor-pointer"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <p className="text-xs text-[#6E5C4B] dark:text-slate-400">
                                <span className="font-semibold me-1">{ui.grammarTipLabel}:</span>
                                {item.tip}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Submit & Score Summary Banner */}
              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-slate-200">
                  {lastResult ? (
                    <span
                      className={
                        lastResult.pct >= 60
                          ? 'text-jade-700 dark:text-emerald-300'
                          : 'text-crimson-700 dark:text-rose-300'
                      }
                    >
                      {formatTemplate(ui.scoreResultToast, {
                        lesson: currentLesson.id,
                        pct: lastResult.pct,
                        correct: lastResult.correct,
                        total: lastResult.total,
                      })}
                    </span>
                  ) : (
                    <span>{ui.writingDesc}</span>
                  )}
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  onClick={handleGradeAndSave}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-jade-600 hover:bg-jade-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer shrink-0"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{ui.submitScoreBtn}</span>
                </motion.button>
              </div>
            </div>
          )}

          {/* Bottom Prev / Next Lesson Navigation */}
          <nav
            aria-label={t.lessonFooterIndicator}
            className="pt-2 flex items-center justify-between gap-2 sm:gap-3 border-t border-[#DFD2BC]/80 dark:border-[#2B3544]"
          >
            <button
              type="button"
              disabled={currentLesson.id <= 1}
              onClick={() => handleOpenLesson(currentLesson.id - 1, activeSubTab)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] hover:bg-[#EFE6D5] dark:hover:bg-[#232B38] text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
              <span>{t.prevLesson}</span>
            </button>

            <span className="font-mono text-xs font-semibold tabular-nums text-[#7A6856] dark:text-slate-400">
              {formatTemplate(t.lessonFooterIndicator, {
                current: currentLesson.id,
                total: HSK3_WORKBOOK_LESSONS.length,
              })}
            </span>

            <button
              type="button"
              disabled={currentLesson.id >= HSK3_WORKBOOK_LESSONS.length}
              onClick={() => handleOpenLesson(currentLesson.id + 1, activeSubTab)}
              className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] hover:bg-[#EFE6D5] dark:hover:bg-[#232B38] text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <span>{t.nextLesson}</span>
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </nav>
        </section>
      )}
        </>
      )}
    </div>
  );
};
