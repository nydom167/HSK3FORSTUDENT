import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { BookMarked, CheckCircle2, ClipboardCheck, Layers, Sparkles } from 'lucide-react';
import { getHsk4WorkbookUi } from '../data/hsk4Workbook';
import { getLessonLocalizedMeta } from '../i18n/locales';
import { useI18n } from '../hooks/useI18n';
import type { CourseId, Lesson } from '../types/hsk';

interface MobileLessonStripProps {
  course: CourseId;
  onChangeCourse: (course: CourseId) => void;
  lessons: Lesson[];
  currentLessonId: number;
  onSelectLesson: (lessonId: number) => void;
  onOpenMockTest: () => void;
  onOpenPreTestReview: () => void;
  onOpenFastTrack: () => void;
  onOpenWorkbook: () => void;
  getLessonMastery: (lesson: Lesson) => {
    masteredCount: number;
    totalCount: number;
    percentage: number;
  };
  overallStats: {
    totalWords: number;
    totalMastered: number;
    percentage: number;
  };
}

export const MobileLessonStrip: React.FC<MobileLessonStripProps> = ({
  course,
  onChangeCourse,
  lessons,
  currentLessonId,
  onSelectLesson,
  onOpenMockTest,
  onOpenPreTestReview,
  onOpenFastTrack,
  onOpenWorkbook,
  getLessonMastery,
  overallStats,
}) => {
  const { locale, localeConfig, t } = useI18n();
  const activeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  }, [course, currentLessonId]);

  return (
    <section
      aria-label={t.tocTitle}
      className="lg:hidden bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-3 sm:p-3.5 shadow-xs backdrop-blur-xs space-y-2.5"
    >
      {/* Top compact summary bar with 2-option course switcher + mastery percentage */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-0.5 rounded-lg border border-[#E2D5BE] dark:border-[#252E3D]">
          <button
            type="button"
            onClick={() => onChangeCourse('hsk3')}
            aria-pressed={course === 'hsk3'}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
              course === 'hsk3'
                ? 'bg-crimson-600 text-white shadow-xs'
                : 'text-[#6E5C4B] dark:text-slate-400'
            }`}
          >
            HSK 3
          </button>
          <button
            type="button"
            onClick={() => onChangeCourse('hsk4')}
            aria-pressed={course === 'hsk4'}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer ${
              course === 'hsk4'
                ? 'bg-jade-600 text-white shadow-xs'
                : 'text-[#6E5C4B] dark:text-slate-400'
            }`}
          >
            HSK 4
          </button>
        </div>

        <span className="font-mono text-xs font-semibold tabular-nums text-crimson-700 dark:text-rose-300 shrink-0">
          {overallStats.totalMastered}/{overallStats.totalWords} ({overallStats.percentage}%)
        </span>
      </div>

      {/* Tidy 2x2 (Mobile & Small Tablet) / 4-column (Medium Tablet) Quick Study Mode Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        <motion.button
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={onOpenPreTestReview}
          className="min-h-[42px] px-2.5 py-2 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 text-start leading-snug cursor-pointer min-w-0"
        >
          <Layers className="w-3.5 h-3.5 text-crimson-600 dark:text-rose-300 shrink-0" />
          <span className="line-clamp-2">{t.navPreTestReview}</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={onOpenFastTrack}
          className="min-h-[42px] px-2.5 py-2 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 text-start leading-snug cursor-pointer min-w-0"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300 shrink-0" />
          <span className="line-clamp-2">{t.navFastTrack}</span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={onOpenWorkbook}
          className="min-h-[42px] px-2.5 py-2 rounded-xl bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 text-xs font-semibold flex items-center gap-1.5 text-start leading-snug cursor-pointer min-w-0"
        >
          <BookMarked className="w-3.5 h-3.5 text-jade-600 dark:text-emerald-300 shrink-0" />
          <span className="line-clamp-2">
            {course === 'hsk4' ? getHsk4WorkbookUi(locale).navLabelShort : t.navWorkbook}
          </span>
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={onOpenMockTest}
          className="min-h-[42px] px-2.5 py-2 rounded-xl bg-crimson-50 dark:bg-rose-950/50 border border-crimson-200 dark:border-rose-500/40 text-crimson-700 dark:text-rose-200 text-xs font-semibold flex items-center gap-1.5 text-start leading-snug cursor-pointer min-w-0"
        >
          <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
          <span className="line-clamp-2">{t.navMockTest}</span>
        </motion.button>
      </div>

      {/* Horizontal thumb-scrollable lesson cards */}
      <div className="no-scrollbar flex items-stretch gap-2 overflow-x-auto pb-0.5 snap-x snap-mandatory">
        {lessons.map((lesson) => {
          const isActive = lesson.id === currentLessonId;
          const isHsk4 = lesson.course === 'hsk4';
          const mastery = getLessonMastery(lesson);
          const themeLabel = getLessonLocalizedMeta(locale, lesson.id, lesson.course ?? 'hsk3').theme;
          const isComplete = mastery.percentage === 100 && mastery.totalCount > 0;

          return (
            <motion.button
              ref={isActive ? activeRef : undefined}
              whileTap={{ scale: 0.96 }}
              key={`${lesson.course ?? 'hsk3'}_${lesson.id}`}
              type="button"
              onClick={() => onSelectLesson(lesson.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`snap-start min-w-[144px] sm:min-w-[168px] max-w-[190px] min-h-[52px] px-3 py-2 rounded-xl border text-start flex flex-col justify-between gap-1 transition-colors cursor-pointer shrink-0 ${
                isActive
                  ? isHsk4
                    ? 'bg-jade-600 dark:bg-[#162922] border-jade-600 dark:border-emerald-400/60 text-white shadow-xs'
                    : 'bg-crimson-600 dark:bg-[#232C3B] border-crimson-600 dark:border-rose-400/60 text-white shadow-xs'
                  : 'bg-[#F4EDE0]/80 dark:bg-[#1C2330] border-[#E5D8C1] dark:border-[#2A3444] text-[#231A14] dark:text-slate-100 hover:bg-[#ECE2CE] dark:hover:bg-[#242D3D]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <span
                  className={`font-mono text-[11px] font-bold tabular-nums ${
                    isActive
                      ? 'text-white/95 dark:text-emerald-300'
                      : isHsk4
                      ? 'text-jade-700 dark:text-emerald-300'
                      : 'text-crimson-600 dark:text-rose-300'
                  }`}
                >
                  {isHsk4 && lesson.volume ? `${lesson.volume} · ` : ''}
                  {String(lesson.id).padStart(2, '0')}
                </span>

                {isComplete ? (
                  <CheckCircle2
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? 'text-emerald-200' : 'text-jade-600 dark:text-emerald-400'
                    }`}
                  />
                ) : (
                  <span
                    className={`font-mono text-[11px] tabular-nums font-medium ${
                      isActive
                        ? 'text-white/85 dark:text-slate-300'
                        : mastery.percentage > 0
                        ? 'text-jade-600 dark:text-emerald-400'
                        : 'text-[#8E7D6A] dark:text-slate-400'
                    }`}
                  >
                    {mastery.percentage}%
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <p
                  className={`hanzi text-xs sm:text-sm font-bold truncate ${
                    isActive ? 'text-white' : 'text-[#231A14] dark:text-slate-100'
                  }`}
                >
                  {lesson.titleCn}
                </p>
                <p
                  className={`text-[10px] truncate ${
                    isActive
                      ? 'text-white/80 dark:text-slate-300'
                      : 'text-[#7A6856] dark:text-slate-400'
                  }`}
                  dir={locale === 'zh' ? 'ltr' : localeConfig.dir}
                >
                  {locale === 'zh' ? lesson.titlePy : themeLabel}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
