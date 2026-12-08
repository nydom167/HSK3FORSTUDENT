import React from 'react';
import { motion } from 'motion/react';
import {
  BookOpenText,
  CheckSquare,
  Gauge,
  GraduationCap,
  Layers,
  Loader2,
  Square,
  Volume2,
} from 'lucide-react';
import { getLessonLocalizedMeta } from '../i18n/locales';
import { useI18n } from '../hooks/useI18n';
import {
  AI_VOICE_OPTIONS,
  SPEECH_SPEED_OPTIONS,
  type AiVoiceName,
  type SpeechSpeed,
} from '../hooks/useSpeech';
import { useTheme } from '../hooks/useTheme';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import type { Lesson, StudyTab } from '../types/hsk';
import { HighlightedChineseText } from './HighlightedChineseText';
import { CurvedEaveAccent } from './TempleMotifs';

interface LessonHeaderProps {
  lesson: Lesson;
  mastery: {
    masteredCount: number;
    totalCount: number;
    percentage: number;
  };
  quizBest?: number;
  activeTab: StudyTab;
  onTabChange: (tab: StudyTab) => void;
  showPinyin: boolean;
  onTogglePinyin: () => void;
  showMeaning: boolean;
  onToggleMeaning: () => void;
  speakingKey: string | null;
  loadingKey?: string | null;
  speechProgress?: number;
  speechRate: SpeechSpeed;
  onChangeSpeechRate: (rate: SpeechSpeed) => void;
  voiceName: AiVoiceName;
  onChangeVoiceName: (voice: AiVoiceName) => void;
  onSpeakTitle: () => void;
  onStopSpeech: () => void;
}

export const LessonHeader: React.FC<LessonHeaderProps> = ({
  lesson,
  mastery,
  quizBest,
  activeTab,
  onTabChange,
  showPinyin,
  onTogglePinyin,
  showMeaning,
  onToggleMeaning,
  speakingKey,
  loadingKey = null,
  speechProgress = 0,
  speechRate,
  onChangeSpeechRate,
  voiceName,
  onChangeVoiceName,
  onSpeakTitle,
  onStopSpeech,
}) => {
  const { locale, localeConfig, t } = useI18n();
  const { isDark } = useTheme();
  const isHsk4 = lesson.course === 'hsk4';
  const localizedTheme = getLessonLocalizedMeta(locale, lesson.id, lesson.course ?? 'hsk3').theme;

  const ringRadius = 22;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - mastery.percentage / 100);
  const titleSpeakKey = `lesson_title_${lesson.course ?? 'hsk3'}_${lesson.id}`;
  const isSpeakingTitle = speakingKey === titleSpeakKey;
  const isLoadingTitle = loadingKey === titleSpeakKey;

  const tabs: { id: StudyTab; label: string; icon: React.ReactNode; count?: number }[] = [
    {
      id: 'vocab',
      label: t.tabVocab,
      icon: <Layers className="w-4 h-4" />,
      count: lesson.vocab.length,
    },
    {
      id: 'texts',
      label: t.tabTexts,
      icon: <BookOpenText className="w-4 h-4" />,
      count: lesson.texts.length,
    },
    {
      id: 'grammar',
      label: t.tabGrammar,
      icon: <GraduationCap className="w-4 h-4" />,
      count: lesson.grammar.length,
    },
    {
      id: 'practice',
      label: t.tabPractice,
      icon: <CheckSquare className="w-4 h-4" />,
    },
  ];

  return (
    <section
      onPointerMove={handleInkCardPointerMove}
      className="ink-card relative bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-4 sm:p-6 shadow-xs backdrop-blur-xs"
    >
      {/* Curved Temple Eave Corner Ornaments (飞檐角) */}
      <CurvedEaveAccent
        side="left"
        className="hidden sm:block absolute -top-1.5 start-2 w-16 h-6 text-bronze-500/45 dark:text-amber-300/25"
      />
      <CurvedEaveAccent
        side="right"
        className="hidden sm:block absolute -top-1.5 end-2 w-16 h-6 text-bronze-500/45 dark:text-amber-300/25"
      />

      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 md:gap-5">
        <div className="min-w-0 flex-1 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-crimson-600 dark:text-rose-300 flex flex-wrap items-center gap-x-2 gap-y-1">
            {isHsk4 && (
              <>
                <span className="font-mono text-jade-700 dark:text-emerald-300">
                  HSK {lesson.volume ?? '4'}
                </span>
                <span className="text-[#C7B69B] dark:text-slate-600" aria-hidden="true">
                  ·
                </span>
              </>
            )}
            <span className="tabular-nums">
              {locale === 'zh'
                ? `${t.lessonBadgePrefix} ${lesson.id} 课`
                : locale === 'ko'
                ? `${t.lessonBadgePrefix}${lesson.id}과`
                : `${t.lessonBadgePrefix} ${lesson.id}`}
            </span>
            <span className="text-[#C7B69B] dark:text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="text-[#7A6856] dark:text-slate-400">{localizedTheme}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2.5 sm:gap-3">
            <h1 className="hanzi-serif text-2xl sm:text-3xl font-bold text-[#231A14] dark:text-slate-100 tracking-tight text-balance">
              <HighlightedChineseText
                text={lesson.titleCn}
                active={isSpeakingTitle}
                progress={speechProgress}
              />
            </h1>
            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={onSpeakTitle}
              aria-label={t.listenTitle}
              title={t.listenTitle}
              className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer shrink-0 ${
                isSpeakingTitle || isLoadingTitle
                  ? 'bg-crimson-50 dark:bg-rose-950/50 border-crimson-200 dark:border-rose-500/50 text-crimson-700 dark:text-rose-200'
                  : 'bg-[#F4EDE0] dark:bg-[#1E2532] border-[#DFD2BC] dark:border-[#2B3544] text-[#5E4E40] dark:text-slate-200 hover:bg-[#EAE0CE] dark:hover:bg-[#273142]'
              }`}
            >
              {isLoadingTitle ? (
                <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
              )}
              <span className="whitespace-nowrap">{t.listenTitle}</span>
            </motion.button>
          </div>

          {showPinyin && (
            <p className="text-sm sm:text-base font-medium text-crimson-700/90 dark:text-rose-300" dir="ltr">
              {lesson.titlePy}
            </p>
          )}

          {showMeaning && lesson.titleEn.trim().length > 0 && (
            <p className="text-sm sm:text-base text-[#5E4E40] dark:text-slate-300 font-medium" dir={localeConfig.dir}>
              {lesson.titleEn}
            </p>
          )}
        </div>

        {/* Moon Gate Mastery Archway (月洞门进度环) */}
        <div className="flex items-center gap-3.5 sm:gap-4 shrink-0 bg-[#F4EDE0]/75 dark:bg-[#1C2330] md:bg-transparent md:dark:bg-transparent border border-[#E5D8C1] dark:border-[#2A3444] md:border-0 rounded-xl p-3 sm:p-3.5 md:p-0 md:pt-1">
          <div className="relative w-14 h-14 sm:w-15 sm:h-15 flex items-center justify-center shrink-0 rounded-full bg-[#FBF7EC]/80 dark:bg-[#1A222E] ring-1 ring-[#D4B26C]/55 dark:ring-amber-300/25 shadow-xs">
            <svg className="w-13 h-13 sm:w-14 sm:h-14 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
              <circle
                cx="28"
                cy="28"
                r={ringRadius}
                fill="none"
                stroke={isDark ? '#252F3F' : '#E5D8C1'}
                strokeWidth="4.5"
              />
              <circle
                cx="28"
                cy="28"
                r={ringRadius}
                fill="none"
                stroke={
                  mastery.percentage === 100
                    ? isDark
                      ? '#34D399'
                      : '#1F7252'
                    : isDark
                    ? '#FB7185'
                    : '#B42B1E'
                }
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                className="transition-[stroke-dashoffset] duration-300 ease-out"
              />
            </svg>
            <span className="absolute font-mono text-xs font-bold tabular-nums text-[#231A14] dark:text-slate-100">
              {mastery.percentage}%
            </span>
          </div>

          <div className="space-y-0.5 text-xs min-w-0">
            <p className="font-semibold text-[#231A14] dark:text-slate-100">{t.lessonProgress}</p>
            <p className="text-[#5E4E40] dark:text-slate-300 tabular-nums">
              {mastery.masteredCount}/{mastery.totalCount} {t.wordsMasteredLabel}
            </p>
            <p className="text-[#7A6856] dark:text-slate-400 tabular-nums">
              {t.quizBestLabel}:{' '}
              <span className="font-semibold text-[#3A2D22] dark:text-slate-200">
                {quizBest !== undefined ? `${quizBest}%` : t.quizNotTaken}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E8DEC9] dark:border-[#252E3D] mt-4 sm:mt-5 pt-3.5 sm:pt-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={t.lessonProgress}
          className="grid grid-cols-2 sm:grid-cols-4 xl:inline-flex items-center gap-1.5 sm:gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1.5 sm:p-1 rounded-xl border border-[#E2D5BE] dark:border-[#252E3D]"
        >
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <motion.button
                whileTap={{ scale: 0.96 }}
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onTabChange(tab.id)}
                className={`relative min-h-[40px] sm:min-h-[36px] xl:min-h-0 px-3 py-2 sm:py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? 'text-[#231A14] dark:text-slate-100'
                    : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-200'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="activeLessonTab"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 bg-[#FFFDF9] dark:bg-[#232C3B] rounded-lg shadow-xs border border-[#DFD2BC] dark:border-[#364458]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {tab.icon}
                  <span>{tab.label}</span>
                  {tab.count !== undefined && (
                    <span className="font-mono text-[11px] tabular-nums text-[#8E7D6A] dark:text-slate-400">
                      {tab.count}
                    </span>
                  )}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:inline-flex sm:flex-wrap items-center gap-2 w-full sm:w-auto xl:justify-end">
          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={onTogglePinyin}
            aria-pressed={showPinyin}
            className={`min-h-[40px] sm:min-h-[36px] xl:min-h-0 px-3 py-2 sm:py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap text-center ${
              showPinyin
                ? 'bg-crimson-50 dark:bg-rose-950/50 border-crimson-200 dark:border-rose-500/45 text-crimson-700 dark:text-rose-200'
                : 'bg-[#FFFDF9] dark:bg-[#18202C] border-[#DFD2BC] dark:border-[#2B3544] text-[#7A6856] dark:text-slate-400 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D]'
            }`}
          >
            {t.togglePinyin}: {showPinyin ? t.on : t.off}
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={onToggleMeaning}
            aria-pressed={showMeaning}
            className={`min-h-[40px] sm:min-h-[36px] xl:min-h-0 px-3 py-2 sm:py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap text-center ${
              showMeaning
                ? 'bg-[#2C2118] dark:bg-[#273244] border-[#2C2118] dark:border-slate-500/60 text-[#FFFDF9] dark:text-slate-100'
                : 'bg-[#FFFDF9] dark:bg-[#18202C] border-[#DFD2BC] dark:border-[#2B3544] text-[#7A6856] dark:text-slate-400 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D]'
            }`}
          >
            {t.toggleMeaning}: {showMeaning ? t.on : t.off}
          </motion.button>
        </div>
      </div>

      {/* AI Mandarin Voice & Reading Speed Bar */}
      <div className="border-t border-[#E8DEC9]/80 dark:border-[#252E3D] mt-3 pt-3 flex flex-col md:flex-row md:flex-wrap xl:flex-nowrap md:items-center justify-between gap-2.5">
        <div className="w-full md:w-auto flex flex-col min-[420px]:flex-row min-[420px]:items-center justify-between md:justify-start gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E5C4B] dark:text-slate-300 shrink-0">
            <Gauge className="w-3.5 h-3.5 text-crimson-600 dark:text-rose-300" />
            <span>{t.speechSpeedLabel}:</span>
          </span>

          <div
            role="group"
            aria-label={t.speechSpeedLabel}
            className="grid grid-cols-5 sm:inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#252E3D] w-full min-[420px]:w-auto"
          >
            {SPEECH_SPEED_OPTIONS.map((rate) => {
              const active = speechRate === rate;
              return (
                <button
                  key={rate}
                  type="button"
                  onClick={() => onChangeSpeechRate(rate)}
                  aria-pressed={active}
                  className={`min-h-[34px] sm:min-h-0 px-2 py-1 rounded-lg font-mono text-[11px] font-bold tabular-nums text-center transition-colors cursor-pointer ${
                    active
                      ? 'bg-crimson-600 text-white shadow-xs'
                      : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
                  }`}
                >
                  {rate === 1.0 ? '1.0x' : `${rate}x`}
                </button>
              );
            })}
          </div>
        </div>

        <div className="w-full md:w-auto flex items-center justify-between md:justify-end gap-2">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-[#6E5C4B] dark:text-slate-300 flex-1 md:flex-initial min-w-0">
            <Volume2 className="w-3.5 h-3.5 text-jade-600 dark:text-emerald-300 shrink-0" />
            <span className="shrink-0">{t.speechVoiceLabel}:</span>
            <select
              value={voiceName}
              onChange={(e) => onChangeVoiceName(e.target.value as AiVoiceName)}
              aria-label={t.speechVoiceLabel}
              className="h-9 sm:h-8 flex-1 md:flex-initial min-w-0 px-2.5 rounded-lg border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#18202C] text-xs font-semibold text-[#231A14] dark:text-slate-100 focus:border-crimson-500 focus:outline-none cursor-pointer"
            >
              {AI_VOICE_OPTIONS.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
          </label>

          {(speakingKey || loadingKey) && (
            <motion.button
              whileTap={{ scale: 0.94 }}
              type="button"
              onClick={onStopSpeech}
              className="h-9 sm:h-8 px-3 rounded-lg bg-crimson-600 hover:bg-crimson-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer shrink-0"
            >
              <Square className="w-3 h-3 fill-current" />
              <span>{t.speechStopLabel}</span>
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
};
