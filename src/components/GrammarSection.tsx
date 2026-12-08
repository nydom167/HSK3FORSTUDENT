import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Loader2, Volume2 } from 'lucide-react';
import { formatTemplate } from '../i18n/translations';
import { useI18n } from '../hooks/useI18n';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import type { Lesson } from '../types/hsk';
import { HighlightedChineseText } from './HighlightedChineseText';

interface GrammarSectionProps {
  lesson: Lesson;
  showPinyin: boolean;
  showMeaning: boolean;
  speakingKey: string | null;
  loadingKey?: string | null;
  speechProgress?: number;
  onSpeak: (text: string, key: string) => void;
}

export const GrammarSection: React.FC<GrammarSectionProps> = ({
  lesson,
  showPinyin,
  showMeaning,
  speakingKey,
  loadingKey = null,
  speechProgress = 0,
  onSpeak,
}) => {
  const { localeConfig, t } = useI18n();

  return (
    <div className="space-y-4">
      <div
        onPointerMove={handleInkCardPointerMove}
        className="ink-card bg-[#2C2118] dark:bg-[#1B2230] text-slate-100 rounded-2xl border border-[#4D3C2C] dark:border-[#334155] p-5 sm:p-6 flex items-start gap-3.5 shadow-xs"
      >
        <div className="w-10 h-10 rounded-xl bg-crimson-600 flex items-center justify-center shrink-0 ring-1 ring-white/20">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <div className="space-y-1">
          <h2 className="hanzi-serif text-base sm:text-lg font-bold tracking-tight text-white">
            {t.grammarHeaderTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {formatTemplate(t.grammarHeaderDesc, {
              count: lesson.grammar.length,
              lesson: lesson.id,
            })}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {lesson.grammar.map((point, idx) => (
          <motion.article
            whileHover={{ y: -1 }}
            transition={{ duration: 0.15 }}
            key={`${lesson.id}_gp_${idx}`}
            onPointerMove={handleInkCardPointerMove}
            className="ink-card bg-[#FCF8F0]/95 dark:bg-[#161B24]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] p-5 sm:p-6 shadow-xs space-y-4 backdrop-blur-xs"
          >
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-crimson-600 dark:text-rose-300 tabular-nums">
                {t.grammarPointLabel} {idx + 1}
              </p>
              <h3 className="hanzi-serif text-lg sm:text-xl font-bold text-[#231A14] dark:text-slate-100">
                {point.title}
              </h3>
            </div>

            <div className="bg-[#F4EDE0]/85 dark:bg-[#1C2330] border border-[#E2D4BC] dark:border-[#2B3544] rounded-xl px-4 py-3 space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400">
                {t.formulaLabel}
              </p>
              <p
                className="font-mono text-sm sm:text-base font-semibold text-crimson-700 dark:text-rose-300"
                dir="ltr"
              >
                {point.pattern}
              </p>
            </div>

            <p className="text-sm text-[#3A2D22] dark:text-slate-200 leading-relaxed" dir={localeConfig.dir}>
              {point.explanation}
            </p>

            <div className="border-t border-[#E8DEC9] dark:border-[#252E3D] pt-3.5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8E7D6A] dark:text-slate-400">
                {t.examplesLabel}
              </p>

              <div className="space-y-2">
                {point.examples.map((ex, exIdx) => {
                  const speakKey = `gp_ex_${lesson.id}_${idx}_${exIdx}`;
                  const isSpeaking = speakingKey === speakKey;
                  const isLoading = loadingKey === speakKey;

                  return (
                    <motion.button
                      whileTap={{ scale: 0.985 }}
                      key={speakKey}
                      type="button"
                      onClick={() => onSpeak(ex.cn, speakKey)}
                      className={`w-full text-start p-3 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                        isSpeaking || isLoading
                          ? 'bg-crimson-50/90 dark:bg-rose-950/45 border-crimson-300 dark:border-rose-500/50'
                          : 'bg-[#F4EDE0]/75 dark:bg-[#1C2330] border-[#E5D8C1] dark:border-[#2A3444] hover:bg-[#ECE2CE] dark:hover:bg-[#242D3D]'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <p className="hanzi text-sm sm:text-base font-medium text-[#231A14] dark:text-slate-100">
                          <HighlightedChineseText
                            text={ex.cn}
                            active={isSpeaking}
                            progress={speechProgress}
                          />
                        </p>
                        {showPinyin && (
                          <p className="text-xs text-[#7A6856] dark:text-slate-400" dir="ltr">
                            {ex.py}
                          </p>
                        )}
                        {showMeaning && ex.en.trim().length > 0 && (
                          <p className="text-xs text-[#5E4E40] dark:text-slate-300" dir={localeConfig.dir}>
                            {ex.en}
                          </p>
                        )}
                      </div>

                      {isLoading ? (
                        <Loader2 className="w-4 h-4 shrink-0 mt-0.5 text-crimson-600 dark:text-rose-300 animate-spin" />
                      ) : (
                        <Volume2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isSpeaking
                              ? 'text-crimson-600 dark:text-rose-300'
                              : 'text-[#8E7D6A] dark:text-slate-400'
                          }`}
                        />
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
};
