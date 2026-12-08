import React from 'react';
import { motion } from 'motion/react';
import { Check, Loader2, Star, Volume2 } from 'lucide-react';
import { useI18n } from '../hooks/useI18n';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import type { VocabItem } from '../types/hsk';
import { HighlightedChineseText } from './HighlightedChineseText';
import { type AnimalEmotion, WordBoxBackdrop } from './WordBoxBackdrop';

interface VocabCardProps {
  lessonId: number;
  item: VocabItem;
  cardIndex?: number;
  isMastered: boolean;
  isStarred: boolean;
  showPinyin: boolean;
  showMeaning: boolean;
  speakingKey: string | null;
  loadingKey?: string | null;
  speechProgress?: number;
  onSpeak: (text: string, key: string) => void;
  onToggleMastered: (lessonId: number, word: string) => void;
  onToggleStarred: (lessonId: number, word: string) => void;
  lessonBadge?: string;
  onOpenLesson?: (lessonId: number) => void;
}

export const VocabCard: React.FC<VocabCardProps> = React.memo(
  ({
    lessonId,
    item,
    cardIndex,
    isMastered,
    isStarred,
    showPinyin,
    showMeaning,
    speakingKey,
    loadingKey = null,
    speechProgress = 0,
    onSpeak,
    onToggleMastered,
    onToggleStarred,
    lessonBadge,
    onOpenLesson,
  }) => {
    const { localeConfig, t } = useI18n();
    const [isHovered, setIsHovered] = React.useState(false);
    const [burstKey, setBurstKey] = React.useState(0);
    const [tapEmotion, setTapEmotion] = React.useState<AnimalEmotion | null>(null);
    const burstTimerRef = React.useRef<number | null>(null);

    const triggerAnimalReaction = React.useCallback((nextEmotion: AnimalEmotion) => {
      setBurstKey((prev) => prev + 1);
      setTapEmotion(nextEmotion);
      if (burstTimerRef.current !== null) {
        window.clearTimeout(burstTimerRef.current);
      }
      burstTimerRef.current = window.setTimeout(() => {
        setTapEmotion(null);
      }, 1150);
    }, []);

    React.useEffect(() => {
      return () => {
        if (burstTimerRef.current !== null) {
          window.clearTimeout(burstTimerRef.current);
        }
      };
    }, []);

    const wordSpeakKey = `vocab_w_${lessonId}_${item.w}`;
    const exSpeakKey = `vocab_ex_${lessonId}_${item.w}`;
    const isSpeakingWord = speakingKey === wordSpeakKey;
    const isLoadingWord = loadingKey === wordSpeakKey;
    const isSpeakingEx = speakingKey === exSpeakKey;
    const isLoadingEx = loadingKey === exSpeakKey;
    const isSpeakingAny = isSpeakingWord || isSpeakingEx || isLoadingWord || isLoadingEx;

    const animalEmotion: AnimalEmotion = isSpeakingAny
      ? 'singing'
      : tapEmotion
        ? tapEmotion
        : isMastered
          ? 'celebrate'
          : isStarred
            ? 'love'
            : isHovered
              ? 'curious'
              : 'idle';

    return (
      <motion.article
        whileHover={{ y: -2 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        onPointerMove={handleInkCardPointerMove}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onClick={() => triggerAnimalReaction(isMastered ? 'celebrate' : 'love')}
        className={`group ink-card rounded-2xl border p-4 sm:p-5 flex flex-col justify-between transition-colors shadow-xs backdrop-blur-xs ${
          isMastered
            ? 'border-jade-500/60 dark:border-emerald-500/45 bg-jade-50/75 dark:bg-[#13241E]/95'
            : 'bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 border-[#DFD2BC] dark:border-[#2B3544] hover:border-bronze-400 dark:hover:border-slate-500'
        }`}
      >
        <WordBoxBackdrop
          seedKey={`${lessonId}_${item.w}`}
          cardIndex={cardIndex}
          emotion={animalEmotion}
          burstKey={burstKey}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
                <h3 className="hanzi text-2xl font-bold text-[#231A14] dark:text-slate-100 tracking-tight">
                  <HighlightedChineseText
                    text={item.w}
                    active={isSpeakingWord}
                    progress={speechProgress}
                  />
                </h3>
                <span className="font-mono text-xs text-[#8E7D6A] dark:text-slate-400">
                  {item.pos}
                </span>
              </div>

              {showPinyin && (
                <p
                  className="text-sm font-medium text-crimson-600 dark:text-rose-300 mt-0.5"
                  dir="ltr"
                >
                  {item.py}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <motion.button
                whileTap={{ scale: 0.88 }}
                type="button"
                data-touch-object="bell"
                onClick={() => onSpeak(item.w, wordSpeakKey)}
                aria-label={`${t.pronounceWord}: ${item.w}`}
                title={t.pronounceWord}
                className={`w-9.5 h-9.5 sm:w-8.5 sm:h-8.5 flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                  isSpeakingWord || isLoadingWord
                    ? 'bg-crimson-50 dark:bg-rose-950/60 text-crimson-600 dark:text-rose-300 ring-1 ring-crimson-300/70 dark:ring-rose-500/40'
                    : 'text-[#8E7D6A] dark:text-slate-400 hover:text-crimson-600 dark:hover:text-rose-300 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]'
                }`}
              >
                {isLoadingWord ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.88 }}
                type="button"
                data-touch-object="moon"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleStarred(lessonId, item.w);
                  triggerAnimalReaction(!isStarred ? 'love' : 'curious');
                }}
                aria-pressed={isStarred}
                aria-label={isStarred ? t.starredWord : t.starWord}
                title={isStarred ? t.starredWord : t.starWord}
                className={`w-9.5 h-9.5 sm:w-8.5 sm:h-8.5 flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                  isStarred
                    ? 'bg-bronze-100 dark:bg-amber-950/60 text-bronze-600 dark:text-amber-300'
                    : 'text-[#8E7D6A] dark:text-slate-400 hover:text-bronze-600 dark:hover:text-amber-300 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]'
                }`}
              >
                <Star
                  className={`w-4 h-4 ${
                    isStarred ? 'fill-bronze-400 dark:fill-amber-400' : ''
                  }`}
                />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.88 }}
                type="button"
                data-touch-object="lotus"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleMastered(lessonId, item.w);
                  triggerAnimalReaction(!isMastered ? 'celebrate' : 'curious');
                }}
                aria-pressed={isMastered}
                aria-label={isMastered ? t.mastered : t.markMastered}
                title={isMastered ? t.mastered : t.markMastered}
                className={`w-9.5 h-9.5 sm:w-8.5 sm:h-8.5 flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                  isMastered
                    ? 'bg-jade-100 dark:bg-emerald-900/50 text-jade-700 dark:text-emerald-300'
                    : 'text-[#8E7D6A] dark:text-slate-400 hover:text-jade-600 dark:hover:text-emerald-300 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]'
                }`}
              >
                <Check className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {showMeaning && item.en.trim().length > 0 && (
            <p
              className="text-sm text-[#3A2D22] dark:text-slate-200 font-medium mt-2.5 leading-relaxed"
              dir={localeConfig.dir}
            >
              {item.en}
            </p>
          )}
        </div>

        <div className="relative z-10 border-t border-[#E8DEC9] dark:border-[#252E3D] mt-4 pt-3 space-y-1">
          <div className="flex items-start justify-between gap-2">
            <p className="hanzi text-sm text-[#2E231B] dark:text-slate-100 leading-relaxed">
              <HighlightedChineseText
                text={item.ex}
                active={isSpeakingEx}
                progress={speechProgress}
              />
            </p>
            <motion.button
              whileTap={{ scale: 0.88 }}
              type="button"
              data-touch-object="scroll"
              onClick={() => onSpeak(item.ex, exSpeakKey)}
              aria-label={t.listenExample}
              title={t.listenExample}
              className={`w-8.5 h-8.5 sm:w-7.5 sm:h-7.5 flex items-center justify-center rounded-lg shrink-0 transition-colors cursor-pointer ${
                isSpeakingEx || isLoadingEx
                  ? 'bg-crimson-50 dark:bg-rose-950/60 text-crimson-600 dark:text-rose-300 ring-1 ring-crimson-300/70 dark:ring-rose-500/40'
                  : 'text-[#8E7D6A] dark:text-slate-400 hover:text-crimson-600 dark:hover:text-rose-300 hover:bg-[#EFE6D5] dark:hover:bg-[#232D3D]'
              }`}
            >
              {isLoadingEx ? (
                <Loader2 className="w-4 h-4 sm:w-3.5 sm:h-3.5 animate-spin" />
              ) : (
                <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              )}
            </motion.button>
          </div>

          {showPinyin && item.exPy.trim().length > 0 && (
            <p className="text-xs text-[#7A6856] dark:text-slate-400 leading-relaxed" dir="ltr">
              {item.exPy}
            </p>
          )}

          {showMeaning && item.exEn.trim().length > 0 && (
            <p className="text-xs text-[#6E5C4B] dark:text-slate-300 leading-relaxed" dir={localeConfig.dir}>
              {item.exEn}
            </p>
          )}

          {lessonBadge && onOpenLesson && (
            <div className="pt-2">
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => onOpenLesson(lessonId)}
                className="text-xs font-semibold text-crimson-600 dark:text-rose-300 hover:text-crimson-700 dark:hover:text-rose-200 cursor-pointer"
              >
                {lessonBadge} →
              </motion.button>
            </div>
          )}
        </div>
      </motion.article>
    );
  }
);

VocabCard.displayName = 'VocabCard';
