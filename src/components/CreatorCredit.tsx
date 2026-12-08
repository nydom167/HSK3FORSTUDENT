import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Award, BookOpen, Globe2, GraduationCap, Sparkles, User, X } from 'lucide-react';
import { DragonCompanionSvg, JadeRabbitCompanionSvg } from './TempleMotifs';

interface CreatorModalProps {
  open: boolean;
  onClose: () => void;
}

export const CreatorSpotlightModal: React.FC<CreatorModalProps> = ({ open, onClose }) => {
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[105] flex justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Creator Profile - Ny Oudom (王晨光)"
            className="relative z-10 w-full max-w-lg my-auto rounded-3xl border-2 border-bronze-400/70 dark:border-amber-400/40 bg-gradient-to-b from-[#FCF8F0] via-[#FAF3E4] to-[#F3E6CE] dark:from-[#161C26] dark:via-[#18202C] dark:to-[#131923] shadow-2xl overflow-hidden"
          >
            {/* Imperial Crimson Top Trim */}
            <div className="h-1.5 bg-gradient-to-r from-crimson-700 via-crimson-500 to-bronze-500" />

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  {/* Traditional Cinnabar Seal */}
                  <div className="w-13 h-13 rounded-xl bg-crimson-600 text-[#FFF8EE] border-2 border-crimson-800/80 ring-2 ring-bronze-300/60 dark:ring-amber-300/30 shadow-md flex flex-col items-center justify-center leading-none shrink-0">
                    <span className="hanzi-serif text-base font-bold">王晨</span>
                    <span className="hanzi-serif text-base font-bold">光印</span>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-crimson-700 dark:text-rose-300">
                      Creator Profile · 作者简介
                    </p>
                    <h2 className="hanzi-serif text-xl sm:text-2xl font-bold text-[#231A14] dark:text-slate-100">
                      Ny Oudom · <span className="hanzi-serif">王晨光</span>
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="w-9 h-9 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#1E2634] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EFE6D5] dark:hover:bg-[#273142] flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Animated Companions Flanking Course Title */}
              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9]/85 dark:bg-[#11161F]/80 p-3.5 flex items-center justify-between gap-2">
                <div className="w-12 h-12 shrink-0">
                  <DragonCompanionSvg reduced={prefersReducedMotion} />
                </div>
                <div className="text-center min-w-0">
                  <p className="hanzi-serif text-lg sm:text-xl font-bold text-crimson-700 dark:text-rose-300">
                    新HSK教程 3 &amp; 4
                  </p>
                  <p className="text-xs font-medium text-[#6E5C4B] dark:text-slate-300 mt-0.5">
                    Interactive Chinese Study Hub · 互动中文学习平台
                  </p>
                </div>
                <div className="w-12 h-12 shrink-0">
                  <JadeRabbitCompanionSvg reduced={prefersReducedMotion} />
                </div>
              </div>

              {/* Detailed Bilingual Profile (English & Chinese only, no pinyin) */}
              <div className="rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9]/75 dark:bg-[#192230]/80 p-3.5 sm:p-4 space-y-2.5 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <User className="w-4 h-4 text-crimson-600 dark:text-rose-300 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400">
                      Name &amp; Age · 姓名与年龄
                    </p>
                    <p className="font-semibold text-[#231A14] dark:text-slate-100">
                      Ny Oudom (王晨光) · 18 years old (18岁)
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#E8DEC9] dark:border-[#263142] pt-2.5 flex items-start gap-2.5">
                  <GraduationCap className="w-4 h-4 text-jade-600 dark:text-emerald-300 shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400">
                      University &amp; Program · 学校与专业
                    </p>
                    <p className="font-semibold text-[#231A14] dark:text-slate-100">
                      Guizhou Normal University · 贵州师范大学
                    </p>
                    <p className="text-[#5E4E40] dark:text-slate-300 mt-0.5">
                      Chinese Language Program · 汉语语言项目
                    </p>
                  </div>
                </div>
              </div>

              {/* Grammar-Checked Bilingual Bio (English & Chinese) */}
              <div className="space-y-2 text-xs sm:text-sm text-[#3A2D22] dark:text-slate-200 leading-relaxed">
                <p>
                  Created by <strong className="text-crimson-700 dark:text-rose-300">Ny Oudom (王晨光)</strong>, an 18-year-old student in the Chinese Language Program at <strong className="text-[#231A14] dark:text-slate-100">Guizhou Normal University (贵州师范大学)</strong>, to help learners master HSK Level 3 and HSK Level 4 interactively.
                </p>
                <p className="hanzi text-[#5E4E40] dark:text-slate-300">
                  由18岁就读于贵州师范大学汉语语言项目的学生 Ny Oudom（王晨光）用心制作，旨在帮助学习者通过互动方式掌握新HSK三级与四级课程内容。
                </p>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="rounded-xl bg-[#F4EDE0]/80 dark:bg-[#1C2432] border border-[#E2D4BC] dark:border-[#2B3544] p-2.5 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-crimson-600 dark:text-rose-300 shrink-0" />
                    <span className="text-xs font-semibold">38 Lessons · 38课</span>
                  </div>
                  <div className="rounded-xl bg-[#F4EDE0]/80 dark:bg-[#1C2432] border border-[#E2D4BC] dark:border-[#2B3544] p-2.5 flex items-center gap-2">
                    <Globe2 className="w-4 h-4 text-jade-600 dark:text-emerald-300 shrink-0" />
                    <span className="text-xs font-semibold">12 Locales · 多语支持</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full min-h-[42px] rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Continue Studying · 继续学习
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

interface CreatorBadgeProps {
  variant?: 'banner' | 'header';
}

export const CreatorCreditBadge: React.FC<CreatorBadgeProps> = ({ variant = 'banner' }) => {
  const [modalOpen, setModalOpen] = useState(false);

  if (variant === 'header') {
    return (
      <>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          type="button"
          onClick={() => setModalOpen(true)}
          title="Created by Ny Oudom (王晨光) · Guizhou Normal University (贵州师范大学)"
          className="hidden xl:inline-flex items-center gap-2 px-2.5 py-1 rounded-xl border border-bronze-400/70 dark:border-amber-400/35 bg-gradient-to-r from-[#FDF6E8] via-[#FAF0DA] to-[#F5E6C6] dark:from-[#211A18] dark:via-[#1F2330] dark:to-[#1B2230] text-[11px] font-bold text-[#3A2518] dark:text-amber-100 shadow-xs hover:border-crimson-500/70 dark:hover:border-rose-400/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="w-4.5 h-4.5 rounded-sm bg-crimson-600 text-[#FFF8EE] hanzi-serif text-[10px] font-bold inline-flex items-center justify-center leading-none ring-1 ring-amber-200/45 shadow-2xs"
          >
            王
          </span>
          <span className="tracking-tight">
            By <span className="text-crimson-700 dark:text-rose-300">Ny Oudom</span> · 王晨光
          </span>
        </motion.button>
        <CreatorSpotlightModal open={modalOpen} onClose={() => setModalOpen(false)} />
      </>
    );
  }

  return (
    <>
      <motion.button
        whileHover={{ y: -1, scale: 1.015 }}
        whileTap={{ scale: 0.97 }}
        type="button"
        onClick={() => setModalOpen(true)}
        className="group relative inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-xl border border-bronze-400/80 dark:border-amber-400/40 bg-gradient-to-r from-[#FFF9EE] via-[#FBF0D9] to-[#F6E5C1] dark:from-[#241B19] dark:via-[#1D2330] dark:to-[#221F2A] text-xs font-semibold text-[#2E2016] dark:text-amber-100 shadow-sm hover:shadow-md hover:border-crimson-500/80 dark:hover:border-rose-400/60 transition-all cursor-pointer touch-manipulation overflow-hidden"
      >
        {/* Animated Subtle Golden Sheen */}
        <span
          aria-hidden="true"
          className="creator-sheen pointer-events-none absolute inset-y-0 -start-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/45 dark:via-amber-200/15 to-transparent -skew-x-12"
        />

        {/* Traditional Cinnabar Chop Seal */}
        <span
          aria-hidden="true"
          className="relative z-10 w-5 h-5 rounded-md bg-crimson-600 text-[#FFF8EE] hanzi-serif text-[11px] font-bold inline-flex items-center justify-center leading-none border border-crimson-800/80 ring-1 ring-amber-200/50 shadow-2xs shrink-0"
        >
          印
        </span>

        <span className="relative z-10 flex items-center gap-1.5">
          <span className="text-[11px] font-medium text-[#7A5D3B] dark:text-amber-200/80">
            Created by
          </span>
          <span className="font-bold text-crimson-700 dark:text-rose-300 tracking-tight">
            Ny Oudom
          </span>
          <span className="text-bronze-500 dark:text-amber-400/70" aria-hidden="true">
            ·
          </span>
          <span className="hanzi-serif font-bold text-[#231A14] dark:text-amber-100">
            王晨光
          </span>
        </span>

        <span className="relative z-10 hidden sm:inline-flex items-center gap-1 text-[10px] font-semibold text-jade-700 dark:text-emerald-300 ps-1.5 border-s border-bronze-300/70 dark:border-slate-600">
          <Sparkles className="w-3 h-3" />
          <span>18 · 贵州师范大学</span>
        </span>
      </motion.button>
      <CreatorSpotlightModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export const CreatorFooterCard: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <motion.button
        whileHover={{ y: -1 }}
        whileTap={{ scale: 0.98 }}
        type="button"
        onClick={() => setModalOpen(true)}
        className="group relative w-full sm:w-auto inline-flex items-center gap-3 px-3.5 sm:px-4 py-2.5 rounded-2xl border border-bronze-400/75 dark:border-amber-400/35 bg-gradient-to-r from-[#FFF9EE] via-[#F9EDD4] to-[#F3E1BC] dark:from-[#1F1A1B] dark:via-[#1A2230] dark:to-[#1F2433] shadow-xs hover:shadow-md hover:border-crimson-500/75 dark:hover:border-rose-400/60 transition-all cursor-pointer overflow-hidden text-start"
      >
        <span
          aria-hidden="true"
          className="creator-sheen pointer-events-none absolute inset-y-0 -start-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/40 dark:via-amber-200/12 to-transparent -skew-x-12"
        />

        <span
          aria-hidden="true"
          className="relative z-10 w-9 h-9 rounded-lg bg-crimson-600 text-[#FFF8EE] hanzi-serif text-xs font-bold flex flex-col items-center justify-center leading-none border border-crimson-800/80 ring-1 ring-amber-200/45 shadow-xs shrink-0"
        >
          <span>王晨</span>
          <span className="text-[9px]">光印</span>
        </span>

        <div className="relative z-10 min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm font-bold text-[#231A14] dark:text-slate-100">
            <span className="text-crimson-700 dark:text-rose-300">Created by Ny Oudom</span>
            <span className="text-bronze-500 dark:text-amber-300" aria-hidden="true">
              ·
            </span>
            <span className="hanzi-serif">王晨光</span>
            <span className="text-xs font-semibold text-[#7A5D3B] dark:text-amber-200/80">
              (18岁)
            </span>
          </div>
          <p className="text-[11px] font-medium text-[#6E5C4B] dark:text-slate-300 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-bronze-600 dark:text-amber-300 shrink-0" />
            <span>
              Chinese Language Program · Guizhou Normal University (贵州师范大学 · 汉语语言项目)
            </span>
          </p>
        </div>
      </motion.button>
      <CreatorSpotlightModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};
