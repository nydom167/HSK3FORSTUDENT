import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookMarked, CheckCircle2, ClipboardCheck, Layers, RotateCcw, Sparkles, Volume2, X } from 'lucide-react';
import { getHsk4WorkbookUi } from '../data/hsk4Workbook';
import { getLessonLocalizedMeta } from '../i18n/locales';
import { useI18n } from '../hooks/useI18n';
import type { CourseId, Lesson } from '../types/hsk';
import { ChineseSealStamp } from './TempleMotifs';

interface LessonSidebarProps {
  course: CourseId;
  onChangeCourse: (course: CourseId) => void;
  lessons: Lesson[];
  currentLessonId: number;
  isSpecialView: boolean;
  isMockView: boolean;
  onOpenMockTest: () => void;
  isPreTestView: boolean;
  onOpenPreTestReview: () => void;
  isFastTrackView: boolean;
  onOpenFastTrack: () => void;
  isWorkbookView: boolean;
  onOpenWorkbook: () => void;
  onSelectLesson: (lessonId: number) => void;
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
  onRequestReset: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const LessonSidebar: React.FC<LessonSidebarProps> = ({
  course,
  onChangeCourse,
  lessons,
  currentLessonId,
  isSpecialView,
  isMockView,
  onOpenMockTest,
  isPreTestView,
  onOpenPreTestReview,
  isFastTrackView,
  onOpenFastTrack,
  isWorkbookView,
  onOpenWorkbook,
  onSelectLesson,
  getLessonMastery,
  overallStats,
  onRequestReset,
  mobileOpen,
  onCloseMobile,
}) => {
  const { locale, localeConfig, t } = useI18n();
  const isRtl = localeConfig.dir === 'rtl';
  const [hsk4Filter, setHsk4Filter] = useState<'all' | '4A' | '4B'>('all');

  const visibleLessons =
    course === 'hsk4' && hsk4Filter !== 'all'
      ? lessons.filter((l) => l.volume === hsk4Filter)
      : lessons;

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#FCF8F0]/95 dark:bg-[#161B24]/95">
      <div className="px-4 py-3.5 border-b border-[#E8DEC9] dark:border-[#252E3D] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <ChineseSealStamp character="课" size="sm" />
          <div className="min-w-0">
            <h2 className="hanzi-serif text-sm font-bold text-[#231A14] dark:text-slate-100 truncate">
              {course === 'hsk4' ? t.tocTitleHsk4 : t.tocTitle}
            </h2>
            <p className="text-xs text-[#7A6856] dark:text-slate-400 truncate mt-0.5">
              {course === 'hsk4' ? t.tocSummaryHsk4 : t.tocSummary}
            </p>
          </div>
        </div>
        <motion.button
          whileTap={{ scale: 0.92 }}
          type="button"
          onClick={onCloseMobile}
          aria-label={t.cancel}
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-[#867462] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-100 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D] cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </motion.button>
      </div>

      {/* 2-Option Course Selector inside Sidebar */}
      <div className="px-2.5 pt-2.5 space-y-2 shrink-0">
        <div
          role="group"
          aria-label={t.chooseCourseLabel}
          className="grid grid-cols-2 gap-1 bg-[#EFE6D5] dark:bg-[#11161F] p-1 rounded-xl border border-[#E2D5BE] dark:border-[#252E3D]"
        >
          <button
            type="button"
            onClick={() => onChangeCourse('hsk3')}
            aria-pressed={course === 'hsk3'}
            className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              course === 'hsk3'
                ? 'bg-crimson-600 text-white shadow-xs'
                : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-200'
            }`}
          >
            {t.courseHsk3Short}
          </button>
          <button
            type="button"
            onClick={() => onChangeCourse('hsk4')}
            aria-pressed={course === 'hsk4'}
            className={`min-h-[34px] px-2 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              course === 'hsk4'
                ? 'bg-jade-600 text-white shadow-xs'
                : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-200'
            }`}
          >
            {t.courseHsk4Short}
          </button>
        </div>

        {course === 'hsk4' && (
          <div className="grid grid-cols-3 gap-1 bg-[#F4EDE0]/80 dark:bg-[#11161F]/80 p-1 rounded-xl border border-[#E5D8C1] dark:border-[#252E3D]">
            {(['all', '4A', '4B'] as const).map((vol) => (
              <button
                key={vol}
                type="button"
                onClick={() => setHsk4Filter(vol)}
                aria-pressed={hsk4Filter === vol}
                className={`py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                  hsk4Filter === vol
                    ? 'bg-[#FFFDF9] dark:bg-[#232C3B] text-[#231A14] dark:text-slate-100 shadow-xs border border-[#DFD2BC] dark:border-[#364458]'
                    : 'text-[#7A6856] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-200'
                }`}
              >
                {vol === 'all' ? t.filterAll20 : vol === '4A' ? t.vol4AButton : t.vol4BButton}
              </button>
            ))}
          </div>
        )}

        <motion.button
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => {
            onOpenMockTest();
            onCloseMobile();
          }}
          className={`w-full px-3 py-2.5 rounded-xl text-start flex items-center justify-between gap-2 transition-colors cursor-pointer border ${
            isMockView
              ? 'bg-crimson-600 border-crimson-600 text-white shadow-xs'
              : 'bg-crimson-50/85 dark:bg-rose-950/40 border-crimson-200 dark:border-rose-500/35 text-crimson-800 dark:text-rose-200 hover:bg-crimson-100/80 dark:hover:bg-rose-950/65'
          }`}
        >
          <span className="flex items-center gap-2 min-w-0">
            <ClipboardCheck className="w-4 h-4 shrink-0" />
            <span className="text-xs sm:text-sm font-bold truncate">{t.navMockTest}</span>
          </span>
          <span
            className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${
              isMockView
                ? 'bg-white/20 text-white'
                : 'bg-[#FFFDF9] dark:bg-[#1E2532] text-crimson-700 dark:text-rose-300 border border-crimson-200/70 dark:border-rose-500/30'
            }`}
          >
            AI
          </span>
        </motion.button>

        <div className="grid grid-cols-2 gap-1.5">
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => {
              onOpenPreTestReview();
              onCloseMobile();
            }}
            className={`px-2.5 py-2 rounded-xl text-start flex items-center gap-1.5 transition-colors cursor-pointer border ${
              isPreTestView
                ? 'bg-[#2C2118] dark:bg-crimson-600 border-[#2C2118] dark:border-crimson-600 text-white shadow-xs'
                : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D]'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span className="text-[11px] font-bold truncate">{t.navPreTestReview}</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={() => {
              onOpenFastTrack();
              onCloseMobile();
            }}
            className={`px-2.5 py-2 rounded-xl text-start flex items-center gap-1.5 transition-colors cursor-pointer border ${
              isFastTrackView
                ? 'bg-jade-600 border-jade-600 text-white shadow-xs'
                : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-300" />
            <span className="text-[11px] font-bold truncate">{t.navFastTrack}</span>
          </motion.button>
        </div>

        <motion.button
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => {
            onOpenWorkbook();
            onCloseMobile();
          }}
          className={`w-full px-3 py-2 rounded-xl text-start flex items-center justify-between gap-2 transition-colors cursor-pointer border ${
            isWorkbookView
              ? 'bg-jade-600 border-jade-600 text-white shadow-xs'
              : 'bg-[#FFFDF9] dark:bg-[#1C2330] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D]'
          }`}
        >
          <span className="flex items-center gap-2 min-w-0">
            <BookMarked
              className={`w-4 h-4 shrink-0 ${
                isWorkbookView ? 'text-white' : 'text-jade-600 dark:text-emerald-300'
              }`}
            />
            <span className="text-xs font-bold truncate">
              {course === 'hsk4' ? getHsk4WorkbookUi(locale).navLabelShort : t.navWorkbook}
            </span>
          </span>
          <span
            className={`font-mono text-[10px] font-bold shrink-0 ${
              isWorkbookView ? 'text-white/90' : 'text-[#8E7D6A] dark:text-slate-400'
            }`}
          >
            {course === 'hsk4' ? '21' : '18'}
          </span>
        </motion.button>
      </div>

      <nav aria-label={t.tocTitle} className="flex-1 overflow-y-auto p-2.5 space-y-1">
        {visibleLessons.map((lesson) => {
          const isActive = !isSpecialView && lesson.id === currentLessonId;
          const mastery = getLessonMastery(lesson);
          const isHsk4 = lesson.course === 'hsk4';
          const subtitle =
            locale === 'zh'
              ? lesson.titlePy
              : getLessonLocalizedMeta(locale, lesson.id, lesson.course ?? 'hsk3').title;
          const isComplete = mastery.percentage === 100 && mastery.totalCount > 0;

          return (
            <motion.button
              whileTap={{ scale: 0.98 }}
              key={`${lesson.course ?? 'hsk3'}_${lesson.id}`}
              type="button"
              onClick={() => {
                onSelectLesson(lesson.id);
                onCloseMobile();
              }}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full text-start px-3 py-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-2.5 ${
                isActive
                  ? isHsk4
                    ? 'bg-jade-50 dark:bg-[#162922] text-jade-800 dark:text-slate-100 ring-1 ring-jade-500/50 dark:ring-emerald-400/50'
                    : 'bg-crimson-50 dark:bg-[#232C3B] text-crimson-800 dark:text-slate-100 ring-1 ring-crimson-200 dark:ring-rose-400/50'
                  : 'text-[#3A2D22] dark:text-slate-200 hover:bg-[#F0E6D2]/85 dark:hover:bg-[#1E2633]'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0 flex-1">
                <div className="w-7 shrink-0 pt-0.5 flex flex-col items-start">
                  <span
                    className={`font-mono text-xs font-bold tabular-nums ${
                      isActive
                        ? isHsk4
                          ? 'text-jade-700 dark:text-emerald-300'
                          : 'text-crimson-600 dark:text-rose-300'
                        : 'text-[#8E7D6A] dark:text-slate-400'
                    }`}
                  >
                    {String(lesson.id).padStart(2, '0')}
                  </span>
                  {isHsk4 && lesson.volume && (
                    <span className="font-mono text-[9px] font-semibold text-jade-700/80 dark:text-emerald-300/80 leading-none">
                      {lesson.volume}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="hanzi text-sm font-semibold truncate text-[#231A14] dark:text-slate-100">
                    {lesson.titleCn}
                  </p>
                  <p
                    className="text-[11px] text-[#7A6856] dark:text-slate-400 truncate mt-0.5"
                    dir={locale === 'zh' ? 'ltr' : localeConfig.dir}
                  >
                    {subtitle}
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-1">
                {isComplete ? (
                  <CheckCircle2 className="w-4 h-4 text-jade-600 dark:text-emerald-400" />
                ) : (
                  <span
                    className={`font-mono text-[11px] tabular-nums font-medium ${
                      mastery.percentage > 0
                        ? 'text-jade-600 dark:text-emerald-400'
                        : 'text-[#9B8976] dark:text-slate-400'
                    }`}
                  >
                    {mastery.percentage}%
                  </span>
                )}
              </div>
            </motion.button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#E8DEC9] dark:border-[#252E3D] bg-[#F4EDE0]/75 dark:bg-[#131820] space-y-3 shrink-0">
        <div>
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-[#3A2D22] dark:text-slate-200">
              {t.courseMastery}
            </span>
            <span className="font-mono tabular-nums text-[#6E5C4B] dark:text-slate-300 font-medium">
              {overallStats.totalMastered}/{overallStats.totalWords} ({overallStats.percentage}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#E3D6BE] dark:bg-[#252F3F] overflow-hidden">
            <motion.div
              className="h-full bg-crimson-600 dark:bg-rose-400 rounded-full"
              initial={false}
              animate={{ width: `${overallStats.percentage}%` }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 text-xs">
          <span className="flex items-center gap-1.5 text-[#7A6856] dark:text-slate-400 font-medium">
            <Volume2 className="w-3.5 h-3.5 text-[#8E7D6A] dark:text-slate-400" />
            <span>{t.ttsVoiceLabel}</span>
          </span>
          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onRequestReset}
            className="flex items-center gap-1 text-[#7A6856] dark:text-slate-400 hover:text-crimson-600 dark:hover:text-rose-300 font-medium transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.resetProgress}</span>
          </motion.button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-76 shrink-0">
        <div className="sticky top-22 h-[calc(100vh-6.5rem)] rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] overflow-hidden shadow-xs backdrop-blur-sm">
          {sidebarContent}
        </div>
      </aside>

      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-slate-950/65 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: isRtl ? 320 : -320 }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? 320 : -320 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-80 max-w-[85vw] h-full shadow-2xl z-10 overflow-hidden border-e border-[#DFD2BC] dark:border-[#2B3544]"
            >
              {sidebarContent}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
