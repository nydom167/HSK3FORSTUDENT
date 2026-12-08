import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, HelpCircle, Loader2, Square, Volume2 } from 'lucide-react';
import { useI18n } from '../hooks/useI18n';
import type { AiVoiceName, SpeechSequenceItem } from '../hooks/useSpeech';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import type { Lesson } from '../types/hsk';
import { HighlightedChineseText } from './HighlightedChineseText';

interface TextsSectionProps {
  lesson: Lesson;
  showPinyin: boolean;
  showMeaning: boolean;
  speakingKey: string | null;
  speakingGroupKey?: string | null;
  loadingKey?: string | null;
  speechProgress?: number;
  voiceName?: AiVoiceName;
  onSpeak: (text: string, key: string) => void;
  onSpeakSequence?: (items: SpeechSequenceItem[], groupKey: string) => void;
}

export const TextsSection: React.FC<TextsSectionProps> = ({
  lesson,
  showPinyin,
  showMeaning,
  speakingKey,
  speakingGroupKey = null,
  loadingKey = null,
  speechProgress = 0,
  voiceName = 'Kore',
  onSpeak,
  onSpeakSequence,
}) => {
  const { locale, localeConfig, t } = useI18n();
  const [openAnswers, setOpenAnswers] = useState<Record<string, boolean>>({});

  const toggleAnswer = (key: string) => {
    setOpenAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-5">
      {lesson.texts.map((textItem, textIdx) => {
        const fullDialogueKey = `dialogue_full_${lesson.id}_${textIdx}`;
        const isPlayingFull =
          speakingGroupKey === fullDialogueKey || speakingKey === fullDialogueKey;
        const fullScript = textItem.lines.map((l) => l.cn).join('。');

        const handlePlayFull = () => {
          if (onSpeakSequence) {
            const speakerVoiceMap = new Map<string, AiVoiceName>();
            const secondaryVoice: AiVoiceName = voiceName === 'Puck' ? 'Kore' : 'Puck';
            const items: SpeechSequenceItem[] = textItem.lines.map((line, lineIdx) => {
              const spk = line.spk.trim() || `S${lineIdx % 2}`;
              if (!speakerVoiceMap.has(spk)) {
                speakerVoiceMap.set(spk, speakerVoiceMap.size % 2 === 0 ? voiceName : secondaryVoice);
              }
              return {
                text: line.cn,
                key: `line_${lesson.id}_${textIdx}_${lineIdx}`,
                voiceOverride: speakerVoiceMap.get(spk),
              };
            });
            onSpeakSequence(items, fullDialogueKey);
          } else {
            onSpeak(fullScript, fullDialogueKey);
          }
        };

        return (
          <article
            key={`${lesson.id}_text_${textIdx}`}
            onPointerMove={handleInkCardPointerMove}
            className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-5 backdrop-blur-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E8DEC9] dark:border-[#252E3D] pb-4">
              <div className="space-y-1">
                <h2 className="hanzi-serif text-lg sm:text-xl font-bold text-[#231A14] dark:text-slate-100">
                  {textItem.title}
                </h2>
                {textItem.context.trim().length > 0 && (
                  <p
                    className="hanzi text-xs sm:text-sm text-[#7A6856] dark:text-slate-400"
                    dir={locale === 'zh' ? 'ltr' : localeConfig.dir}
                  >
                    {textItem.context}
                  </p>
                )}
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={handlePlayFull}
                className={`self-start sm:self-auto px-3.5 py-2 rounded-xl text-xs font-semibold border flex items-center gap-2 transition-colors cursor-pointer shrink-0 ${
                  isPlayingFull
                    ? 'bg-crimson-600 border-crimson-600 text-white shadow-xs'
                    : 'bg-[#2C2118] dark:bg-[#273244] border-[#2C2118] dark:border-slate-500/60 text-white hover:bg-[#3A2C20] dark:hover:bg-[#324056]'
                }`}
              >
                {isPlayingFull ? (
                  <Square className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
                <span>{isPlayingFull ? t.speechStopLabel : t.playFullDialogue}</span>
              </motion.button>
            </div>

            <div className="space-y-2.5">
              {textItem.lines.map((line, lineIdx) => {
                const lineKey = `line_${lesson.id}_${textIdx}_${lineIdx}`;
                const isSpeakingLine = speakingKey === lineKey;
                const isLoadingLine = loadingKey === lineKey;

                return (
                  <motion.button
                    whileTap={{ scale: 0.985 }}
                    key={lineKey}
                    type="button"
                    onClick={() => onSpeak(line.cn, lineKey)}
                    aria-label={`${line.spk}: ${line.cn} (${t.clickLineToListen})`}
                    className={`w-full text-start p-3.5 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                      isSpeakingLine || isLoadingLine
                        ? 'bg-crimson-50/90 dark:bg-rose-950/45 border-crimson-300 dark:border-rose-500/50 shadow-xs'
                        : 'bg-[#F4EDE0]/75 dark:bg-[#1C2330] border-[#E5D8C1] dark:border-[#2A3444] hover:bg-[#ECE2CE] dark:hover:bg-[#242D3D]'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <span className="hanzi text-xs font-bold text-crimson-700 dark:text-rose-200 bg-crimson-50 dark:bg-[#261D26] border border-crimson-200/70 dark:border-rose-500/35 px-2 py-1 rounded-lg shrink-0 mt-0.5">
                        {line.spk}
                      </span>

                      <div className="space-y-1 min-w-0">
                        <p className="hanzi text-base sm:text-lg font-medium text-[#231A14] dark:text-slate-100 leading-relaxed">
                          <HighlightedChineseText
                            text={line.cn}
                            active={isSpeakingLine}
                            progress={speechProgress}
                          />
                        </p>
                        {showPinyin && (
                          <p
                            className="text-xs sm:text-sm text-[#7A6856] dark:text-slate-400 leading-relaxed"
                            dir="ltr"
                          >
                            {line.py}
                          </p>
                        )}
                        {showMeaning && line.en.trim().length > 0 && (
                          <p
                            className="text-xs sm:text-sm text-[#5E4E40] dark:text-slate-300 leading-relaxed"
                            dir={localeConfig.dir}
                          >
                            {line.en}
                          </p>
                        )}
                      </div>
                    </div>

                    {isLoadingLine ? (
                      <Loader2 className="w-4 h-4 shrink-0 mt-1 text-crimson-600 dark:text-rose-300 animate-spin" />
                    ) : (
                      <Volume2
                        className={`w-4 h-4 shrink-0 mt-1 transition-colors ${
                          isSpeakingLine
                            ? 'text-crimson-600 dark:text-rose-300'
                            : 'text-[#8E7D6A] dark:text-slate-400'
                        }`}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>

            {textItem.questions.length > 0 && (
              <div className="border-t border-[#E8DEC9] dark:border-[#252E3D] pt-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6E5C4B] dark:text-slate-300">
                  <HelpCircle className="w-4 h-4 text-crimson-600 dark:text-rose-300" />
                  <span>{t.comprehensionTitle}</span>
                </div>

                <div className="space-y-2.5">
                  {textItem.questions.map((qItem, qIdx) => {
                    const ansKey = `${lesson.id}_${textIdx}_${qIdx}`;
                    const isOpen = Boolean(openAnswers[ansKey]);
                    const ansSpeakKey = `ans_${ansKey}`;
                    const isSpeakingAns = speakingKey === ansSpeakKey;
                    const isLoadingAns = loadingKey === ansSpeakKey;

                    return (
                      <div
                        key={ansKey}
                        className="rounded-xl border border-[#E5D8C1] dark:border-[#2A3444] bg-[#F4EDE0]/60 dark:bg-[#1B222E] p-3.5 space-y-2"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <p className="hanzi text-sm font-semibold text-[#2E231B] dark:text-slate-100">
                            <span className="font-mono text-crimson-600 dark:text-rose-300 me-2">
                              {qIdx + 1}.
                            </span>
                            {qItem.q}
                          </p>

                          <motion.button
                            whileTap={{ scale: 0.95 }}
                            type="button"
                            onClick={() => toggleAnswer(ansKey)}
                            aria-expanded={isOpen}
                            className="self-start sm:self-auto px-2.5 py-1 rounded-lg text-xs font-semibold text-[#5E4E40] dark:text-slate-200 bg-[#FFFDF9] dark:bg-[#232B3A] border border-[#DFD2BC] dark:border-[#364458] hover:bg-[#EFE6D5] dark:hover:bg-[#2C374A] flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                          >
                            <span>{t.showHideAnswer}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </motion.button>
                        </div>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="pt-2 border-t border-[#E5D8C1] dark:border-[#2A3444] flex items-center justify-between gap-2 text-sm text-jade-700 dark:text-emerald-300">
                                <p className="hanzi font-medium">
                                  <span className="font-sans text-xs font-semibold text-jade-600 dark:text-emerald-400 me-1.5">
                                    {t.sampleAnswerPrefix}
                                  </span>
                                  <HighlightedChineseText
                                    text={qItem.a}
                                    active={isSpeakingAns}
                                    progress={speechProgress}
                                  />
                                </p>
                                <motion.button
                                  whileTap={{ scale: 0.94 }}
                                  type="button"
                                  onClick={() => onSpeak(qItem.a, ansSpeakKey)}
                                  aria-label={t.listen}
                                  className="px-2 py-1 rounded-lg bg-[#FFFDF9] dark:bg-[#162922] border border-jade-500/40 text-jade-700 dark:text-emerald-300 hover:bg-jade-50 dark:hover:bg-emerald-900/50 text-xs font-semibold flex items-center gap-1 cursor-pointer shrink-0"
                                >
                                  {isLoadingAns ? (
                                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                  ) : (
                                    <Volume2 className="w-3.5 h-3.5" />
                                  )}
                                  <span>{t.listen}</span>
                                </motion.button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
};
