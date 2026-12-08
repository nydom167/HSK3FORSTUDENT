import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  ListChecks,
  Loader2,
  Puzzle,
  RefreshCw,
  TextCursorInput,
  Volume2,
  XCircle,
} from 'lucide-react';
import { formatTemplate } from '../i18n/translations';
import { useI18n } from '../hooks/useI18n';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import type { BuilderTile, Lesson, PracticeSet, PracticeSubMode } from '../types/hsk';
import { generatePracticeSet } from '../utils/practiceGenerator';
import { HighlightedChineseText } from './HighlightedChineseText';

interface PracticeSectionProps {
  lesson: Lesson;
  courseLessons?: Lesson[];
  speakingKey: string | null;
  loadingKey?: string | null;
  speechProgress?: number;
  onSpeak: (text: string, key: string) => void;
  onRecordScore: (lessonId: number, pct: number) => void;
  onNotifyScore: (correct: number, total: number, pct: number) => void;
}

export const PracticeSection: React.FC<PracticeSectionProps> = ({
  lesson,
  courseLessons,
  speakingKey,
  loadingKey = null,
  speechProgress = 0,
  onSpeak,
  onRecordScore,
  onNotifyScore,
}) => {
  const { locale, localeConfig, t } = useI18n();
  const [subMode, setSubMode] = useState<PracticeSubMode>('mcq');
  const promptTemplates = {
    mcqClozePromptTemplate: t.mcqClozePromptTemplate,
    mcqMeaningPromptTemplate: t.mcqMeaningPromptTemplate,
  };
  const [practiceSet, setPracticeSet] = useState<PracticeSet>(() =>
    generatePracticeSet(lesson, locale, courseLessons, promptTemplates)
  );
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, string>>({});
  const [fillAnswers, setFillAnswers] = useState<Record<number, string>>({});
  const [builderAnswers, setBuilderAnswers] = useState<Record<number, BuilderTile[]>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const resetAttempt = (regenerate: boolean) => {
    if (regenerate) {
      setPracticeSet(
        generatePracticeSet(lesson, locale, courseLessons, {
          mcqClozePromptTemplate: t.mcqClozePromptTemplate,
          mcqMeaningPromptTemplate: t.mcqMeaningPromptTemplate,
        })
      );
    }
    setMcqAnswers({});
    setFillAnswers({});
    setBuilderAnswers({});
    setIsSubmitted(false);
  };

  useEffect(() => {
    setPracticeSet(
      generatePracticeSet(lesson, locale, courseLessons, {
        mcqClozePromptTemplate: t.mcqClozePromptTemplate,
        mcqMeaningPromptTemplate: t.mcqMeaningPromptTemplate,
      })
    );
    setMcqAnswers({});
    setFillAnswers({});
    setBuilderAnswers({});
    setIsSubmitted(false);
  }, [lesson, locale, courseLessons, t.mcqClozePromptTemplate, t.mcqMeaningPromptTemplate]);

  const handleSelectBuilderTile = (qIdx: number, tile: BuilderTile) => {
    if (isSubmitted) return;
    setBuilderAnswers((prev) => {
      const current = prev[qIdx] ?? [];
      if (current.some((item) => item.id === tile.id)) return prev;
      return { ...prev, [qIdx]: [...current, tile] };
    });
  };

  const handleRemoveBuilderTile = (qIdx: number, tileId: number) => {
    if (isSubmitted) return;
    setBuilderAnswers((prev) => {
      const current = prev[qIdx] ?? [];
      return {
        ...prev,
        [qIdx]: current.filter((item) => item.id !== tileId),
      };
    });
  };

  const handleSubmitCurrentMode = () => {
    let correct = 0;
    let total = 0;

    if (subMode === 'mcq') {
      total = practiceSet.mcq.length;
      practiceSet.mcq.forEach((q, idx) => {
        if (mcqAnswers[idx] === q.correctWord) correct += 1;
      });
    } else if (subMode === 'fill') {
      total = practiceSet.fill.questions.length;
      practiceSet.fill.questions.forEach((q, idx) => {
        if (fillAnswers[idx] === q.answer) correct += 1;
      });
    } else {
      total = practiceSet.builder.length;
      practiceSet.builder.forEach((q, idx) => {
        const built = (builderAnswers[idx] ?? []).map((tile) => tile.text).join('');
        if (built === q.targetClean) correct += 1;
      });
    }

    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    setIsSubmitted(true);
    onRecordScore(lesson.id, pct);
    onNotifyScore(correct, total, pct);
  };

  const modes: {
    id: PracticeSubMode;
    label: string;
    count: number;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'mcq',
      label: t.practiceMcq,
      count: practiceSet.mcq.length,
      icon: <ListChecks className="w-3.5 h-3.5" />,
    },
    {
      id: 'fill',
      label: t.practiceFill,
      count: practiceSet.fill.questions.length,
      icon: <TextCursorInput className="w-3.5 h-3.5" />,
    },
    {
      id: 'builder',
      label: t.practiceBuilder,
      count: practiceSet.builder.length,
      icon: <Puzzle className="w-3.5 h-3.5" />,
    },
  ];

  const handleSwitchMode = (nextMode: PracticeSubMode) => {
    setSubMode(nextMode);
    setIsSubmitted(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 bg-[#FCF8F0] dark:bg-[#161B24] border border-[#DFD2BC] dark:border-[#2B3544] p-1 rounded-xl shadow-xs">
          {modes.map((mode) => {
            const active = subMode === mode.id;
            return (
              <motion.button
                whileTap={{ scale: 0.96 }}
                key={mode.id}
                type="button"
                onClick={() => handleSwitchMode(mode.id)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-100'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activePracticeMode"
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 bg-crimson-600 rounded-lg"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {mode.icon}
                  <span>{mode.label}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      active ? 'text-white/85' : 'text-[#8E7D6A] dark:text-slate-400'
                    }`}
                  >
                    {mode.count}
                  </span>
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.button
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={() => resetAttempt(true)}
          className="px-3 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] hover:bg-[#F0E6D2] dark:hover:bg-[#232B38] text-xs font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t.tryAnotherSet}</span>
        </motion.button>
      </div>

      {subMode === 'mcq' && (
        <div className="space-y-4">
          {practiceSet.mcq.map((q, qIdx) => {
            const selected = mcqAnswers[qIdx];
            const isCorrect = selected === q.correctWord;

            return (
              <div
                key={`mcq_${lesson.id}_${qIdx}`}
                onPointerMove={handleInkCardPointerMove}
                className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-3.5 backdrop-blur-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400 tabular-nums">
                      {locale === 'zh'
                        ? `${t.questionLabel} ${qIdx + 1} 题`
                        : `${t.questionLabel} ${qIdx + 1}`}
                    </p>
                    <h3 className="hanzi-serif text-base font-bold text-[#231A14] dark:text-slate-100">
                      <HighlightedChineseText
                        text={
                          q.customPrompt ??
                          formatTemplate(t.mcqPromptTemplate, {
                            word: q.promptWord,
                            py: q.promptPy,
                          })
                        }
                        active={speakingKey === `mcq_${lesson.id}_${qIdx}`}
                        progress={speechProgress}
                      />
                    </h3>
                    {q.exampleHint.trim().length > 0 && (
                      <p className="hanzi text-xs text-[#7A6856] dark:text-slate-400">
                        {q.customPrompt ? q.exampleHint : `${t.contextHintLabel} ${q.exampleHint}`}
                      </p>
                    )}
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    onClick={() => onSpeak(q.speakText ?? q.promptWord, `mcq_${lesson.id}_${qIdx}`)}
                    aria-label={t.pronounceWord}
                    className={`p-2 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                      speakingKey === `mcq_${lesson.id}_${qIdx}` ||
                      loadingKey === `mcq_${lesson.id}_${qIdx}`
                        ? 'bg-crimson-50 dark:bg-rose-950/60 border-crimson-200 dark:border-rose-700/60 text-crimson-600 dark:text-rose-300'
                        : 'bg-[#F4EDE0] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#7A6856] dark:text-slate-400 hover:text-crimson-600 dark:hover:text-rose-300'
                    }`}
                  >
                    {loadingKey === `mcq_${lesson.id}_${qIdx}` ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    const isPicked = selected === opt.value;
                    const isRightOption = opt.value === q.correctWord;

                    let stateStyle =
                      'border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] text-[#3A2D22] dark:text-slate-200 hover:bg-[#F0E6D2] dark:hover:bg-[#232D3D]';
                    if (isSubmitted) {
                      if (isRightOption) {
                        stateStyle =
                          'border-jade-500 dark:border-emerald-500/70 bg-jade-50 dark:bg-emerald-950/60 text-jade-700 dark:text-emerald-200 font-semibold';
                      } else if (isPicked && !isRightOption) {
                        stateStyle =
                          'border-crimson-500 dark:border-rose-500/70 bg-crimson-50 dark:bg-rose-950/60 text-crimson-800 dark:text-rose-200';
                      } else {
                        stateStyle =
                          'border-[#E5D8C1] dark:border-[#222B38] bg-[#F4EDE0]/60 dark:bg-[#121720] text-[#9B8976] dark:text-slate-500';
                      }
                    } else if (isPicked) {
                      stateStyle =
                        'border-crimson-500 dark:border-rose-400/80 bg-crimson-50 dark:bg-rose-950/50 text-crimson-800 dark:text-rose-200 font-semibold';
                    }

                    return (
                      <motion.button
                        whileTap={isSubmitted ? undefined : { scale: 0.97 }}
                        key={opt.value}
                        type="button"
                        data-touch-object="fan"
                        disabled={isSubmitted}
                        onClick={() =>
                          setMcqAnswers((prev) => ({ ...prev, [qIdx]: opt.value }))
                        }
                        dir={locale === 'zh' ? 'ltr' : localeConfig.dir}
                        className={`text-start px-3.5 py-2.5 rounded-xl border text-sm transition-colors cursor-pointer disabled:cursor-default ${stateStyle}`}
                      >
                        {opt.label}
                      </motion.button>
                    );
                  })}
                </div>

                {isSubmitted && (
                  <div
                    className={`flex items-start gap-2 text-xs font-medium pt-1 ${
                      isCorrect
                        ? 'text-jade-700 dark:text-emerald-300'
                        : 'text-crimson-700 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>
                      {isCorrect ? t.correctFeedback : t.incorrectFeedback}{' '}
                      <span
                        dir={locale === 'zh' ? 'ltr' : localeConfig.dir}
                        className="text-[#5E4E40] dark:text-slate-300"
                      >
                        {q.explanation}
                      </span>
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {subMode === 'fill' && (
        <div className="space-y-4">
          <div className="bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-4 shadow-xs space-y-2 backdrop-blur-xs">
            <p className="text-xs font-bold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400">
              {t.wordBankTitle}
            </p>
            <div className="flex flex-wrap gap-2">
              {practiceSet.fill.wordBank.map((word) => (
                <span
                  key={word}
                  className="hanzi px-3 py-1 rounded-lg bg-[#EFE6D5] dark:bg-[#1C2330] border border-[#E2D4BC] dark:border-[#2B3544] text-[#231A14] dark:text-slate-100 text-sm font-semibold"
                >
                  {word}
                </span>
              ))}
            </div>
          </div>

          {practiceSet.fill.questions.map((q, qIdx) => {
            const selected = fillAnswers[qIdx] ?? '';
            const isCorrect = selected === q.answer;

            return (
              <div
                key={`fill_${lesson.id}_${qIdx}`}
                onPointerMove={handleInkCardPointerMove}
                className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-3 backdrop-blur-xs"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400 tabular-nums">
                  {locale === 'zh'
                    ? `${t.questionLabel} ${qIdx + 1} 题`
                    : `${t.questionLabel} ${qIdx + 1}`}
                </p>

                <p className="hanzi text-base sm:text-lg font-medium text-[#231A14] dark:text-slate-100">
                  {q.sentence}
                </p>
                {q.english.trim().length > 0 && (
                  <p className="text-xs text-[#7A6856] dark:text-slate-300" dir={localeConfig.dir}>
                    {q.english}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <select
                    value={selected}
                    disabled={isSubmitted}
                    onChange={(e) =>
                      setFillAnswers((prev) => ({ ...prev, [qIdx]: e.target.value }))
                    }
                    className="hanzi h-10 px-3 rounded-xl border border-[#CBBBA0] dark:border-[#364357] bg-[#FFFDF9] dark:bg-[#1C2330] text-sm font-semibold text-[#231A14] dark:text-slate-100 focus:border-crimson-500 dark:focus:border-rose-400 focus:outline-none disabled:bg-[#F4EDE0] dark:disabled:bg-[#121720]"
                  >
                    <option value="">{t.selectWordPlaceholder}</option>
                    {practiceSet.fill.wordBank.map((word) => (
                      <option key={word} value={word}>
                        {word}
                      </option>
                    ))}
                  </select>

                  {isSubmitted && (
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        isCorrect
                          ? 'text-jade-700 dark:text-emerald-300'
                          : 'text-crimson-700 dark:text-rose-300'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                      <span>
                        {isCorrect ? t.correctFeedback : `${t.incorrectFeedback} (${q.answer})`}
                      </span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {subMode === 'builder' && (
        <div className="space-y-4">
          {practiceSet.builder.map((q, qIdx) => {
            const chosenTiles = builderAnswers[qIdx] ?? [];
            const availableTiles = q.tiles.filter(
              (tile) => !chosenTiles.some((c) => c.id === tile.id)
            );
            const assembled = chosenTiles.map((c) => c.text).join('');
            const isCorrect = assembled === q.targetClean;

            return (
              <div
                key={`builder_${lesson.id}_${qIdx}`}
                onPointerMove={handleInkCardPointerMove}
                className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 shadow-xs space-y-3.5 backdrop-blur-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400">
                      {locale === 'zh'
                        ? `${t.questionLabel} ${qIdx + 1} 题 · ${t.sentenceInstruction}`
                        : `${t.questionLabel} ${qIdx + 1} · ${t.sentenceInstruction}`}
                    </p>
                    <p
                      className="text-sm font-medium text-[#3A2D22] dark:text-slate-200"
                      dir={q.en.trim().length > 0 ? localeConfig.dir : 'ltr'}
                    >
                      {q.en.trim().length > 0 ? q.en : q.py}
                    </p>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    type="button"
                    onClick={() => onSpeak(q.fullSentence, `builder_${lesson.id}_${qIdx}`)}
                    aria-label={t.listen}
                    className={`p-2 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                      speakingKey === `builder_${lesson.id}_${qIdx}` ||
                      loadingKey === `builder_${lesson.id}_${qIdx}`
                        ? 'bg-crimson-50 dark:bg-rose-950/60 border-crimson-200 dark:border-rose-700/60 text-crimson-600 dark:text-rose-300'
                        : 'bg-[#F4EDE0] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#7A6856] dark:text-slate-400 hover:text-crimson-600 dark:hover:text-rose-300'
                    }`}
                  >
                    {loadingKey === `builder_${lesson.id}_${qIdx}` ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </motion.button>
                </div>

                {/* Assembled zone */}
                <div className="min-h-14 p-3 rounded-xl border-2 border-dashed border-[#D6C5A9] dark:border-[#334155] bg-[#F4EDE0]/75 dark:bg-[#121720] flex flex-wrap items-center gap-2">
                  {chosenTiles.length === 0 ? (
                    <span className="text-xs text-[#8E7D6A] dark:text-slate-400">
                      {t.builderPlaceholder}
                    </span>
                  ) : (
                    chosenTiles.map((tile) => (
                      <motion.button
                        whileTap={{ scale: 0.92 }}
                        key={tile.id}
                        layout
                        type="button"
                        disabled={isSubmitted}
                        onClick={() => handleRemoveBuilderTile(qIdx, tile.id)}
                        className="hanzi px-3 py-1.5 rounded-xl bg-[#2C2118] dark:bg-crimson-600 text-[#FFFDF9] dark:text-white text-sm font-semibold shadow-xs cursor-pointer disabled:cursor-default"
                      >
                        {tile.text}
                      </motion.button>
                    ))
                  )}
                </div>

                {/* Pool */}
                <div className="flex flex-wrap gap-2">
                  {availableTiles.map((tile) => (
                    <motion.button
                      whileTap={{ scale: 0.92 }}
                      key={tile.id}
                      layout
                      type="button"
                      data-touch-object="scroll"
                      disabled={isSubmitted}
                      onClick={() => handleSelectBuilderTile(qIdx, tile)}
                      className="hanzi px-3 py-1.5 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1C2330] hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D] text-[#231A14] dark:text-slate-100 text-sm font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-default"
                    >
                      {tile.text}
                    </motion.button>
                  ))}
                </div>

                {isSubmitted && (
                  <div
                    className={`flex items-start gap-2 text-xs font-medium pt-1 ${
                      isCorrect
                        ? 'text-jade-700 dark:text-emerald-300'
                        : 'text-crimson-700 dark:text-rose-300'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>
                      {isCorrect ? (
                        t.correctOrderMsg
                      ) : (
                        <>
                          {t.correctOrderLabel}{' '}
                          <HighlightedChineseText
                            text={q.fullSentence}
                            active={speakingKey === `builder_${lesson.id}_${qIdx}`}
                            progress={speechProgress}
                          />
                        </>
                      )}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        {isSubmitted ? (
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={() => resetAttempt(true)}
            className="px-5 py-2.5 rounded-xl bg-[#2C2118] dark:bg-crimson-600 hover:bg-[#3A2C20] dark:hover:bg-crimson-500 text-[#FFFDF9] dark:text-white text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{t.practiceNewQuestions}</span>
          </motion.button>
        ) : (
          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            data-touch-object="pearl"
            onClick={handleSubmitCurrentMode}
            className="px-5 py-2.5 rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-sm font-semibold transition-colors cursor-pointer shadow-xs"
          >
            {t.checkAndGrade}
          </motion.button>
        )}
      </div>
    </div>
  );
};
