import React, { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Loader2, Volume2 } from 'lucide-react';
import { useI18n } from '../hooks/useI18n';
import { handleInkCardPointerMove } from '../utils/inkSpotlight';
import type { StudyTab } from '../types/hsk';
import { HighlightedChineseText } from './HighlightedChineseText';
import {
  CraneCompanionSvg,
  CurvedEaveAccent,
  DragonCompanionSvg,
  JadeRabbitCompanionSvg,
  KoiCompanionSvg,
  LionCubsCompanionSvg,
} from './TempleMotifs';

interface StudyCompanionProps {
  lessonId: number;
  activeTab: StudyTab;
  masteryPercentage: number;
  speakingKey: string | null;
  loadingKey?: string | null;
  speechProgress?: number;
  onSpeak: (text: string, key: string) => void;
}

interface CheerLine {
  cn: string;
  py: string;
}

type CompanionId = 'panda' | 'dragon' | 'koi' | 'rabbit' | 'crane' | 'lions';

interface CompanionProfile {
  id: CompanionId;
  cnName: string;
  pyName: string;
  cheers: CheerLine[];
}

const GENERAL_PANDA_CHEERS: CheerLine[] = [
  { cn: '加油！每天学一点点！', py: 'Jiāyóu! Měitiān xué yìdiǎndiǎn!' },
  { cn: '你今天真棒，继续努力！', py: 'Nǐ jīntiān zhēn bàng, jìxù nǔlì!' },
  { cn: '汉字很有趣，一起读一读！', py: 'Hànzì hěn yǒuqù, yìqǐ dú yi dú!' },
  { cn: '慢慢来，没问题！', py: 'Mànmàn lái, méi wèntí!' },
  { cn: '学好中文，认识新朋友！', py: 'Xuéhǎo Zhōngwén, rènshi xīn péngyou!' },
  { cn: '太好了，再学一个词吧！', py: 'Tài hǎo le, zài xué yí gè cí ba!' },
];

const TAB_PANDA_CHEERS: Record<StudyTab, CheerLine> = {
  vocab: { cn: '听一听生词，多读几遍！', py: 'Tīng yi tīng shēngcí, duō dú jǐ biàn!' },
  texts: { cn: '跟着读课文，越说越好！', py: 'Gēnzhe dú kèwén, yuè shuō yuè hǎo!' },
  grammar: { cn: '看看例句，语法很简单！', py: 'Kànkan lìjù, yǔfǎ hěn jiǎndān!' },
  practice: { cn: '认真做练习，你一定行！', py: 'Rènzhēn zuò liànxí, nǐ yídìng xíng!' },
};

const MASTERED_CHEER: CheerLine = {
  cn: '太棒了！这一课全学会了！',
  py: 'Tài bàng le! Zhè yí kè quán xuéhuì le!',
};

const COMPANION_PROFILES: CompanionProfile[] = [
  {
    id: 'panda',
    cnName: '熊猫团团',
    pyName: 'Tuántuán',
    cheers: GENERAL_PANDA_CHEERS,
  },
  {
    id: 'dragon',
    cnName: '祥龙',
    pyName: 'Xiánglóng',
    cheers: [
      { cn: '龙马精神，越学越精神！', py: 'Lóngmǎ jīngshén, yuè xué yuè jīngshén!' },
      { cn: '一飞冲天，中文越来越棒！', py: 'Yì fēi chōngtiān, Zhōngwén yuèláiyuè bàng!' },
      { cn: '祥云伴读，每天进步一点！', py: 'Xiángyún bàndú, měitiān jìnbù yìdiǎn!' },
    ],
  },
  {
    id: 'koi',
    cnName: '锦鲤',
    pyName: 'Jǐnlǐ',
    cheers: [
      { cn: '锦鲤送福，考试一定顺利！', py: 'Jǐnlǐ sòngfú, kǎoshì yídìng shùnlì!' },
      { cn: '年年有余，生词记得越来越多！', py: 'Niánnián yǒuyú, shēngcí jìde yuèláiyuè duō!' },
      { cn: '心静如水，读句子真好听！', py: 'Xīn jìng rú shuǐ, dú jùzi zhēn hǎotīng!' },
    ],
  },
  {
    id: 'rabbit',
    cnName: '玉兔',
    pyName: 'Yùtù',
    cheers: [
      { cn: '月明如玉，晚上读书正好！', py: 'Yuè míng rú yù, wǎnshang dúshū zhènghǎo!' },
      { cn: '桂花真香，一起来背生词吧！', py: 'Guìhuā zhēn xiāng, yìqǐ lái bèi shēngcí ba!' },
      { cn: '像小兔子一样，越跳越高！', py: 'Xiàng xiǎo tùzi yíyàng, yuè tiào yuè gāo!' },
    ],
  },
  {
    id: 'crane',
    cnName: '丹顶鹤',
    pyName: 'Dāndǐnghè',
    cheers: [
      { cn: '松鹤延年，静心学习最重要！', py: 'Sōnghè yánnián, jìngxīn xuéxí zuì zhòngyào!' },
      { cn: '听一听声音，声调更准确了！', py: 'Tīng yi tīng shēngyīn, shēngdiào gèng zhǔnquè le!' },
      { cn: '每天坚持，一定能学好中文！', py: 'Měitiān jiānchí, yídìng néng xuéhǎo Zhōngwén!' },
    ],
  },
  {
    id: 'lions',
    cnName: '小石狮',
    pyName: 'Xiǎo Shíshī',
    cheers: [
      { cn: '守护学堂，陪你一起学中文！', py: 'Shǒuhù xuétáng, péi nǐ yìqǐ xué Zhōngwén!' },
      { cn: '门前双狮笑，天天都进步！', py: 'Ménqián shuāngshī xiào, tiāntiān dōu jìnbù!' },
      { cn: '别怕难词，我们一起练习！', py: 'Bié pà náncí, wǒmen yìqǐ liànxí!' },
    ],
  },
];

const PandaCompanionSvg: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 110 100" className="w-full h-full overflow-visible" aria-hidden="true">
    {/* Swaying Bamboo Stalk behind left shoulder */}
    <motion.g
      style={{ transformOrigin: '20px 88px' }}
      animate={reduced ? undefined : { rotate: [-2.5, 3, -2.5] }}
      transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M19 88 L22 18" stroke="#2A8B66" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M18 65 H24 M19 44 H24 M20 26 H25" stroke="#195941" strokeWidth="1.4" />
      <ellipse cx="13" cy="31" rx="8.5" ry="3.2" transform="rotate(-24 13 31)" fill="#34A87B" />
      <ellipse cx="30" cy="21" rx="8" ry="3" transform="rotate(22 30 21)" fill="#2A8B66" />
      <ellipse cx="12" cy="51" rx="7.5" ry="2.8" transform="rotate(-18 12 51)" fill="#2A8B66" />
    </motion.g>

    {/* Soft shadow */}
    <ellipse cx="55" cy="91" rx="26" ry="4.5" fill="rgba(44,33,24,0.14)" />

    {/* Animated Panda Body */}
    <motion.g
      animate={reduced ? undefined : { y: [0, -2.5, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Round dark legs */}
      <ellipse cx="42" cy="83" rx="8.5" ry="6.5" fill="#231F20" />
      <ellipse cx="68" cy="83" rx="8.5" ry="6.5" fill="#231F20" />
      <ellipse cx="42" cy="84" rx="4" ry="2.8" fill="#F2B5BA" opacity="0.6" />
      <ellipse cx="68" cy="84" rx="4" ry="2.8" fill="#F2B5BA" opacity="0.6" />

      {/* Torso */}
      <ellipse cx="55" cy="70" rx="20" ry="16" fill="#FFFDF9" stroke="#2D241E" strokeWidth="1.6" />
      <path d="M36 66 C42 58, 68 58, 74 66 C71 71, 39 71, 36 66 Z" fill="#231F20" />
      {/* Crimson scholar scarf */}
      <path d="M42 58 Q55 64 68 58 L65 63 Q55 68 45 63 Z" fill="#B42B1E" />
      <path d="M59 61 L64 70 L58 70 Z" fill="#CE3B2B" />

      {/* Left paw holding mini scroll */}
      <ellipse cx="36" cy="70" rx="7" ry="5.5" transform="rotate(-22 36 70)" fill="#231F20" />
      <rect x="27" y="67" width="13" height="6" rx="2" fill="#E5CFA0" stroke="#875F20" strokeWidth="1.2" />

      {/* Waving Right Paw */}
      <motion.g
        style={{ transformOrigin: '72px 66px' }}
        animate={reduced ? undefined : { rotate: [0, 14, -4, 16, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.4, ease: 'easeInOut' }}
      >
        <ellipse cx="78" cy="58" rx="6.5" ry="8.5" transform="rotate(28 78 58)" fill="#231F20" />
        <circle cx="79" cy="56" r="2.6" fill="#F2B5BA" opacity="0.75" />
      </motion.g>

      {/* Head */}
      <motion.g
        style={{ transformOrigin: '55px 42px' }}
        animate={reduced ? undefined : { rotate: [-1.5, 1.8, -1.5] }}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.circle
          cx="35"
          cy="22"
          r="8.5"
          fill="#231F20"
          style={{ transformOrigin: '38px 26px' }}
          animate={reduced ? undefined : { rotate: [0, -6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle
          cx="75"
          cy="22"
          r="8.5"
          fill="#231F20"
          style={{ transformOrigin: '72px 26px' }}
          animate={reduced ? undefined : { rotate: [0, 6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        <ellipse cx="55" cy="40" rx="23" ry="19.5" fill="#FFFDF9" stroke="#2D241E" strokeWidth="1.6" />
        <ellipse cx="45" cy="39" rx="6.5" ry="7.8" transform="rotate(-14 45 39)" fill="#231F20" />
        <ellipse cx="65" cy="39" rx="6.5" ry="7.8" transform="rotate(14 65 39)" fill="#231F20" />

        <motion.g
          style={{ transformOrigin: '55px 38px' }}
          animate={reduced ? undefined : { scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 4.5, times: [0, 0.9, 0.94, 0.98, 1], repeat: Infinity }}
        >
          <circle cx="46" cy="38" r="2.4" fill="#FFFFFF" />
          <circle cx="64" cy="38" r="2.4" fill="#FFFFFF" />
          <circle cx="46.8" cy="37.2" r="0.9" fill="#231F20" />
          <circle cx="63.2" cy="37.2" r="0.9" fill="#231F20" />
        </motion.g>

        <ellipse cx="38" cy="46" rx="3.8" ry="2.1" fill="#F49A9A" opacity="0.65" />
        <ellipse cx="72" cy="46" rx="3.8" ry="2.1" fill="#F49A9A" opacity="0.65" />
        <ellipse cx="55" cy="45" rx="3.2" ry="2.2" fill="#231F20" />
        <path
          d="M50 49 Q55 53 60 49"
          fill="none"
          stroke="#231F20"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </motion.g>
    </motion.g>

    {/* Steaming Porcelain Teacup */}
    <g transform="translate(86, 68)">
      {!reduced && (
        <>
          <motion.path
            d="M5 0 C3 -4, 8 -7, 6 -11"
            fill="none"
            stroke="#A5782C"
            strokeWidth="1.3"
            strokeLinecap="round"
            animate={{ y: [0, -4, 0], opacity: [0.25, 0.8, 0.25] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.path
            d="M11 1 C9 -3, 14 -6, 12 -10"
            fill="none"
            stroke="#A5782C"
            strokeWidth="1.2"
            strokeLinecap="round"
            animate={{ y: [0, -4, 0], opacity: [0.2, 0.75, 0.2] }}
            transition={{ duration: 2.5, delay: 0.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </>
      )}
      <path
        d="M2 5 H15 L13.2 14.5 C12.8 16 11 17 8.5 17 C6 17 4.2 16 3.8 14.5 Z"
        fill="#FFFDF9"
        stroke="#875F20"
        strokeWidth="1.3"
      />
      <ellipse cx="8.5" cy="5.2" rx="6.4" ry="1.8" fill="#C29644" opacity="0.65" />
    </g>
  </svg>
);

export const StudyCompanion: React.FC<StudyCompanionProps> = ({
  lessonId,
  activeTab,
  masteryPercentage,
  speakingKey,
  loadingKey = null,
  speechProgress = 0,
  onSpeak,
}) => {
  const { t } = useI18n();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [selectedId, setSelectedId] = useState<CompanionId>('panda');
  const [cheerIdx, setCheerIdx] = useState(0);
  const [tapPulse, setTapPulse] = useState(0);

  useEffect(() => {
    setCheerIdx(0);
  }, [lessonId, activeTab, selectedId]);

  const activeCompanion = useMemo(
    () => COMPANION_PROFILES.find((c) => c.id === selectedId) ?? COMPANION_PROFILES[0],
    [selectedId]
  );

  const currentLine = useMemo(() => {
    if (selectedId === 'panda') {
      if (masteryPercentage === 100 && cheerIdx === 0) {
        return MASTERED_CHEER;
      }
      if (cheerIdx === 0) {
        return TAB_PANDA_CHEERS[activeTab];
      }
      return GENERAL_PANDA_CHEERS[(cheerIdx - 1) % GENERAL_PANDA_CHEERS.length];
    }
    return activeCompanion.cheers[cheerIdx % activeCompanion.cheers.length];
  }, [activeCompanion.cheers, activeTab, cheerIdx, masteryPercentage, selectedId]);

  const speakKey = `companion_cheer_${selectedId}_${lessonId}_${cheerIdx}`;
  const isSpeaking = speakingKey === speakKey;
  const isLoading = loadingKey === speakKey;

  const handleTapCompanion = () => {
    setTapPulse((prev) => prev + 1);
    const total =
      selectedId === 'panda'
        ? GENERAL_PANDA_CHEERS.length + 1
        : activeCompanion.cheers.length;
    setCheerIdx((prev) => (prev + 1) % total);
  };

  const renderCompanionVisual = () => {
    switch (selectedId) {
      case 'dragon':
        return <DragonCompanionSvg reduced={prefersReducedMotion} />;
      case 'koi':
        return <KoiCompanionSvg reduced={prefersReducedMotion} />;
      case 'rabbit':
        return <JadeRabbitCompanionSvg reduced={prefersReducedMotion} />;
      case 'crane':
        return <CraneCompanionSvg reduced={prefersReducedMotion} />;
      case 'lions':
        return <LionCubsCompanionSvg reduced={prefersReducedMotion} />;
      case 'panda':
      default:
        return <PandaCompanionSvg reduced={prefersReducedMotion} />;
    }
  };

  return (
    <section
      onPointerMove={handleInkCardPointerMove}
      aria-label={`${activeCompanion.cnName} · ${activeCompanion.pyName}`}
      className="ink-card relative bg-gradient-to-r from-[#FCF8F0]/95 via-[#FBF5E8]/95 to-[#F4EAD5]/90 dark:from-[#161B24]/95 dark:via-[#18202B]/95 dark:to-[#1B2532]/95 rounded-2xl border border-[#DFD2BC] dark:border-[#2B3544] px-3.5 py-3 sm:px-5 sm:py-3.5 shadow-xs backdrop-blur-xs"
    >
      {/* Subtle Courtyard Curved Roof Eaves Accent */}
      <CurvedEaveAccent
        side="left"
        className="hidden sm:block absolute -top-1 start-3 w-12 h-4.5 text-bronze-500/35 dark:text-amber-300/20"
      />
      <CurvedEaveAccent
        side="right"
        className="hidden sm:block absolute -top-1 end-3 w-12 h-4.5 text-bronze-500/35 dark:text-amber-300/20"
      />

      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 xl:gap-4">
        {/* Left: Circular Moon Gate Courtyard Stage + Cheer Message */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
          <motion.button
            type="button"
            onClick={handleTapCompanion}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.92 }}
            key={`${selectedId}_${tapPulse}`}
            initial={prefersReducedMotion || tapPulse === 0 ? false : { y: -5, rotate: -3 }}
            animate={{ y: 0, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 16 }}
            aria-label={`${activeCompanion.cnName}: ${currentLine.cn}`}
            className="relative w-16 h-16 sm:w-[78px] sm:h-[78px] shrink-0 rounded-full bg-[#F2E6D0]/95 dark:bg-[#1E2836] border-2 border-[#D4B26C]/80 dark:border-amber-400/35 ring-2 ring-[#E8DEC9]/70 dark:ring-[#2B3544] flex items-center justify-center cursor-pointer select-none overflow-visible p-1 shadow-xs"
          >
            {renderCompanionVisual()}
          </motion.button>

          {/* Companion Name & Mandarin Cheer */}
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold text-bronze-700 dark:text-amber-300">
              <span className="hanzi text-xs text-crimson-700 dark:text-rose-300">
                {activeCompanion.cnName}
              </span>
              <span className="text-[#B8A58B] dark:text-slate-600" aria-hidden="true">
                ·
              </span>
              <span dir="ltr">{activeCompanion.pyName}</span>
            </div>

            <button
              type="button"
              onClick={handleTapCompanion}
              className="text-start block w-full cursor-pointer group focus-visible:outline-2 focus-visible:outline-crimson-600 rounded-lg"
            >
              <p className="hanzi text-sm sm:text-base font-bold text-[#231A14] dark:text-slate-100 group-hover:text-crimson-700 dark:group-hover:text-rose-200 transition-colors leading-snug">
                <HighlightedChineseText
                  text={currentLine.cn}
                  active={isSpeaking}
                  progress={speechProgress}
                />
              </p>
              <p
                className="text-xs font-medium text-crimson-700/90 dark:text-rose-300 leading-snug break-words"
                dir="ltr"
              >
                {currentLine.py}
              </p>
            </button>
          </div>
        </div>

        {/* Right: Courtyard Cultural Animal Switcher + Mandarin TTS Button */}
        <div className="flex items-stretch sm:items-center justify-between xl:justify-end gap-2 w-full xl:w-auto pt-2.5 xl:pt-0 border-t border-[#E8DEC9]/70 dark:border-[#252E3D]/70 xl:border-t-0 shrink-0">
          <div
            role="group"
            aria-label="Courtyard companions"
            className="grid grid-cols-3 sm:grid-cols-6 xl:flex items-center gap-1 flex-1 xl:flex-initial bg-[#EFE6D5]/80 dark:bg-[#11161F]/80 border border-[#E2D5BE] dark:border-[#252E3D] p-1 rounded-xl"
          >
            {COMPANION_PROFILES.map((comp) => {
              const isSelected = comp.id === selectedId;
              return (
                <motion.button
                  key={comp.id}
                  whileTap={{ scale: 0.94 }}
                  type="button"
                  onClick={() => setSelectedId(comp.id)}
                  aria-pressed={isSelected}
                  title={`${comp.cnName} (${comp.pyName})`}
                  className={`hanzi px-2 py-1.5 sm:py-1 rounded-lg text-[11px] font-semibold text-center transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-crimson-600 text-white shadow-xs'
                      : 'text-[#6E5C4B] dark:text-slate-300 hover:text-[#231A14] dark:hover:text-white hover:bg-[#FFFDF9]/75 dark:hover:bg-[#1E2634]'
                  }`}
                >
                  {comp.cnName}
                </motion.button>
              );
            })}
          </div>

          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => onSpeak(currentLine.cn, speakKey)}
            aria-label={t.listen}
            title={t.listen}
            className={`min-h-[40px] sm:min-h-[38px] min-w-[42px] px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
              isSpeaking || isLoading
                ? 'bg-crimson-600 border-crimson-600 text-white shadow-xs'
                : 'bg-[#FFFDF9] dark:bg-[#1E2634] border-[#DFD2BC] dark:border-[#303D50] text-[#5E4E40] dark:text-slate-200 hover:bg-[#F0E6D2] dark:hover:bg-[#273244]'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
            ) : (
              <Volume2 className="w-4 h-4 shrink-0" />
            )}
            <span className="hidden sm:inline whitespace-nowrap">{t.listen}</span>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
