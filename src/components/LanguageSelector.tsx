import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Globe, Sparkles, X } from 'lucide-react';
import { useI18n } from '../hooks/useI18n';
import type { LocaleCode } from '../types/hsk';

interface LanguageSelectorProps {
  onAutoReset?: () => void;
}

interface PopoverCoords {
  top: number;
  left: number;
  width: number;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onAutoReset }) => {
  const { locale, localeConfig, source, browserTag, t, setLocale, resetToAutoDetect, allLocales } =
    useI18n();
  const [open, setOpen] = useState(false);
  const [isCompactViewport, setIsCompactViewport] = useState(false);
  const [coords, setCoords] = useState<PopoverCoords>({ top: 72, left: 12, width: 320 });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback(() => {
    if (typeof window === 'undefined') return;
    const compact = window.innerWidth < 1024;
    setIsCompactViewport(compact);

    if (!compact && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      const panelWidth = Math.min(320, window.innerWidth - 24);
      const isRtl = document.documentElement.dir === 'rtl';
      const preferredLeft = isRtl ? rect.left : rect.right - panelWidth;
      const clampedLeft = Math.max(12, Math.min(preferredLeft, window.innerWidth - panelWidth - 12));
      setCoords({
        top: Math.min(rect.bottom + 8, window.innerHeight - 120),
        left: clampedLeft,
        width: panelWidth,
      });
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePosition();

    const handleResize = () => updatePosition();
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (triggerRef.current?.contains(target)) return;
      if (panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize, true);
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize, true);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open, updatePosition]);

  const handleSelect = (code: LocaleCode) => {
    setLocale(code);
    setOpen(false);
  };

  const handleAuto = () => {
    resetToAutoDetect();
    setOpen(false);
    onAutoReset?.();
  };

  const renderPanelContent = (compact: boolean) => (
    <>
      <div className="px-4 py-3 border-b border-[#E8DEC9] dark:border-[#252E3D] bg-[#F4EDE0]/85 dark:bg-[#1C2330] flex items-center justify-between gap-2.5 shrink-0">
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-slate-100 truncate">
            {t.languageLabel}
          </p>
          <p className="text-[11px] text-[#7A6856] dark:text-slate-400 truncate">
            {t.browserDetectedHint}: <span className="font-mono">{browserTag}</span>
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handleAuto}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer touch-manipulation active:scale-95 flex items-center gap-1.5 ${
              source === 'auto'
                ? 'bg-jade-50 dark:bg-emerald-950/60 text-jade-700 dark:text-emerald-300 border border-jade-500/40 dark:border-emerald-500/40'
                : 'bg-[#FFFDF9] dark:bg-[#161B24] text-[#5E4E40] dark:text-slate-300 border border-[#DFD2BC] dark:border-[#2B3544] hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]'
            }`}
            title={t.useBrowserAuto}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{t.autoDetectedBadge}</span>
          </button>

          {compact && (
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.closeLabel}
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#161B24] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D] transition-colors cursor-pointer touch-manipulation active:scale-95"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div
        className={`overflow-y-auto overscroll-contain touch-pan-y p-2 space-y-1 ${
          compact ? 'flex-1 max-h-[62dvh]' : 'max-h-80'
        }`}
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {allLocales.map((item) => {
          const isSelected = item.code === locale;
          return (
            <button
              key={item.code}
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => handleSelect(item.code)}
              className={`w-full text-start px-3.5 py-2.5 min-h-[48px] rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer touch-manipulation active:scale-[0.99] ${
                isSelected
                  ? 'bg-crimson-50 dark:bg-rose-950/55 text-crimson-700 dark:text-rose-200 ring-1 ring-inset ring-crimson-200 dark:ring-rose-500/40'
                  : 'hover:bg-[#F0E6D2]/85 dark:hover:bg-[#212936] active:bg-[#E8DEC9] dark:active:bg-[#283242] text-[#3A2D22] dark:text-slate-200'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-[#8A7764] dark:text-slate-400 w-8 shrink-0">
                    {item.countryCode}
                  </span>
                  <span className="text-sm font-semibold truncate">{item.nativeName}</span>
                </div>
                <p className="text-xs text-[#7A6856] dark:text-slate-400 truncate ps-10.5">
                  {item.regionLabel}
                </p>
              </div>
              {isSelected && (
                <Check className="w-4.5 h-4.5 text-crimson-600 dark:text-rose-300 shrink-0" />
              )}
            </button>
          );
        })}
      </div>
    </>
  );

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          if (!open) updatePosition();
          setOpen((prev) => !prev);
        }}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t.languageLabel}
        className="h-10 min-w-10 flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 rounded-xl text-xs sm:text-sm font-medium border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9] dark:bg-[#18202C] hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D] active:scale-95 text-[#3A2D22] dark:text-slate-100 transition-all cursor-pointer touch-manipulation whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-crimson-600"
      >
        <Globe className="w-4 h-4 text-bronze-600 dark:text-teal-300 shrink-0" />
        <span className="hidden xl:inline max-w-[120px] truncate">{localeConfig.nativeName}</span>
        <span className="xl:hidden font-mono text-xs">{localeConfig.countryCode}</span>
        <ChevronDown
          className={`hidden min-[390px]:block w-3.5 h-3.5 text-[#867462] dark:text-slate-400 transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {open &&
              (isCompactViewport ? (
                <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-4">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 bg-black/45 backdrop-blur-[2px] touch-none"
                    aria-hidden="true"
                  />

                  <motion.div
                    ref={panelRef}
                    initial={{ opacity: 0, y: 24, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    role="listbox"
                    aria-label={t.languageLabel}
                    className="relative z-10 w-full sm:max-w-md max-h-[82dvh] flex flex-col bg-[#FCF8F0] dark:bg-[#161B24] rounded-t-3xl sm:rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] shadow-2xl overflow-hidden pb-[env(safe-area-inset-bottom)]"
                  >
                    {renderPanelContent(true)}
                  </motion.div>
                </div>
              ) : (
                <motion.div
                  ref={panelRef}
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  role="listbox"
                  aria-label={t.languageLabel}
                  style={{
                    position: 'fixed',
                    top: coords.top,
                    left: coords.left,
                    width: coords.width,
                  }}
                  className="z-[80] bg-[#FCF8F0] dark:bg-[#161B24] rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] shadow-xl overflow-hidden"
                >
                  {renderPanelContent(false)}
                </motion.div>
              ))}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};
