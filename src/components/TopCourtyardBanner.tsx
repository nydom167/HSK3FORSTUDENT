import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BookOpen, GraduationCap, Sparkles } from 'lucide-react';
import { useI18n } from '../hooks/useI18n';
import type { CourseId } from '../types/hsk';
import { CreatorCreditBadge } from './CreatorCredit';
import {
  ChineseSealStamp,
  CraneCompanionSvg,
  CurvedEaveAccent,
  DragonCompanionSvg,
  JadeRabbitCompanionSvg,
  KoiCompanionSvg,
  LionCubsCompanionSvg,
} from './TempleMotifs';

interface TopCourtyardBannerProps {
  course: CourseId;
  onChangeCourse: (course: CourseId) => void;
  onGoHome: () => void;
  onOpenWelcome: () => void;
}

const TopPandaMascot: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 110 100" className="w-full h-full overflow-visible" aria-hidden="true">
    <motion.g
      animate={reduced ? undefined : { y: [0, -3, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <ellipse cx="55" cy="70" rx="20" ry="16" fill="#FFFDF9" stroke="#2D241E" strokeWidth="1.6" />
      <path d="M36 66 C42 58, 68 58, 74 66 C71 71, 39 71, 36 66 Z" fill="#231F20" />
      <path d="M42 58 Q55 64 68 58 L65 63 Q55 68 45 63 Z" fill="#B42B1E" />
      <motion.g
        style={{ transformOrigin: '72px 66px' }}
        animate={reduced ? undefined : { rotate: [0, 14, -4, 16, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut' }}
      >
        <ellipse cx="78" cy="58" rx="6.5" ry="8.5" transform="rotate(28 78 58)" fill="#231F20" />
        <circle cx="79" cy="56" r="2.6" fill="#F2B5BA" opacity="0.75" />
      </motion.g>
      <circle cx="35" cy="22" r="8.5" fill="#231F20" />
      <circle cx="75" cy="22" r="8.5" fill="#231F20" />
      <ellipse cx="55" cy="40" rx="23" ry="19.5" fill="#FFFDF9" stroke="#2D241E" strokeWidth="1.6" />
      <ellipse cx="45" cy="39" rx="6.5" ry="7.8" transform="rotate(-14 45 39)" fill="#231F20" />
      <ellipse cx="65" cy="39" rx="6.5" ry="7.8" transform="rotate(14 65 39)" fill="#231F20" />
      <circle cx="46" cy="38" r="2.5" fill="#FFFFFF" />
      <circle cx="64" cy="38" r="2.5" fill="#FFFFFF" />
      <circle cx="46.8" cy="37.4" r="1" fill="#231A14" />
      <circle cx="63.2" cy="37.4" r="1" fill="#231A14" />
      <ellipse cx="38" cy="46" rx="3.8" ry="2.1" fill="#F49A9A" opacity="0.7" />
      <ellipse cx="72" cy="46" rx="3.8" ry="2.1" fill="#F49A9A" opacity="0.7" />
      <ellipse cx="55" cy="45" rx="3.2" ry="2.2" fill="#231F20" />
      <path d="M50 49 Q55 53 60 49" fill="none" stroke="#231F20" strokeWidth="1.8" strokeLinecap="round" />
    </motion.g>
  </svg>
);

export const TopCourtyardBanner: React.FC<TopCourtyardBannerProps> = ({
  course,
  onChangeCourse,
  onGoHome,
  onOpenWelcome,
}) => {
  const { t } = useI18n();
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <div className="relative overflow-hidden border-b border-[#DFD2BC]/90 dark:border-[#2B3544] bg-gradient-to-b from-[#F5E9D3]/95 via-[#FAF2E3]/92 to-[#FAF5EB]/95 dark:from-[#121822]/95 dark:via-[#141B26]/95 dark:to-[#11161F]/95 transition-colors">
      {/* Subtle Imperial Top Accent Strip */}
      <div className="h-1 bg-gradient-to-r from-crimson-700 via-bronze-400 to-crimson-700 opacity-85" />

      {/* Subtle Ambient Glow Behind Title */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(194,150,68,0.18),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(251,191,36,0.08),transparent_65%)]"
      />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col items-center gap-2 sm:gap-2.5">
        {/* Main Row: Animated Animals Surrounding Active Course Title */}
        <div className="w-full flex items-center justify-center gap-1.5 sm:gap-4 lg:gap-6">
          {/* Left Animated Animals */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -3, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden md:block w-12 h-11 lg:w-14 lg:h-12"
            >
              <DragonCompanionSvg reduced={prefersReducedMotion} />
            </motion.div>

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="w-8 h-7.5 sm:w-12 sm:h-11 lg:w-13 lg:h-12"
            >
              <TopPandaMascot reduced={prefersReducedMotion} />
            </motion.div>

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -4, 0], x: [0, 3, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block w-10 h-9 lg:w-12 lg:h-11"
            >
              <CraneCompanionSvg reduced={prefersReducedMotion} />
            </motion.div>
          </div>

          {/* Centerpiece Title: 新HSK教程3 / 新HSK教程4 */}
          <motion.button
            type="button"
            onClick={onGoHome}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="relative group flex items-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-5 py-1 sm:py-1.5 rounded-2xl border border-bronze-300/80 dark:border-amber-400/30 bg-[#FFFDF9]/85 dark:bg-[#19212E]/90 shadow-xs hover:border-crimson-500/70 dark:hover:border-rose-400/50 transition-colors cursor-pointer shrink-0"
          >
            <CurvedEaveAccent
              side="left"
              className="hidden sm:block absolute -top-2 -start-3 w-10 h-4 text-bronze-500/60 dark:text-amber-300/35"
            />
            <CurvedEaveAccent
              side="right"
              className="hidden sm:block absolute -top-2 -end-3 w-10 h-4 text-bronze-500/60 dark:text-amber-300/35"
            />

            <ChineseSealStamp character="学" size="sm" />

            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, -1, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="hanzi-serif font-bold text-base min-[380px]:text-lg sm:text-2xl lg:text-[28px] tracking-tight bg-gradient-to-r from-[#231A14] via-crimson-700 to-[#231A14] dark:from-amber-100 dark:via-rose-200 dark:to-amber-100 bg-clip-text text-transparent whitespace-nowrap"
            >
              {course === 'hsk4' ? '新HSK教程4' : '新HSK教程3'}
            </motion.span>
          </motion.button>

          {/* Right Animated Animals */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0">
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 3.2, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
              className="w-8 h-7.5 sm:w-12 sm:h-11 lg:w-13 lg:h-12"
            >
              <JadeRabbitCompanionSvg reduced={prefersReducedMotion} />
            </motion.div>

            <motion.div
              animate={prefersReducedMotion ? undefined : { rotate: [-2, 3, -2] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block w-10 h-9 lg:w-12 lg:h-11"
            >
              <KoiCompanionSvg reduced={prefersReducedMotion} />
            </motion.div>

            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -2.5, 0] }}
              transition={{ duration: 3.8, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden md:block w-12 h-11 lg:w-14 lg:h-12"
            >
              <LionCubsCompanionSvg reduced={prefersReducedMotion} />
            </motion.div>
          </div>
        </div>

        {/* 2-Option Course Selector + Welcome Courtyard Trigger + Creator Credit */}
        <div className="w-full sm:w-auto flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <div
            role="group"
            aria-label={t.chooseCourseLabel}
            className="inline-flex items-center gap-1 bg-[#EFE6D5]/95 dark:bg-[#161E2B]/95 border border-[#DFD2BC] dark:border-[#2C3749] p-1 rounded-xl shadow-xs"
          >
            <button
              type="button"
              onClick={() => onChangeCourse('hsk3')}
              aria-pressed={course === 'hsk3'}
              className={`min-h-[32px] px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                course === 'hsk3'
                  ? 'bg-crimson-600 text-white shadow-xs'
                  : 'text-[#5E4E40] dark:text-slate-300 hover:text-[#231A14] dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{t.bannerCourseHsk3}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeCourse('hsk4')}
              aria-pressed={course === 'hsk4'}
              className={`min-h-[32px] px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                course === 'hsk4'
                  ? 'bg-jade-600 text-white shadow-xs'
                  : 'text-[#5E4E40] dark:text-slate-300 hover:text-[#231A14] dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5 shrink-0" />
              <span>{t.bannerCourseHsk4}</span>
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onOpenWelcome}
            className="min-h-[38px] px-3 py-1 rounded-xl border border-bronze-300/90 dark:border-amber-400/35 bg-[#FFFDF9]/90 dark:bg-[#192230] hover:bg-[#F4E7CE] dark:hover:bg-[#232F42] text-[11px] sm:text-xs font-semibold text-crimson-700 dark:text-amber-200 flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-bronze-600 dark:text-amber-300 shrink-0" />
            <span>{t.welcomeCourtyardButton}</span>
          </motion.button>

          <div className="hidden sm:inline-flex">
            <CreatorCreditBadge variant="banner" />
          </div>
        </div>
      </div>
    </div>
  );
};
