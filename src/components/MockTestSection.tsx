import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  Flame,
  Headphones,
  Layers,
  Loader2,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { MOCK_TEST_PAPERS } from '../data/mockTests';
import { useI18n } from '../hooks/useI18n';
import { useMockAudio } from '../hooks/useMockAudio';
import { SPEECH_SPEED_OPTIONS, type SpeechSpeed } from '../hooks/useSpeech';
import { formatTemplate } from '../i18n/translations';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import { HighlightedChineseText } from './HighlightedChineseText';
import type {
  CourseId,
  MockAudioScript,
  MockDifficulty,
  MockExamBestRecord,
  MockPaper,
  MockQuestion,
  MockSectionId,
} from '../types/hsk';

const MOCK_SCORES_STORAGE_KEY = 'hsk3_mock_best_scores_v1';

function buildVoiceCheckScript(course: CourseId): MockAudioScript {
  const isHsk4 = course === 'hsk4';
  return {
    mode: 'single',
    voice: 'female',
    style: `Friendly, clear ${isHsk4 ? 'HSK 4' : 'HSK 3'} exam announcer welcoming candidates in natural Mandarin`,
    lines: [
      {
        speaker: 'female',
        label: '女',
        cn: isHsk4
          ? '大家好！欢迎参加 HSK 四级全真模拟考试。现在是试音时间，请确认您能清楚地听到声音。'
          : '大家好！欢迎参加 HSK 三级模拟考试。现在是试音时间，请确认您能清楚地听到声音。',
        py: isHsk4
          ? 'Dàjiā hǎo! Huānyíng cānjiā HSK sì jí quánzhēn mónǐ kǎoshì. Xiànzài shì shìyīn shíjiān.'
          : 'Dàjiā hǎo! Huānyíng cānjiā HSK sān jí mónǐ kǎoshì. Xiànzài shì shìyīn shíjiān.',
      },
    ],
  };
}

function loadBestScores(): Record<string, MockExamBestRecord> {
  try {
    const raw = localStorage.getItem(MOCK_SCORES_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, MockExamBestRecord>) : {};
  } catch {
    return {};
  }
}

function saveBestScores(scores: Record<string, MockExamBestRecord>): void {
  try {
    localStorage.setItem(MOCK_SCORES_STORAGE_KEY, JSON.stringify(scores));
  } catch {
    // Ignore storage failures
  }
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function normalizeWritingAnswer(value: string): string {
  return value.replace(/[\s。？！，、：“”""''（）()]/g, '').trim();
}

function isQuestionCorrect(q: MockQuestion, rawAnswer: string | undefined): boolean {
  if (!rawAnswer) return false;
  if (q.section === 'writing') {
    return normalizeWritingAnswer(rawAnswer) === normalizeWritingAnswer(q.correctAnswer);
  }
  return rawAnswer === q.correctAnswer;
}

interface MockTestSectionProps {
  activeCourse?: CourseId;
  onExitToStudy?: () => void;
  onOpenPreTestReview?: (course: CourseId) => void;
  onOpenFastTrack?: (course: CourseId) => void;
  onVoicePlayingChange?: (playing: boolean) => void;
  speechRate?: SpeechSpeed;
  onChangeSpeechRate?: (rate: SpeechSpeed) => void;
}

export const MockTestSection: React.FC<MockTestSectionProps> = ({
  activeCourse = 'hsk3',
  onOpenPreTestReview,
  onOpenFastTrack,
  onVoicePlayingChange,
  speechRate = 0.9,
  onChangeSpeechRate,
}) => {
  const { locale, localeConfig, t } = useI18n();
  const mockAudio = useMockAudio(speechRate);

  const [phase, setPhase] = useState<'lobby' | 'active' | 'review'>('lobby');
  const [courseFilter, setCourseFilter] = useState<CourseId>(activeCourse);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | MockDifficulty>('all');
  const [selectedPaperId, setSelectedPaperId] = useState<MockPaper['id']>(
    activeCourse === 'hsk4' ? 'hsk4-normal' : 'hsk3-full'
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [tileSelections, setTileSelections] = useState<Record<string, number[]>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(40 * 60);
  const [timeSpentSeconds, setTimeSpentSeconds] = useState<number>(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | MockSectionId>('all');
  const [bestScores, setBestScores] = useState<Record<string, MockExamBestRecord>>(() =>
    loadBestScores()
  );

  // Sync lobby course filter with global active course when entering or switching while in lobby
  useEffect(() => {
    if (phase === 'lobby') {
      setCourseFilter(activeCourse);
    }
  }, [activeCourse, phase]);

  // Notify parent when Gemini AI Voice is speaking so BGM ducks smoothly
  useEffect(() => {
    onVoicePlayingChange?.(Boolean(mockAudio.activeAudioKey));
    return () => {
      onVoicePlayingChange?.(false);
    };
  }, [mockAudio.activeAudioKey, onVoicePlayingChange]);

  const filteredLobbyPapers = useMemo(
    () =>
      MOCK_TEST_PAPERS.filter((paper) => {
        if (paper.course !== courseFilter) return false;
        if (difficultyFilter !== 'all' && paper.difficulty !== difficultyFilter) return false;
        return true;
      }),
    [courseFilter, difficultyFilter]
  );

  const selectedPaper = useMemo(
    () => MOCK_TEST_PAPERS.find((p) => p.id === selectedPaperId) ?? MOCK_TEST_PAPERS[0],
    [selectedPaperId]
  );

  const currentQuestion = selectedPaper.questions[currentIndex] ?? selectedPaper.questions[0];

  const stopAudioRef = useRef(mockAudio.stopAudio);
  stopAudioRef.current = mockAudio.stopAudio;

  // Stop any AI audio when navigating away from MockTestSection
  useEffect(() => {
    return () => {
      stopAudioRef.current();
    };
  }, []);

  const sectionTotals = useMemo(() => {
    const counts: Record<MockSectionId, { total: number; answered: number; firstIndex: number }> = {
      listening: { total: 0, answered: 0, firstIndex: -1 },
      reading: { total: 0, answered: 0, firstIndex: -1 },
      writing: { total: 0, answered: 0, firstIndex: -1 },
    };

    selectedPaper.questions.forEach((q, idx) => {
      const bucket = counts[q.section];
      if (bucket.firstIndex === -1) bucket.firstIndex = idx;
      bucket.total += 1;
      const ans = answers[q.id];
      if (ans && ans.trim().length > 0) {
        bucket.answered += 1;
      }
    });

    return counts;
  }, [answers, selectedPaper.questions]);

  const totalAnswered = useMemo(
    () =>
      selectedPaper.questions.filter((q) => (answers[q.id] ?? '').trim().length > 0).length,
    [answers, selectedPaper.questions]
  );

  const computeScoreBreakdown = useCallback(
    (paper: MockPaper, currentAnswers: Record<string, string>) => {
      const sections: Record<MockSectionId, { correct: number; total: number }> = {
        listening: { correct: 0, total: 0 },
        reading: { correct: 0, total: 0 },
        writing: { correct: 0, total: 0 },
      };

      for (const q of paper.questions) {
        sections[q.section].total += 1;
        if (isQuestionCorrect(q, currentAnswers[q.id])) {
          sections[q.section].correct += 1;
        }
      }

      const listeningScore =
        sections.listening.total > 0
          ? Math.round((sections.listening.correct / sections.listening.total) * 100)
          : 0;
      const readingScore =
        sections.reading.total > 0
          ? Math.round((sections.reading.correct / sections.reading.total) * 100)
          : 0;
      const writingScore =
        sections.writing.total > 0
          ? Math.round((sections.writing.correct / sections.writing.total) * 100)
          : 0;

      return {
        listeningScore,
        readingScore,
        writingScore,
        totalScore: listeningScore + readingScore + writingScore,
        sections,
      };
    },
    []
  );

  const handleSubmitExam = useCallback(() => {
    mockAudio.stopAudio();
    const totalSeconds = selectedPaper.durationMinutes * 60;
    const spent = Math.max(1, totalSeconds - secondsLeft);
    setTimeSpentSeconds(spent);

    const report = computeScoreBreakdown(selectedPaper, answers);
    setBestScores((prev) => {
      const existing = prev[selectedPaper.id];
      if (!existing || report.totalScore >= existing.bestScore) {
        const next = {
          ...prev,
          [selectedPaper.id]: {
            bestScore: report.totalScore,
            listeningScore: report.listeningScore,
            readingScore: report.readingScore,
            writingScore: report.writingScore,
            dateIso: new Date().toISOString(),
          },
        };
        saveBestScores(next);
        return next;
      }
      return prev;
    });

    setReviewFilter('all');
    setPhase('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [answers, computeScoreBreakdown, mockAudio, secondsLeft, selectedPaper]);

  useEffect(() => {
    if (phase !== 'active') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'active' && secondsLeft === 0) {
      handleSubmitExam();
    }
  }, [handleSubmitExam, phase, secondsLeft]);

  const startExam = (paper: MockPaper) => {
    mockAudio.stopAudio();
    mockAudio.resetPlayCounts();
    setSelectedPaperId(paper.id);
    setCurrentIndex(0);
    setAnswers({});
    setTileSelections({});
    setFlaggedIds({});
    setSecondsLeft(paper.durationMinutes * 60);
    setTimeSpentSeconds(0);
    setPhase('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLobby = () => {
    mockAudio.stopAudio();
    setPhase('lobby');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectQuestion = (idx: number) => {
    mockAudio.stopAudio();
    setCurrentIndex(idx);
  };

  const toggleFlagQuestion = (qId: string) => {
    setFlaggedIds((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
  };

  const handleWritingTileTap = (qId: string, tiles: string[], tileIndex: number) => {
    const current = tileSelections[qId] ?? [];
    if (current.includes(tileIndex)) return;
    const nextIndexes = [...current, tileIndex];
    setTileSelections((prev) => ({ ...prev, [qId]: nextIndexes }));
    setAnswers((prev) => ({
      ...prev,
      [qId]: nextIndexes.map((idx) => tiles[idx]).join(''),
    }));
  };

  const handleRemoveWritingTile = (qId: string, tiles: string[], tileIndex: number) => {
    const current = tileSelections[qId] ?? [];
    const nextIndexes = current.filter((i) => i !== tileIndex);
    setTileSelections((prev) => ({ ...prev, [qId]: nextIndexes }));
    setAnswers((prev) => ({
      ...prev,
      [qId]: nextIndexes.map((idx) => tiles[idx]).join(''),
    }));
  };

  const handleClearWritingTiles = (qId: string) => {
    setTileSelections((prev) => ({ ...prev, [qId]: [] }));
    setAnswers((prev) => ({ ...prev, [qId]: '' }));
  };

  const getPartInstruction = (q: MockQuestion): string => {
    if (q.section === 'listening') {
      if (q.part === 1) return t.mockListeningPart1Desc;
      if (q.part === 2) return t.mockListeningPart2Desc;
      return t.mockListeningPart3Desc;
    }
    if (q.section === 'reading') {
      if (q.part === 1) return t.mockReadingPart1Desc;
      if (q.part === 2) return t.mockReadingPart2Desc;
      return t.mockReadingPart3Desc;
    }
    return q.part === 1 ? t.mockWritingPart1Desc : t.mockWritingPart2Desc;
  };

  // ==================== PHASE 1: LOBBY ====================
  if (phase === 'lobby') {
    const isVoiceCheckLoading = mockAudio.loadingAudioKey === 'voice_check';
    const isVoiceCheckPlaying = mockAudio.activeAudioKey === 'voice_check';
    const activeLevelNumber = courseFilter === 'hsk4' ? '4' : '3';
    const voiceCheckScript = buildVoiceCheckScript(courseFilter);

    return (
      <div className="space-y-6">
        <section
          onPointerMove={handleInkCardPointerMove}
          className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-7 shadow-xs backdrop-blur-xs space-y-5"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-crimson-600 dark:text-rose-300">
                <Headphones className="w-4 h-4" />
                <span>{t.mockVoiceBadge}</span>
              </div>
              <h1
                className="hanzi-serif text-2xl sm:text-3xl font-bold text-[#231A14] dark:text-slate-100 tracking-tight"
                dir={localeConfig.dir}
              >
                {formatTemplate(t.mockTitle, { level: activeLevelNumber })}
              </h1>
              <p
                className="text-sm sm:text-base text-[#5E4E40] dark:text-slate-300 leading-relaxed"
                dir={localeConfig.dir}
              >
                {formatTemplate(t.mockSubtitle, { level: activeLevelNumber })}
              </p>
              {(onOpenPreTestReview || onOpenFastTrack) && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {onOpenPreTestReview && (
                    <button
                      type="button"
                      onClick={() => onOpenPreTestReview(courseFilter)}
                      className="px-3.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D] text-xs font-bold text-[#231A14] dark:text-slate-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5 text-crimson-600 dark:text-rose-300" />
                      <span>{t.navPreTestReview}</span>
                    </button>
                  )}
                  {onOpenFastTrack && (
                    <button
                      type="button"
                      onClick={() => onOpenFastTrack(courseFilter)}
                      className="px-3.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D] text-xs font-bold text-[#231A14] dark:text-slate-100 inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300" />
                      <span>{t.navFastTrack}</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="lg:w-80 shrink-0 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0]/85 dark:bg-[#1C2330] p-4 space-y-3">
              <div className="flex items-start gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-crimson-600 text-white flex items-center justify-center shrink-0">
                  <Volume2 className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-xs font-bold text-[#231A14] dark:text-slate-100" dir={localeConfig.dir}>
                    {t.mockAudioCheckTitle}
                  </h2>
                  <p className="text-xs text-[#7A6856] dark:text-slate-400 mt-0.5 leading-snug" dir={localeConfig.dir}>
                    {t.mockAudioCheckDesc}
                  </p>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.96 }}
                type="button"
                disabled={isVoiceCheckLoading}
                onClick={() =>
                  isVoiceCheckPlaying
                    ? mockAudio.stopAudio()
                    : void mockAudio.playScript('voice_check', voiceCheckScript, 0)
                }
                className={`w-full h-9.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 ${
                  isVoiceCheckPlaying
                    ? 'bg-[#2C2118] dark:bg-crimson-600 text-[#FFFDF9] dark:text-white'
                    : 'bg-[#FFFDF9] dark:bg-[#161B24] border border-[#CBBBA0] dark:border-[#364357] text-[#231A14] dark:text-slate-100 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]'
                }`}
              >
                {isVoiceCheckLoading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Play className="w-3.5 h-3.5" />
                )}
                <span>
                  {isVoiceCheckLoading
                    ? t.mockLoadingAudio
                    : isVoiceCheckPlaying
                    ? t.mockAudioCheckPlaying
                    : t.mockAudioCheckButton}
                </span>
              </motion.button>

              {onChangeSpeechRate && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] font-semibold text-[#6E5C4B] dark:text-slate-300">
                    {t.speechSpeedLabel}:
                  </span>
                  <div className="inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-0.5 rounded-lg border border-[#E2D5BE] dark:border-[#252E3D]">
                    {SPEECH_SPEED_OPTIONS.map((rate) => (
                      <button
                        key={rate}
                        type="button"
                        onClick={() => onChangeSpeechRate(rate)}
                        className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] font-bold tabular-nums transition-colors cursor-pointer ${
                          speechRate === rate
                            ? 'bg-crimson-600 text-white'
                            : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/75 dark:hover:bg-[#1E2634]'
                        }`}
                      >
                        {rate === 1.0 ? '1.0x' : `${rate}x`}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {mockAudio.errorAudioKey === 'voice_check' && mockAudio.errorMessage && (
                <p className="text-[11px] text-crimson-700 dark:text-rose-300 font-medium leading-snug">
                  {mockAudio.errorMessage}
                </p>
              )}
            </div>
          </div>

          {/* Course Level (HSK 3 / HSK 4) & Difficulty Mode (Normal / Hard) Bar */}
          <div className="pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D] flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
              {(
                [
                  { id: 'hsk3' as CourseId, label: t.courseHsk3Short },
                  { id: 'hsk4' as CourseId, label: t.courseHsk4Short },
                ] as const
              ).map((item) => {
                const active = courseFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      mockAudio.stopAudio();
                      setCourseFilter(item.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-crimson-600 text-white shadow-xs'
                        : 'text-[#5E4E40] dark:text-slate-300 hover:text-[#231A14] dark:hover:text-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
              {(
                [
                  { id: 'all' as const, label: t.mockDifficultyAll },
                  { id: 'normal' as const, label: t.mockDifficultyNormal },
                  { id: 'hard' as const, label: t.mockDifficultyHard },
                ] as const
              ).map((mode) => {
                const active = difficultyFilter === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setDifficultyFilter(mode.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                      active
                        ? mode.id === 'hard'
                          ? 'bg-[#2C2118] dark:bg-amber-600 text-[#FFFDF9] dark:text-white shadow-xs'
                          : 'bg-[#FFFDF9] dark:bg-[#273244] text-[#231A14] dark:text-slate-100 shadow-xs'
                        : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-100'
                    }`}
                  >
                    {mode.id === 'hard' && <Flame className="w-3.5 h-3.5 text-amber-500 dark:text-amber-300" />}
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLobbyPapers.map((paper) => {
            const best = bestScores[paper.id];
            const listeningCount = paper.questions.filter((q) => q.section === 'listening').length;
            const readingCount = paper.questions.filter((q) => q.section === 'reading').length;
            const writingCount = paper.questions.filter((q) => q.section === 'writing').length;
            const isHard = paper.difficulty === 'hard';
            const levelTag = paper.course === 'hsk4' ? 'HSK 4' : 'HSK 3';

            return (
              <motion.article
                whileHover={{ y: -2 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                key={paper.id}
                onPointerMove={handleInkCardPointerMove}
                className={`ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border p-5 sm:p-6 shadow-xs flex flex-col justify-between gap-5 transition-colors backdrop-blur-xs ${
                  isHard
                    ? 'border-amber-500/55 dark:border-amber-500/45 hover:border-amber-600 dark:hover:border-amber-400'
                    : 'border-[#DFD2BC] dark:border-[#2B3544] hover:border-bronze-400 dark:hover:border-slate-500'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#7A6856] dark:text-slate-400">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono tabular-nums text-crimson-600 dark:text-rose-300 font-bold">
                        {levelTag} · L{paper.lessonRange}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[11px] font-bold inline-flex items-center gap-1 border ${
                          isHard
                            ? 'bg-amber-100/90 dark:bg-amber-950/60 border-amber-400/70 dark:border-amber-500/50 text-amber-900 dark:text-amber-300'
                            : 'bg-jade-50 dark:bg-emerald-950/50 border-jade-500/40 dark:border-emerald-500/40 text-jade-700 dark:text-emerald-300'
                        }`}
                      >
                        {isHard && <Flame className="w-3 h-3" />}
                        {isHard ? t.mockDifficultyHard : t.mockDifficultyNormal}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono tabular-nums text-[11px]">
                      <span>{paper.maxAudioPlays === 1 ? t.mockAudioRuleOnce : t.mockAudioRuleTwice}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {formatTemplate(t.mockPaperDuration, { min: paper.durationMinutes })}
                      </span>
                      <span>{t.mockPaperPoints}</span>
                    </div>
                  </div>

                  <div>
                    <h2 className="hanzi-serif text-lg sm:text-xl font-bold text-[#231A14] dark:text-slate-100">
                      {paper.titleCn}
                    </h2>
                    {locale !== 'zh' && (
                      <p className="text-sm font-semibold text-crimson-700 dark:text-rose-300 mt-0.5" dir={localeConfig.dir}>
                        {paper.titles[locale]}
                      </p>
                    )}
                    <p
                      className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300 mt-1.5 leading-relaxed"
                      dir={localeConfig.dir}
                    >
                      {paper.descriptions[locale]}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1 text-center text-xs">
                    <div className="rounded-xl bg-[#F4EDE0]/85 dark:bg-[#1C2330] border border-[#E5D8C1] dark:border-[#2B3544] py-2 px-2">
                      <p className="text-[#7A6856] dark:text-slate-400 truncate">{t.mockSectionListening}</p>
                      <p className="font-mono font-bold text-[#231A14] dark:text-slate-100 tabular-nums mt-0.5">
                        {listeningCount} · 100
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F4EDE0]/85 dark:bg-[#1C2330] border border-[#E5D8C1] dark:border-[#2B3544] py-2 px-2">
                      <p className="text-[#7A6856] dark:text-slate-400 truncate">{t.mockSectionReading}</p>
                      <p className="font-mono font-bold text-[#231A14] dark:text-slate-100 tabular-nums mt-0.5">
                        {readingCount} · 100
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F4EDE0]/85 dark:bg-[#1C2330] border border-[#E5D8C1] dark:border-[#2B3544] py-2 px-2">
                      <p className="text-[#7A6856] dark:text-slate-400 truncate">{t.mockSectionWriting}</p>
                      <p className="font-mono font-bold text-[#231A14] dark:text-slate-100 tabular-nums mt-0.5">
                        {writingCount} · 100
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E8DEC9] dark:border-[#252E3D] flex items-center justify-between gap-3">
                  <div className="text-xs">
                    <p className="text-[#7A6856] dark:text-slate-400">{t.mockBestScoreLabel}</p>
                    <p className="font-mono font-bold text-[#231A14] dark:text-slate-100 tabular-nums">
                      {best ? `${best.bestScore} / 300` : t.mockNotAttempted}
                    </p>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => startExam(paper)}
                    className={`px-4 py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xs ${
                      isHard
                        ? 'bg-[#2C2118] hover:bg-[#3F2F23] dark:bg-amber-600 dark:hover:bg-amber-700'
                        : 'bg-crimson-600 hover:bg-crimson-700'
                    }`}
                  >
                    {best ? t.mockRetakeExam : t.mockStartExam}
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </section>
      </div>
    );
  }

  // ==================== PHASE 2: ACTIVE EXAM ROOM ====================
  if (phase === 'active') {
    const audioKey = `${selectedPaper.id}_${currentQuestion.id}`;
    const playsUsed = mockAudio.playCountMap[audioKey] ?? 0;
    const maxAudioPlays = selectedPaper.maxAudioPlays;
    const isAudioLoading = mockAudio.loadingAudioKey === audioKey;
    const isAudioPlaying = mockAudio.activeAudioKey === audioKey;
    const isAudioError = mockAudio.errorAudioKey === audioKey;
    const playLimitReached = playsUsed >= maxAudioPlays && !isAudioPlaying;

    const sectionButtons: { id: MockSectionId; label: string }[] = [
      { id: 'listening', label: t.mockSectionListening },
      { id: 'reading', label: t.mockSectionReading },
      { id: 'writing', label: t.mockSectionWriting },
    ];

    return (
      <div className="space-y-4">
        {/* Sticky Exam Toolbar on Desktop (normal flow on mobile/tablet so it never collides with 2-row header) */}
        <section className="lg:sticky lg:top-18 z-30 bg-[#FAF5EB]/95 dark:bg-[#111620]/95 backdrop-blur-md rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] px-4 py-3 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 min-w-0">
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={handleBackToLobby}
              className="px-2.5 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" />
              <span className="hidden sm:inline">{t.mockBackToLobby}</span>
            </motion.button>

            <span
              className={`px-2 py-1 rounded-lg text-[11px] font-bold font-mono inline-flex items-center gap-1 border shrink-0 ${
                selectedPaper.difficulty === 'hard'
                  ? 'bg-amber-100/90 dark:bg-amber-950/60 border-amber-400/70 dark:border-amber-500/50 text-amber-900 dark:text-amber-300'
                  : 'bg-[#F4EDE0] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#5E4E40] dark:text-slate-300'
              }`}
            >
              {selectedPaper.difficulty === 'hard' && <Flame className="w-3 h-3" />}
              <span>
                {selectedPaper.course === 'hsk4' ? 'HSK 4' : 'HSK 3'} ·{' '}
                {selectedPaper.difficulty === 'hard' ? t.mockDifficultyHard : t.mockDifficultyNormal}
              </span>
            </span>

            <div className="flex flex-wrap items-center gap-1 bg-[#EFE6D5] dark:bg-[#1C2330] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#2B3544]">
              {sectionButtons.map((sec) => {
                const stat = sectionTotals[sec.id];
                const isActive = currentQuestion.section === sec.id;
                return (
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    key={sec.id}
                    type="button"
                    disabled={stat.firstIndex === -1}
                    onClick={() => stat.firstIndex >= 0 && handleSelectQuestion(stat.firstIndex)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#FFFDF9] dark:bg-[#273244] text-[#231A14] dark:text-slate-100 shadow-xs'
                        : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-100'
                    }`}
                  >
                    {sec.label}{' '}
                    <span className="font-mono text-[11px] tabular-nums text-[#8E7D6A] dark:text-slate-400">
                      {stat.answered}/{stat.total}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 ms-auto">
            <div
              className={`px-3 py-1.5 rounded-xl border font-mono text-xs sm:text-sm font-bold tabular-nums flex items-center gap-1.5 ${
                secondsLeft <= 300
                  ? 'bg-bronze-100 dark:bg-amber-950/60 border-bronze-400 dark:border-amber-500/60 text-bronze-800 dark:text-amber-300'
                  : 'bg-[#F4EDE0] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{formatClock(secondsLeft)}</span>
            </div>

            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={handleSubmitExam}
              className="px-4 py-1.5 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              {t.mockSubmitExam}
            </motion.button>
          </div>
        </section>

        {/* Two-Zone Exam Body */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_270px] gap-4 items-start">
          {/* Active Question Stage */}
          <section
            onPointerMove={handleInkCardPointerMove}
            className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-5 backdrop-blur-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8DEC9] dark:border-[#252E3D]">
              <div className="space-y-1 min-w-0">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-crimson-600 dark:text-rose-300 tabular-nums">
                  {currentQuestion.section === 'listening'
                    ? t.mockSectionListening
                    : currentQuestion.section === 'reading'
                    ? t.mockSectionReading
                    : t.mockSectionWriting}{' '}
                  · {currentIndex + 1} / {selectedPaper.questions.length}
                </p>
                <p className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                  {getPartInstruction(currentQuestion)}
                </p>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => toggleFlagQuestion(currentQuestion.id)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                  flaggedIds[currentQuestion.id]
                    ? 'bg-bronze-100 dark:bg-amber-950/60 border-bronze-400 dark:border-amber-500/60 text-bronze-800 dark:text-amber-300'
                    : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#5E4E40] dark:text-slate-300 hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>{flaggedIds[currentQuestion.id] ? t.mockFlagged : t.mockFlagQuestion}</span>
              </motion.button>
            </div>

            {/* LISTENING QUESTION */}
            {currentQuestion.section === 'listening' && (
              <div className="space-y-5">
                <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0]/85 dark:bg-[#1C2330] p-4 sm:p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <motion.button
                      whileTap={{ scale: 0.96 }}
                      type="button"
                      disabled={isAudioLoading || isAudioPlaying || playLimitReached}
                      onClick={() => void mockAudio.playScript(audioKey, currentQuestion.audio, maxAudioPlays)}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed ${
                        isAudioPlaying
                          ? 'bg-[#2C2118] dark:bg-[#273244] text-[#FFFDF9] dark:text-slate-100'
                          : playLimitReached
                          ? 'bg-[#E5D8C1] dark:bg-[#222B38] text-[#8E7D6A] dark:text-slate-500'
                          : 'bg-crimson-600 hover:bg-crimson-700 text-white shadow-xs'
                      }`}
                    >
                      {isAudioLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Headphones className="w-4 h-4" />
                      )}
                      <span>
                        {isAudioLoading
                          ? t.mockLoadingAudio
                          : isAudioPlaying
                          ? t.mockPlayingAudio
                          : playLimitReached
                          ? formatTemplate(t.mockPlayLimitReached, { used: playsUsed, max: maxAudioPlays })
                          : t.mockPlayAudio}
                      </span>
                    </motion.button>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {onChangeSpeechRate && (
                        <div className="inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-0.5 rounded-lg border border-[#E2D5BE] dark:border-[#252E3D]">
                          {SPEECH_SPEED_OPTIONS.map((rate) => (
                            <button
                              key={rate}
                              type="button"
                              onClick={() => onChangeSpeechRate(rate)}
                              className={`px-1.5 py-0.5 rounded-md font-mono text-[10px] font-bold tabular-nums transition-colors cursor-pointer ${
                                speechRate === rate
                                  ? 'bg-crimson-600 text-white'
                                  : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/75 dark:hover:bg-[#1E2634]'
                              }`}
                            >
                              {rate === 1.0 ? '1.0x' : `${rate}x`}
                            </button>
                          ))}
                        </div>
                      )}

                      <span className="font-mono text-xs font-semibold tabular-nums text-[#5E4E40] dark:text-slate-300">
                        {formatTemplate(t.mockPlaysRemaining, { used: playsUsed, max: maxAudioPlays })}
                      </span>
                    </div>
                  </div>

                  <div className="h-2 rounded-full bg-[#DFD2BC] dark:bg-[#2B3544] overflow-hidden">
                    <motion.div
                      className="h-full bg-crimson-600 dark:bg-rose-400 rounded-full"
                      initial={false}
                      animate={{ width: `${isAudioPlaying ? mockAudio.progressPct : 0}%` }}
                      transition={{ duration: 0.15 }}
                    />
                  </div>

                  <p className="text-xs text-[#7A6856] dark:text-slate-400" dir={localeConfig.dir}>
                    {t.mockAudioHiddenNote}
                  </p>

                  {isAudioError && (
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-crimson-700 dark:text-rose-300 font-medium">
                      <span>{t.mockAudioError}</span>
                      <motion.button
                        whileTap={{ scale: 0.95 }}
                        type="button"
                        onClick={() => void mockAudio.playScript(audioKey, currentQuestion.audio, maxAudioPlays)}
                        className="px-3 py-1 rounded-lg bg-crimson-50 dark:bg-rose-950/60 border border-crimson-200 dark:border-rose-700/60 text-crimson-700 dark:text-rose-200 font-semibold cursor-pointer"
                      >
                        {t.mockRetryAudio}
                      </motion.button>
                    </div>
                  )}
                </div>

                <h2 className="hanzi text-lg sm:text-xl font-bold text-[#231A14] dark:text-slate-100 leading-relaxed">
                  {currentQuestion.promptCn}
                </h2>

                {currentQuestion.part === 2 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: 'true', label: t.mockTrueOption, symbol: '✓' },
                      { id: 'false', label: t.mockFalseOption, symbol: '✕' },
                    ].map((choice) => {
                      const picked = answers[currentQuestion.id] === choice.id;
                      return (
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          key={choice.id}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [currentQuestion.id]: choice.id,
                            }))
                          }
                          className={`p-4 rounded-xl border text-start flex items-center gap-3 transition-colors cursor-pointer ${
                            picked
                              ? 'border-crimson-500 dark:border-rose-400/80 bg-crimson-50 dark:bg-rose-950/50 text-crimson-900 dark:text-rose-200 font-semibold'
                              : 'border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] text-[#231A14] dark:text-slate-100'
                          }`}
                        >
                          <span className="font-mono text-base font-bold w-6 text-center">
                            {choice.symbol}
                          </span>
                          <span className="text-sm sm:text-base">{choice.label}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {(currentQuestion.options ?? []).map((opt) => {
                      const picked = answers[currentQuestion.id] === opt.id;
                      return (
                        <motion.button
                          whileTap={{ scale: 0.985 }}
                          key={opt.id}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [currentQuestion.id]: opt.id,
                            }))
                          }
                          className={`w-full p-3.5 rounded-xl border text-start flex items-center gap-3 transition-colors cursor-pointer ${
                            picked
                              ? 'border-crimson-500 dark:border-rose-400/80 bg-crimson-50 dark:bg-rose-950/50 text-crimson-900 dark:text-rose-200 font-semibold'
                              : 'border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] text-[#231A14] dark:text-slate-100'
                          }`}
                        >
                          <span
                            className={`font-mono text-xs font-bold w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                              picked
                                ? 'bg-crimson-600 text-white'
                                : 'bg-[#EFE6D5] dark:bg-[#273244] text-[#5E4E40] dark:text-slate-300'
                            }`}
                          >
                            {opt.id}
                          </span>
                          <span className="hanzi text-base">{opt.cn}</span>
                        </motion.button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* READING QUESTION */}
            {currentQuestion.section === 'reading' && (
              <div className="space-y-5">
                {currentQuestion.passageCn && (
                  <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0]/75 dark:bg-[#1C2330] p-4 sm:p-5">
                    <p className="hanzi text-base sm:text-lg text-[#231A14] dark:text-slate-100 leading-loose">
                      {currentQuestion.passageCn}
                    </p>
                  </div>
                )}

                <h2 className="hanzi text-lg sm:text-xl font-bold text-[#231A14] dark:text-slate-100 leading-relaxed">
                  {currentQuestion.promptCn}
                </h2>

                <div className="grid grid-cols-1 gap-2.5">
                  {currentQuestion.options.map((opt) => {
                    const picked = answers[currentQuestion.id] === opt.id;
                    return (
                      <motion.button
                        whileTap={{ scale: 0.985 }}
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [currentQuestion.id]: opt.id,
                          }))
                        }
                        className={`w-full p-3.5 rounded-xl border text-start flex items-center gap-3 transition-colors cursor-pointer ${
                          picked
                            ? 'border-crimson-500 dark:border-rose-400/80 bg-crimson-50 dark:bg-rose-950/50 text-crimson-900 dark:text-rose-200 font-semibold'
                            : 'border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] text-[#231A14] dark:text-slate-100'
                        }`}
                      >
                        <span
                          className={`font-mono text-xs font-bold w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                            picked
                              ? 'bg-crimson-600 text-white'
                              : 'bg-[#EFE6D5] dark:bg-[#273244] text-[#5E4E40] dark:text-slate-300'
                          }`}
                        >
                          {opt.id}
                        </span>
                        <span className="hanzi text-base">{opt.cn}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* WRITING QUESTION */}
            {currentQuestion.section === 'writing' && currentQuestion.part === 1 && (
              <div className="space-y-4">
                <div className="min-h-16 p-4 rounded-2xl border-2 border-dashed border-[#D6C5A9] dark:border-[#334155] bg-[#F4EDE0]/80 dark:bg-[#121720] flex flex-wrap items-center gap-2">
                  {(tileSelections[currentQuestion.id] ?? []).length === 0 ? (
                    <span className="text-xs sm:text-sm text-[#8E7D6A] dark:text-slate-400">
                      {t.builderPlaceholder}
                    </span>
                  ) : (
                    (tileSelections[currentQuestion.id] ?? []).map((tileIdx) => {
                      const tileText = currentQuestion.tiles?.[tileIdx] ?? '';
                      return (
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          key={`chosen_${tileIdx}`}
                          type="button"
                          onClick={() =>
                            handleRemoveWritingTile(
                              currentQuestion.id,
                              currentQuestion.tiles ?? [],
                              tileIdx
                            )
                          }
                          className="hanzi px-3.5 py-2 rounded-xl bg-[#2C2118] dark:bg-crimson-600 text-[#FFFDF9] dark:text-white text-sm sm:text-base font-semibold cursor-pointer shadow-xs"
                        >
                          {tileText}
                        </motion.button>
                      );
                    })
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {(currentQuestion.tiles ?? []).map((tileText, idx) => {
                      const isUsed = (tileSelections[currentQuestion.id] ?? []).includes(idx);
                      if (isUsed) return null;
                      return (
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          key={`pool_${idx}`}
                          type="button"
                          onClick={() =>
                            handleWritingTileTap(
                              currentQuestion.id,
                              currentQuestion.tiles ?? [],
                              idx
                            )
                          }
                          className="hanzi px-3.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D] text-[#231A14] dark:text-slate-100 text-sm sm:text-base font-semibold cursor-pointer shadow-xs"
                        >
                          {tileText}
                        </motion.button>
                      );
                    })}
                  </div>

                  {(tileSelections[currentQuestion.id] ?? []).length > 0 && (
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() => handleClearWritingTiles(currentQuestion.id)}
                      className="px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] text-xs font-semibold text-[#5E4E40] dark:text-slate-300 hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] flex items-center gap-1 cursor-pointer"
                    >
                      <Eraser className="w-3.5 h-3.5" />
                      <span>{t.mockClearOrder}</span>
                    </motion.button>
                  )}
                </div>
              </div>
            )}

            {currentQuestion.section === 'writing' && currentQuestion.part === 2 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0]/75 dark:bg-[#1C2330] p-5 text-center space-y-2">
                  <p className="hanzi text-lg sm:text-xl font-medium text-[#231A14] dark:text-slate-100 leading-loose">
                    {currentQuestion.sentenceBefore}
                    <span className="inline-flex flex-col items-center align-bottom mx-1.5">
                      <span
                        className="font-mono text-xs text-crimson-600 dark:text-rose-300 font-semibold"
                        dir="ltr"
                      >
                        {currentQuestion.targetPinyin}
                      </span>
                      <span className="min-w-20 px-3 py-0.5 border-b-2 border-crimson-500 dark:border-rose-400 text-crimson-700 dark:text-rose-200 font-bold">
                        {answers[currentQuestion.id] || '（  ）'}
                      </span>
                    </span>
                    {currentQuestion.sentenceAfter}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={answers[currentQuestion.id] ?? ''}
                    onChange={(e) =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.id]: e.target.value,
                      }))
                    }
                    placeholder={t.mockWritingInputPlaceholder}
                    className="hanzi flex-1 h-11 px-4 rounded-xl border border-[#CBBBA0] dark:border-[#364357] bg-[#FFFDF9] dark:bg-[#1C2330] text-base font-semibold text-[#231A14] dark:text-slate-100 placeholder:text-[#8E7D6A] dark:placeholder:text-slate-500 focus:border-crimson-500 dark:focus:border-rose-400 focus:outline-none"
                  />
                  {(answers[currentQuestion.id] ?? '').length > 0 && (
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQuestion.id]: '',
                        }))
                      }
                      className="h-11 px-3 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] text-xs font-semibold text-[#5E4E40] dark:text-slate-300 hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] flex items-center gap-1 cursor-pointer"
                    >
                      <Eraser className="w-3.5 h-3.5" />
                      <span>{t.mockClearOrder}</span>
                    </motion.button>
                  )}
                </div>

                {currentQuestion.helperChars && currentQuestion.helperChars.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <p className="text-xs font-semibold text-[#7A6856] dark:text-slate-400" dir={localeConfig.dir}>
                      {t.mockHanziHelperHint}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {currentQuestion.helperChars.map((ch, idx) => (
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          key={`${ch}_${idx}`}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [currentQuestion.id]: `${prev[currentQuestion.id] ?? ''}${ch}`,
                            }))
                          }
                          className="hanzi w-11 h-11 sm:w-10 sm:h-10 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-crimson-50 dark:hover:bg-rose-950/50 hover:border-crimson-300 dark:hover:border-rose-400/70 text-[#231A14] dark:text-slate-100 text-base font-bold transition-colors cursor-pointer"
                        >
                          {ch}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Question Prev/Next Footer */}
            <div className="pt-4 border-t border-[#E8DEC9] dark:border-[#252E3D] flex items-center justify-between gap-3">
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                disabled={currentIndex <= 0}
                onClick={() => handleSelectQuestion(currentIndex - 1)}
                className="px-4 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                <span>{t.mockPrevQuestion}</span>
              </motion.button>

              {currentIndex < selectedPaper.questions.length - 1 ? (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={() => handleSelectQuestion(currentIndex + 1)}
                  className="px-4 py-2 rounded-xl bg-[#2C2118] dark:bg-[#273244] hover:bg-[#3A2C20] dark:hover:bg-[#334155] text-[#FFFDF9] dark:text-slate-100 text-xs sm:text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{t.mockNextQuestion}</span>
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                </motion.button>
              ) : (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  type="button"
                  onClick={handleSubmitExam}
                  className="px-4 py-2 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs sm:text-sm font-semibold cursor-pointer"
                >
                  {t.mockSubmitExam}
                </motion.button>
              )}
            </div>
          </section>

          {/* Answer Sheet Grid Navigator */}
          <aside className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-4 shadow-xs space-y-4 backdrop-blur-xs">
            <div className="flex items-center justify-between text-xs">
              <h2 className="font-bold text-[#231A14] dark:text-slate-100">{t.mockAnswerSheet}</h2>
              <span className="font-mono font-semibold text-[#7A6856] dark:text-slate-400 tabular-nums">
                {formatTemplate(t.mockAnsweredCount, {
                  answered: totalAnswered,
                  total: selectedPaper.questions.length,
                })}
              </span>
            </div>

            {(['listening', 'reading', 'writing'] as MockSectionId[]).map((sec) => {
              const items = selectedPaper.questions
                .map((q, idx) => ({ q, idx }))
                .filter((entry) => entry.q.section === sec);

              return (
                <div key={sec} className="space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400">
                    {sec === 'listening'
                      ? t.mockSectionListening
                      : sec === 'reading'
                      ? t.mockSectionReading
                      : t.mockSectionWriting}
                  </p>
                  <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 sm:gap-1.5">
                    {items.map(({ q, idx }) => {
                      const isCurrent = idx === currentIndex;
                      const isAnswered = (answers[q.id] ?? '').trim().length > 0;
                      const isFlagged = Boolean(flaggedIds[q.id]);

                      let btnStyle =
                        'border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] text-[#5E4E40] dark:text-slate-300 hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D]';
                      if (isCurrent) {
                        btnStyle =
                          'border-[#2C2118] dark:border-crimson-500 bg-[#2C2118] dark:bg-crimson-600 text-[#FFFDF9] dark:text-white';
                      } else if (isAnswered) {
                        btnStyle =
                          'border-jade-500/60 dark:border-emerald-500/50 bg-jade-50 dark:bg-emerald-950/60 text-jade-700 dark:text-emerald-300';
                      }

                      return (
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          key={q.id}
                          type="button"
                          onClick={() => handleSelectQuestion(idx)}
                          className={`relative h-10 sm:h-9 rounded-lg border font-mono text-xs font-bold tabular-nums transition-colors cursor-pointer ${btnStyle}`}
                        >
                          {idx + 1}
                          {isFlagged && (
                            <span className="absolute -top-1 -end-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-[#FCF8F0] dark:ring-[#161B24]" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </aside>
        </div>
      </div>
    );
  }

  // ==================== PHASE 3: SCORE REPORT & FULL REVIEW ====================
  const report = computeScoreBreakdown(selectedPaper, answers);
  const passed = report.totalScore >= 180;
  const filteredReviewQuestions = selectedPaper.questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => reviewFilter === 'all' || q.section === reviewFilter);

  return (
    <div className="space-y-6">
      <section
        onPointerMove={handleInkCardPointerMove}
        className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-7 shadow-xs space-y-6 backdrop-blur-xs"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-crimson-600 dark:text-rose-300">
              <Award className="w-4 h-4" />
              <span>{formatTemplate(t.mockReportTitle, { level: selectedPaper.course === 'hsk4' ? '4' : '3' })}</span>
              <span
                className={`px-2 py-0.5 rounded-md text-[11px] font-bold normal-case tracking-normal border inline-flex items-center gap-1 ${
                  selectedPaper.difficulty === 'hard'
                    ? 'bg-amber-100/90 dark:bg-amber-950/60 border-amber-400/70 dark:border-amber-500/50 text-amber-900 dark:text-amber-300'
                    : 'bg-jade-50 dark:bg-emerald-950/50 border-jade-500/40 dark:border-emerald-500/40 text-jade-700 dark:text-emerald-300'
                }`}
              >
                {selectedPaper.difficulty === 'hard' && <Flame className="w-3 h-3" />}
                {selectedPaper.difficulty === 'hard' ? t.mockDifficultyHard : t.mockDifficultyNormal}
              </span>
            </div>
            <h1 className="hanzi-serif text-2xl sm:text-3xl font-bold text-[#231A14] dark:text-slate-100">
              {selectedPaper.titleCn}
            </h1>
            {locale !== 'zh' && (
              <p className="text-sm font-medium text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                {selectedPaper.titles[locale]}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className={`px-4 py-2 rounded-2xl border text-center ${
                passed
                  ? 'bg-jade-50 dark:bg-emerald-950/60 border-jade-500/50 dark:border-emerald-500/50 text-jade-700 dark:text-emerald-300'
                  : 'bg-bronze-100 dark:bg-amber-950/60 border-bronze-400 dark:border-amber-500/60 text-bronze-800 dark:text-amber-300'
              }`}
            >
              <p className="font-mono text-3xl font-bold tabular-nums">
                {formatTemplate(t.mockScoreOutOf, { score: report.totalScore })}
              </p>
              <p className="text-xs font-bold mt-0.5 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{passed ? t.mockPassedBadge : t.mockNeedsReviewBadge}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div className="rounded-xl border border-[#E5D8C1] dark:border-[#2B3544] bg-[#F4EDE0]/75 dark:bg-[#1C2330] p-3.5">
            <p className="text-xs text-[#7A6856] dark:text-slate-400">{t.mockSectionListening}</p>
            <p className="font-mono text-xl font-bold text-[#231A14] dark:text-slate-100 tabular-nums mt-1">
              {report.listeningScore} / 100
            </p>
          </div>
          <div className="rounded-xl border border-[#E5D8C1] dark:border-[#2B3544] bg-[#F4EDE0]/75 dark:bg-[#1C2330] p-3.5">
            <p className="text-xs text-[#7A6856] dark:text-slate-400">{t.mockSectionReading}</p>
            <p className="font-mono text-xl font-bold text-[#231A14] dark:text-slate-100 tabular-nums mt-1">
              {report.readingScore} / 100
            </p>
          </div>
          <div className="rounded-xl border border-[#E5D8C1] dark:border-[#2B3544] bg-[#F4EDE0]/75 dark:bg-[#1C2330] p-3.5">
            <p className="text-xs text-[#7A6856] dark:text-slate-400">{t.mockSectionWriting}</p>
            <p className="font-mono text-xl font-bold text-[#231A14] dark:text-slate-100 tabular-nums mt-1">
              {report.writingScore} / 100
            </p>
          </div>
          <div className="rounded-xl border border-[#E5D8C1] dark:border-[#2B3544] bg-[#F4EDE0]/75 dark:bg-[#1C2330] p-3.5">
            <p className="text-xs text-[#7A6856] dark:text-slate-400">{t.mockTimeSpentLabel}</p>
            <p className="font-mono text-xl font-bold text-[#231A14] dark:text-slate-100 tabular-nums mt-1">
              {formatClock(timeSpentSeconds)}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#E8DEC9] dark:border-[#252E3D]">
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={handleBackToLobby}
            className="px-4 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D] text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-slate-200 cursor-pointer"
          >
            {t.mockBackToLobby}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={() => startExam(selectedPaper)}
            className="px-4 py-2 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.mockRetakeExam}</span>
          </motion.button>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="hanzi-serif text-lg font-bold text-[#231A14] dark:text-slate-100">
            {t.mockReviewHeading}
          </h2>
          <div className="inline-flex flex-wrap items-center gap-1 bg-[#FCF8F0] dark:bg-[#161B24] border border-[#DFD2BC] dark:border-[#2B3544] p-1 rounded-xl">
            {(
              [
                { id: 'all', label: t.mockReviewFilterAll },
                { id: 'listening', label: t.mockSectionListening },
                { id: 'reading', label: t.mockSectionReading },
                { id: 'writing', label: t.mockSectionWriting },
              ] as const
            ).map((tab) => (
              <motion.button
                whileTap={{ scale: 0.95 }}
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  reviewFilter === tab.id
                    ? 'bg-[#2C2118] dark:bg-crimson-600 text-[#FFFDF9] dark:text-white'
                    : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-100'
                }`}
              >
                {tab.id === 'all'
                  ? `${tab.label} (${selectedPaper.questions.length})`
                  : tab.label}
              </motion.button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          {filteredReviewQuestions.map(({ q, idx }) => {
            const userAnswer = answers[q.id] ?? '';
            const correct = isQuestionCorrect(q, userAnswer);
            const reviewAudioKey = `review_${selectedPaper.id}_${q.id}`;

            const formatChoiceLabel = (val: string) => {
              if (!val) return t.mockUnanswered;
              if (q.section === 'listening' && q.part === 2) {
                return val === 'true' ? t.mockTrueOption : t.mockFalseOption;
              }
              if (q.section === 'listening' || q.section === 'reading') {
                const opt = q.options?.find((o) => o.id === val);
                return opt ? `${opt.id}. ${opt.cn}` : val;
              }
              return val;
            };

            return (
              <article
                key={q.id}
                onPointerMove={handleInkCardPointerMove}
                className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-3 backdrop-blur-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold tabular-nums px-2 py-0.5 rounded-lg bg-[#EFE6D5] dark:bg-[#232B38] text-[#3A2D22] dark:text-slate-200">
                      #{idx + 1}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold ${
                        correct
                          ? 'text-jade-700 dark:text-emerald-300'
                          : 'text-crimson-700 dark:text-rose-300'
                      }`}
                    >
                      {correct ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                      <span>{correct ? t.correctFeedback : t.incorrectFeedback}</span>
                    </span>
                  </div>

                  {q.section === 'listening' && (
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      type="button"
                      onClick={() =>
                        mockAudio.activeAudioKey === reviewAudioKey
                          ? mockAudio.stopAudio()
                          : void mockAudio.playScript(reviewAudioKey, q.audio, 0)
                      }
                      className="px-3 py-1 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0] dark:bg-[#1C2330] hover:bg-[#EAE0CE] dark:hover:bg-[#232D3D] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>
                        {mockAudio.loadingAudioKey === reviewAudioKey
                          ? t.mockLoadingAudio
                          : mockAudio.activeAudioKey === reviewAudioKey
                          ? t.mockPlayingAudio
                          : t.mockPlayAudio}
                      </span>
                    </motion.button>
                  )}
                </div>

                {q.section === 'listening' && (
                  <div className="rounded-xl bg-[#F4EDE0]/80 dark:bg-[#1C2330] border border-[#E5D8C1] dark:border-[#2B3544] p-3.5 space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400">
                      {t.mockTranscriptLabel}
                    </p>
                    {q.audio.lines.map((line, lIdx) => {
                      const isReviewPlaying = mockAudio.activeAudioKey === reviewAudioKey;
                      const totalChars =
                        q.audio.lines.reduce((sum, l) => sum + l.cn.length, 0) || 1;
                      const prevChars = q.audio.lines
                        .slice(0, lIdx)
                        .reduce((sum, l) => sum + l.cn.length, 0);
                      const lineStart = prevChars / totalChars;
                      const lineEnd = (prevChars + line.cn.length) / totalChars;
                      const overallRatio = mockAudio.progressPct / 100;
                      const lineProgress =
                        overallRatio <= lineStart
                          ? 0
                          : overallRatio >= lineEnd
                          ? 1
                          : (overallRatio - lineStart) / Math.max(0.001, lineEnd - lineStart);

                      return (
                        <div key={lIdx} className="space-y-0.5">
                          <p className="hanzi text-sm font-medium text-[#231A14] dark:text-slate-100">
                            <span className="font-bold text-crimson-700 dark:text-rose-300 me-1.5">
                              {line.label}:
                            </span>
                            <HighlightedChineseText
                              text={line.cn}
                              active={isReviewPlaying}
                              progress={lineProgress}
                            />
                          </p>
                          <p className="text-xs text-[#7A6856] dark:text-slate-400" dir="ltr">
                            {line.py}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {q.section !== 'writing' ? (
                  <div className="space-y-1">
                    {q.section === 'reading' && q.passageCn && (
                      <p className="hanzi text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300 leading-relaxed mb-1.5">
                        {q.passageCn}
                      </p>
                    )}
                    <p className="hanzi text-base font-bold text-[#231A14] dark:text-slate-100">
                      {q.promptCn}
                    </p>
                    <p className="text-xs text-[#7A6856] dark:text-slate-400" dir="ltr">
                      {q.promptPy}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="hanzi text-base font-bold text-[#231A14] dark:text-slate-100">
                      {q.fullSentenceCn}
                    </p>
                    <p className="text-xs text-[#7A6856] dark:text-slate-400" dir="ltr">
                      {q.fullSentencePy}
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-4 text-xs pt-1">
                  <p className="text-[#5E4E40] dark:text-slate-300">
                    <span className="font-semibold">{t.mockYourAnswer}: </span>
                    <span
                      className={`hanzi font-bold ${
                        correct
                          ? 'text-jade-700 dark:text-emerald-300'
                          : 'text-crimson-700 dark:text-rose-300'
                      }`}
                    >
                      {formatChoiceLabel(userAnswer)}
                    </span>
                  </p>
                  {!correct && (
                    <p className="text-[#5E4E40] dark:text-slate-300">
                      <span className="font-semibold">{t.mockCorrectAnswer}: </span>
                      <span className="hanzi font-bold text-jade-700 dark:text-emerald-300">
                        {formatChoiceLabel(q.correctAnswer)}
                      </span>
                    </p>
                  )}
                </div>

                <p
                  className="text-xs sm:text-sm text-[#3A2D22] dark:text-slate-200 pt-2 border-t border-[#E8DEC9] dark:border-[#252E3D]"
                  dir={localeConfig.dir}
                >
                  <span className="font-semibold text-[#231A14] dark:text-slate-100 me-1.5">
                    {t.mockExplanationLabel}:
                  </span>
                  {q.explanationByLocale[locale]}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
