import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  LayoutGrid,
  Repeat,
  Shuffle,
  Sparkles,
  Star,
  Volume2,
} from 'lucide-react';
import { formatTemplate } from '../i18n/translations';
import { useI18n } from '../hooks/useI18n';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import type { Lesson, VocabItem, VocabViewMode } from '../types/hsk';
import {
  getVocabSortUi,
  sortAndGroupWords,
  type WordSortMode,
} from '../utils/pinyinSort';
import { VocabCard } from './VocabCard';
import { HighlightedChineseText } from './HighlightedChineseText';

interface VocabSectionProps {
  lesson: Lesson;
  showPinyin: boolean;
  showMeaning: boolean;
  masteredWords: Record<string, boolean>;
  starredWords: Record<string, boolean>;
  speakingKey: string | null;
  loadingKey?: string | null;
  speechProgress?: number;
  onSpeak: (text: string, key: string) => void;
  onToggleMastered: (lessonId: number, word: string) => void;
  onToggleStarred: (lessonId: number, word: string) => void;
  onShuffleNotify: () => void;
}

export const VocabSection: React.FC<VocabSectionProps> = ({
  lesson,
  showPinyin,
  showMeaning,
  masteredWords,
  starredWords,
  speakingKey,
  loadingKey = null,
  speechProgress = 0,
  onSpeak,
  onToggleMastered,
  onToggleStarred,
  onShuffleNotify,
}) => {
  const { locale, localeConfig, t } = useI18n();
  const sortUi = getVocabSortUi(locale);
  const [viewMode, setViewMode] = useState<VocabViewMode>('grid');
  const [sortMode, setSortMode] = useState<WordSortMode>('lesson');
  const [activeGroupFilter, setActiveGroupFilter] = useState<string>('ALL');
  const [deck, setDeck] = useState<VocabItem[]>(lesson.vocab);
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hideFrontPinyin, setHideFrontPinyin] = useState(false);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);

  const sortedData = React.useMemo(
    () => sortAndGroupWords(lesson.vocab, sortMode),
    [lesson.vocab, sortMode]
  );

  const visibleGroups = React.useMemo(() => {
    if (sortMode === 'lesson') return [];
    if (activeGroupFilter === 'ALL') return sortedData.groups;
    return sortedData.groups.filter((g) => g.key === activeGroupFilter);
  }, [activeGroupFilter, sortMode, sortedData.groups]);

  const displayedItems = React.useMemo(() => {
    if (sortMode === 'lesson' || activeGroupFilter === 'ALL') {
      return sortedData.items;
    }
    return visibleGroups.flatMap((g) => g.items);
  }, [activeGroupFilter, sortMode, sortedData.items, visibleGroups]);

  useEffect(() => {
    setActiveGroupFilter('ALL');
  }, [lesson.id, sortMode]);

  useEffect(() => {
    setDeck(displayedItems);
    setCardIndex(0);
    setIsFlipped(false);
  }, [displayedItems]);

  const currentCard = deck[cardIndex] ?? deck[0];

  const handleNext = useCallback(() => {
    if (deck.length === 0) return;
    setSlideDir(1);
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const handlePrev = useCallback(() => {
    if (deck.length === 0) return;
    setSlideDir(-1);
    setIsFlipped(false);
    setCardIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const handleShuffle = () => {
    const nextDeck = [...deck];
    for (let i = nextDeck.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [nextDeck[i], nextDeck[j]] = [nextDeck[j], nextDeck[i]];
    }
    setDeck(nextDeck);
    setCardIndex(0);
    setIsFlipped(false);
    onShuffleNotify();
  };

  useEffect(() => {
    if (viewMode !== 'flashcards') return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (event.code === 'Space') {
        event.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (event.code === 'ArrowRight') {
        event.preventDefault();
        if (localeConfig.dir === 'rtl') handlePrev();
        else handleNext();
      } else if (event.code === 'ArrowLeft') {
        event.preventDefault();
        if (localeConfig.dir === 'rtl') handleNext();
        else handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, handleNext, handlePrev, localeConfig.dir]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="grid grid-cols-2 sm:inline-flex items-center gap-1 bg-[#FCF8F0] dark:bg-[#161B24] border border-[#DFD2BC] dark:border-[#2B3544] p-1 rounded-xl shadow-xs">
            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => setViewMode('grid')}
              className={`relative min-h-[36px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'text-white'
                  : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-200'
              }`}
            >
              {viewMode === 'grid' && (
                <motion.span
                  layoutId="vocabSubMode"
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-[#2C2118] dark:bg-[#273244] rounded-lg"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                <span>{t.wordCardsMode}</span>
              </span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => setViewMode('flashcards')}
              className={`relative min-h-[36px] sm:min-h-0 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'flashcards'
                  ? 'text-white'
                  : 'text-[#6E5C4B] dark:text-slate-400 hover:text-[#231A14] dark:hover:text-slate-200'
              }`}
            >
              {viewMode === 'flashcards' && (
                <motion.span
                  layoutId="vocabSubMode"
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-[#2C2118] dark:bg-[#273244] rounded-lg"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span>{t.flashcardsMode}</span>
              </span>
            </motion.button>
          </div>

          <p className="text-xs text-[#7A6856] dark:text-slate-400">{t.vocabTip}</p>
        </div>

        {/* Word Order Switcher: Lesson | Initials */}
        <div
          role="group"
          aria-label={sortUi.sortLabel}
          className="grid grid-cols-2 sm:inline-flex items-center gap-1 bg-[#EFE6D5] dark:bg-[#11161F] border border-[#E2D5BE] dark:border-[#2B3544] p-1 rounded-xl shrink-0"
        >
          {(
            [
              { id: 'lesson' as WordSortMode, label: sortUi.lessonOrder, hint: undefined },
              { id: 'bpmf' as WordSortMode, label: sortUi.bpmfOrder, hint: sortUi.bpmfHint },
            ] as const
          ).map((opt) => {
            const active = sortMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                title={opt.hint}
                onClick={() => setSortMode(opt.id)}
                aria-pressed={active}
                className={`min-h-[34px] sm:min-h-0 px-3 py-1 rounded-lg text-xs font-bold text-center transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-crimson-600 text-white shadow-xs'
                    : 'text-[#5E4E40] dark:text-slate-300 hover:bg-[#FFFDF9]/80 dark:hover:bg-[#1E2634]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single-Row Scrollable Initial Filter Strip when Initials sort is active */}
      {sortMode !== 'lesson' && sortedData.groups.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar bg-[#FCF8F0]/90 dark:bg-[#161B24]/90 border border-[#DFD2BC] dark:border-[#2B3544] rounded-xl p-1.5">
          <button
            type="button"
            onClick={() => setActiveGroupFilter('ALL')}
            className={`px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeGroupFilter === 'ALL'
                ? 'bg-[#2C2118] dark:bg-crimson-600 text-white'
                : 'bg-[#F4EDE0] dark:bg-[#1C2330] text-[#5E4E40] dark:text-slate-300 hover:bg-[#EAE0CE] dark:hover:bg-[#242D3D]'
            }`}
          >
            {sortUi.allFilter} ({sortedData.items.length})
          </button>

          {sortedData.groups.map((grp) => {
            const active = activeGroupFilter === grp.key;
            return (
              <button
                key={grp.key}
                type="button"
                onClick={() => setActiveGroupFilter(active ? 'ALL' : grp.key)}
                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-crimson-600 text-white shadow-xs'
                    : 'bg-[#FFFDF9] dark:bg-[#1C2330] border border-[#E2D5BE] dark:border-[#2B3544] text-[#3A2D22] dark:text-slate-200 hover:border-crimson-400'
                }`}
              >
                {grp.label}{' '}
                <span className="opacity-65 text-[10px] tabular-nums">{grp.items.length}</span>
              </button>
            );
          })}
        </div>
      )}

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4">
          {displayedItems.map((item, idx) => {
            const key = `${lesson.id}_${item.w}`;
            return (
              <VocabCard
                key={key}
                lessonId={lesson.id}
                item={item}
                cardIndex={idx}
                isMastered={Boolean(masteredWords[key])}
                isStarred={Boolean(starredWords[key])}
                showPinyin={showPinyin}
                showMeaning={showMeaning}
                speakingKey={speakingKey}
                loadingKey={loadingKey}
                speechProgress={speechProgress}
                onSpeak={onSpeak}
                onToggleMastered={onToggleMastered}
                onToggleStarred={onToggleStarred}
              />
            );
          })}
        </div>
      ) : currentCard ? (
        <div className="max-w-2xl mx-auto space-y-4 py-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-semibold tabular-nums text-[#5E4E40] dark:text-slate-300">
              {formatTemplate(t.cardCounter, {
                current: cardIndex + 1,
                total: deck.length,
              })}
            </span>

            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => setHideFrontPinyin((prev) => !prev)}
                className={`px-2.5 py-1.5 rounded-xl font-medium border flex items-center gap-1.5 transition-colors cursor-pointer ${
                  hideFrontPinyin
                    ? 'bg-[#2C2118] dark:bg-[#273244] border-[#2C2118] dark:border-slate-500 text-white'
                    : 'bg-[#FCF8F0] dark:bg-[#161B24] border-[#DFD2BC] dark:border-[#2B3544] text-[#5E4E40] dark:text-slate-200 hover:bg-[#F0E6D2] dark:hover:bg-[#232B38]'
                }`}
              >
                {hideFrontPinyin ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{hideFrontPinyin ? t.pinyinHiddenFront : t.hideFrontPinyin}</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={handleShuffle}
                className="px-2.5 py-1.5 rounded-xl font-medium border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] text-[#5E4E40] dark:text-slate-200 hover:bg-[#F0E6D2] dark:hover:bg-[#232B38] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Shuffle className="w-3.5 h-3.5" />
                <span>{t.shuffleDeck}</span>
              </motion.button>
            </div>
          </div>

          <div className="perspective-1200">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${lesson.id}_${currentCard.w}_${cardIndex}`}
                initial={{ opacity: 0, x: slideDir * 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: slideDir * -28 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setIsFlipped((prev) => !prev)}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  role="button"
                  tabIndex={0}
                  aria-label={t.flipCard}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      setIsFlipped((prev) => !prev);
                    }
                  }}
                  className="transform-style-3d relative min-h-[340px] sm:min-h-[360px] w-full cursor-pointer select-none"
                >
                  {/* Front face */}
                  <div
                    onPointerMove={handleInkCardPointerMove}
                    className="ink-card backface-hidden absolute inset-0 bg-[#FCF8F0] dark:bg-[#161B24] rounded-3xl border border-[#DFD2BC] dark:border-[#2B3544] shadow-sm p-6 sm:p-8 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400">
                        {t.frontLabel}
                      </span>

                      <div className="flex items-center gap-2">
                        <motion.button
                          whileTap={{ scale: 0.88 }}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSpeak(currentCard.w, `fc_w_${lesson.id}_${currentCard.w}`);
                          }}
                          aria-label={t.pronounceWord}
                          className="w-10 h-10 flex items-center justify-center rounded-xl text-[#7A6856] dark:text-slate-300 hover:text-crimson-600 dark:hover:text-rose-300 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D] transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-4.5 h-4.5" />
                        </motion.button>

                        <motion.button
                          whileTap={{ scale: 0.88 }}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleStarred(lesson.id, currentCard.w);
                          }}
                          aria-label={
                            starredWords[`${lesson.id}_${currentCard.w}`]
                              ? t.starredWord
                              : t.starWord
                          }
                          className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                            starredWords[`${lesson.id}_${currentCard.w}`]
                              ? 'bg-bronze-100 dark:bg-amber-950/60 text-bronze-600 dark:text-amber-300'
                              : 'text-[#8E7D6A] dark:text-slate-400 hover:text-bronze-600 dark:hover:text-amber-300 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]'
                          }`}
                        >
                          <Star
                            className={`w-4.5 h-4.5 ${
                              starredWords[`${lesson.id}_${currentCard.w}`]
                                ? 'fill-bronze-400 dark:fill-amber-400'
                                : ''
                            }`}
                          />
                        </motion.button>

                        <motion.button
                          whileTap={{ scale: 0.88 }}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleMastered(lesson.id, currentCard.w);
                          }}
                          aria-label={
                            masteredWords[`${lesson.id}_${currentCard.w}`]
                              ? t.mastered
                              : t.markMastered
                          }
                          className={`w-10 h-10 flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                            masteredWords[`${lesson.id}_${currentCard.w}`]
                              ? 'bg-jade-100 dark:bg-emerald-900/50 text-jade-700 dark:text-emerald-300'
                              : 'text-[#8E7D6A] dark:text-slate-400 hover:text-jade-600 dark:hover:text-emerald-300 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]'
                          }`}
                        >
                          <Check className="w-4.5 h-4.5" />
                        </motion.button>
                      </div>
                    </div>

                    <div className="text-center space-y-2 my-auto py-4">
                      <p className="hanzi text-5xl sm:text-6xl font-bold text-[#231A14] dark:text-slate-100 tracking-tight">
                        <HighlightedChineseText
                          text={currentCard.w}
                          active={speakingKey === `fc_w_${lesson.id}_${currentCard.w}`}
                          progress={speechProgress}
                        />
                      </p>
                      {!hideFrontPinyin && showPinyin && (
                        <p className="text-lg font-medium text-crimson-600 dark:text-rose-300" dir="ltr">
                          {currentCard.py}
                        </p>
                      )}
                      <p className="font-mono text-xs text-[#8E7D6A] dark:text-slate-400">
                        {currentCard.pos}
                      </p>
                    </div>

                    <p className="text-center text-xs text-[#8E7D6A] dark:text-slate-400">
                      {t.revealHint}
                    </p>
                  </div>

                  {/* Back face */}
                  <div className="backface-hidden [transform:rotateY(180deg)] absolute inset-0 bg-[#261D16] dark:bg-[#1E2634] text-slate-100 rounded-3xl border border-[#4D3C2C] dark:border-[#334155] shadow-sm p-6 sm:p-8 flex flex-col justify-between">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {t.backLabel}
                      </span>

                      <motion.button
                        whileTap={{ scale: 0.94 }}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSpeak(currentCard.ex, `fc_ex_${lesson.id}_${currentCard.w}`);
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{t.listenExample}</span>
                      </motion.button>
                    </div>

                    <div className="text-center space-y-3 my-auto py-2">
                      <div className="space-y-1">
                        <p className="hanzi text-3xl font-bold text-white">{currentCard.w}</p>
                        <p className="text-sm font-medium text-rose-300" dir="ltr">
                          {currentCard.py} · {currentCard.pos}
                        </p>
                      </div>

                      {currentCard.en.trim().length > 0 && (
                        <p
                          className="text-base sm:text-lg font-semibold text-white"
                          dir={localeConfig.dir}
                        >
                          {currentCard.en}
                        </p>
                      )}

                      <div className="border-t border-white/15 pt-3 space-y-1 max-w-md mx-auto">
                        <p className="hanzi text-sm text-slate-100">
                          <HighlightedChineseText
                            text={currentCard.ex}
                            active={speakingKey === `fc_ex_${lesson.id}_${currentCard.w}`}
                            progress={speechProgress}
                            tone="inverted"
                          />
                        </p>
                        {currentCard.exPy.trim().length > 0 && (
                          <p className="text-xs text-slate-400" dir="ltr">
                            {currentCard.exPy}
                          </p>
                        )}
                        {currentCard.exEn.trim().length > 0 && (
                          <p className="text-xs text-slate-200" dir={localeConfig.dir}>
                            {currentCard.exEn}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="text-center text-xs text-slate-400">{t.flipHint}</p>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-2 sm:gap-3 pt-1">
            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={handlePrev}
              className="min-h-[42px] px-3.5 sm:px-4 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] hover:bg-[#F0E6D2] dark:hover:bg-[#232B38] text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4 rtl:rotate-180 shrink-0" />
              <span>{t.prevCard}</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              className="min-h-[42px] px-3.5 sm:px-4 py-2 rounded-xl bg-[#2C2118] dark:bg-[#273244] hover:bg-[#3A2C20] dark:hover:bg-[#324056] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Repeat className="w-4 h-4 shrink-0" />
              <span>{t.flipCard}</span>
              <span className="hidden sm:inline font-mono text-[11px] opacity-75">
                ({t.shortcutsHint})
              </span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              type="button"
              onClick={handleNext}
              className="min-h-[42px] px-3.5 sm:px-4 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0] dark:bg-[#161B24] hover:bg-[#F0E6D2] dark:hover:bg-[#232B38] text-xs sm:text-sm font-semibold text-[#3A2D22] dark:text-slate-200 flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t.nextCard}</span>
              <ChevronRight className="w-4 h-4 rtl:rotate-180 shrink-0" />
            </motion.button>
          </div>
        </div>
      ) : null}
    </div>
  );
};
