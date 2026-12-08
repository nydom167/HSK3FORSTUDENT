import React from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  ClipboardCheck,
  Menu,
  Moon,
  Music,
  Search,
  Star,
  Sun,
  VolumeX,
  X,
} from 'lucide-react';
import { useI18n } from '../hooks/useI18n';
import { useTheme } from '../hooks/useTheme';
import { CreatorCreditBadge } from './CreatorCredit';
import { LanguageSelector } from './LanguageSelector';
import type { CourseId } from '../types/hsk';

interface HeaderProps {
  course?: CourseId;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
  starredCount: number;
  isStarredView: boolean;
  onToggleStarredView: () => void;
  isMockView: boolean;
  onToggleMockView: () => void;
  bgmPlaying: boolean;
  onToggleBgm: () => void;
  onGoHome: () => void;
  onOpenMobileSidebar: () => void;
  onAutoResetLanguage: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  course = 'hsk3',
  searchQuery,
  onSearchChange,
  onClearSearch,
  starredCount,
  isStarredView,
  onToggleStarredView,
  isMockView,
  onToggleMockView,
  bgmPlaying,
  onToggleBgm,
  onGoHome,
  onOpenMobileSidebar,
  onAutoResetLanguage,
}) => {
  const { t } = useI18n();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 bg-[#FAF5EB]/95 dark:bg-[#11161F]/95 backdrop-blur-md border-t-2 border-t-crimson-600/85 dark:border-t-amber-500/45 border-b border-[#DFD2BC] dark:border-[#2B3544] transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 lg:py-0 lg:h-16 flex flex-wrap lg:flex-nowrap items-center justify-between gap-x-2 sm:gap-x-3 gap-y-2">
        {/* Left: Mobile/Tablet Menu + Temple Brand + Subtle Credit Badge */}
        <div className="order-1 flex items-center gap-2 min-w-0 shrink">
          <motion.button
            whileTap={{ scale: 0.93 }}
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label={t.tocTitle}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-[#DFD2BC]/70 dark:border-[#2B3544] bg-[#FFFDF9]/80 dark:bg-[#18202C] text-[#5E4E40] dark:text-slate-200 hover:bg-[#EFE6D5] dark:hover:bg-[#1E2634] transition-colors cursor-pointer shrink-0"
          >
            <Menu className="w-5 h-5" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.96 }}
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2 sm:gap-2.5 text-start group cursor-pointer focus-visible:outline-2 focus-visible:outline-crimson-600 rounded-xl pe-1 min-w-0"
          >
            <span className="relative w-9 h-9 rounded-lg bg-crimson-600 text-white flex items-center justify-center shadow-xs group-hover:bg-crimson-700 transition-colors shrink-0 ring-1 ring-inset ring-amber-200/35">
              {/* Subtle Curved Temple Eave Silhouette above Book */}
              <svg
                viewBox="0 0 36 10"
                className="absolute -top-1.5 inset-x-0 w-9 h-2.5 text-bronze-500 dark:text-amber-400 pointer-events-none"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M1 8 Q18 2 35 8 L31 9 Q18 5 5 9 Z" />
              </svg>
              <BookOpen className="w-4.5 h-4.5" />
            </span>
            <span className="hidden min-[420px]:inline hanzi-serif font-bold text-sm sm:text-base lg:text-lg text-[#231A14] dark:text-slate-100 truncate tracking-tight">
              {course === 'hsk4' ? '新HSK教程4' : t.brandTitle}
            </span>
          </motion.button>

          <CreatorCreditBadge variant="header" />
        </div>

        {/* Right Actions: Comfortable touch buttons with crisp spacing on mobile & tablet */}
        <div className="order-2 lg:order-3 flex items-center gap-1 sm:gap-2 shrink-0">
          <LanguageSelector onAutoReset={onAutoResetLanguage} />

          {/* Background Music Toggle (Open / Close) */}
          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={onToggleBgm}
            aria-pressed={bgmPlaying}
            aria-label={t.bgmAriaLabel}
            title={bgmPlaying ? t.bgmOpenLabel : t.bgmCloseLabel}
            className={`h-10 min-w-10 px-2.5 xl:px-3 flex items-center justify-center gap-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              bgmPlaying
                ? 'bg-bronze-100 dark:bg-teal-950/60 border-bronze-400 dark:border-teal-500/60 text-bronze-800 dark:text-teal-200 shadow-xs'
                : 'bg-[#FFFDF9] dark:bg-[#18202C] border-[#DFD2BC] dark:border-[#2B3544] text-[#5E4E40] dark:text-slate-200 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D]'
            }`}
          >
            {bgmPlaying ? (
              <Music className="w-4 h-4 text-bronze-600 dark:text-teal-300 shrink-0" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#867462] dark:text-slate-400 shrink-0" />
            )}
            <span className="hidden xl:inline">
              {bgmPlaying ? t.bgmOpenLabel : t.bgmCloseLabel}
            </span>
          </motion.button>

          {/* Light / Dark Mode Toggle */}
          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={toggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? t.themeLightLabel : t.themeDarkLabel}
            title={isDark ? t.themeLightLabel : t.themeDarkLabel}
            className="h-10 min-w-10 px-2.5 xl:px-3 flex items-center justify-center gap-1.5 rounded-xl text-xs font-semibold border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#18202C] text-[#5E4E40] dark:text-slate-200 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-300 shrink-0" />
            ) : (
              <Moon className="w-4 h-4 text-bronze-600 shrink-0" />
            )}
            <span className="hidden xl:inline">
              {isDark ? t.themeLightLabel : t.themeDarkLabel}
            </span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onToggleMockView}
            aria-pressed={isMockView}
            aria-label={t.navMockTest}
            title={t.navMockTest}
            className={`h-10 min-w-10 px-2.5 lg:px-3 flex items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isMockView
                ? 'bg-crimson-600 border-crimson-600 text-white shadow-xs'
                : 'bg-[#FFFDF9] dark:bg-[#18202C] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-100 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D]'
            }`}
          >
            <ClipboardCheck className="w-4 h-4 shrink-0" />
            <span className="hidden lg:inline">{t.navMockTest}</span>
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.95 }}
            type="button"
            onClick={onToggleStarredView}
            aria-pressed={isStarredView}
            aria-label={t.starredButton}
            title={t.starredButton}
            className={`h-10 min-w-10 px-2.5 sm:px-3 flex items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isStarredView
                ? 'bg-bronze-100 dark:bg-amber-950/60 border-bronze-400 dark:border-amber-500/60 text-bronze-800 dark:text-amber-200'
                : 'bg-[#FFFDF9] dark:bg-[#18202C] border-[#DFD2BC] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-100 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D]'
            }`}
          >
            <Star
              className={`w-4 h-4 shrink-0 ${
                isStarredView || starredCount > 0
                  ? 'text-bronze-500 dark:text-amber-400 fill-bronze-400 dark:fill-amber-400'
                  : 'text-[#8E7D6A] dark:text-slate-400'
              }`}
            />
            <span className="hidden xl:inline">{t.starredButton}</span>
            <span className="tabular-nums font-semibold text-xs text-[#6E5C4B] dark:text-slate-300">
              {starredCount}
            </span>
          </motion.button>
        </div>

        {/* Search: Full width row on mobile & portrait tablet (< lg), centered inline on landscape tablet/desktop (lg+) */}
        <div className="order-3 lg:order-2 basis-full lg:basis-auto lg:flex-1 lg:min-w-[180px] lg:max-w-[260px] xl:max-w-sm min-w-0">
          <div className="relative">
            <Search className="w-4 h-4 text-[#867462] dark:text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full h-10 ps-9 pe-10 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#F4EDE0]/90 dark:bg-[#18202C] text-xs sm:text-sm text-[#231A14] dark:text-slate-100 placeholder:text-[#8E7D6A] dark:placeholder:text-slate-400 focus:bg-[#FFFDF9] dark:focus:bg-[#1E2736] focus:border-crimson-500 dark:focus:border-rose-400 focus:outline-none transition-colors"
            />
            {searchQuery.trim().length > 0 && (
              <motion.button
                whileTap={{ scale: 0.9 }}
                type="button"
                onClick={onClearSearch}
                aria-label={t.clearSearch}
                className="absolute end-1.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg text-[#867462] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-100 hover:bg-[#E7DAC4]/60 dark:hover:bg-[#2B3544] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
