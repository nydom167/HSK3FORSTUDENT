import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, BookMarked, BookOpen, GraduationCap, Layers, Sparkles, X } from 'lucide-react';
import { getHsk4WorkbookUi } from '../data/hsk4Workbook';
import { useI18n } from '../hooks/useI18n';
import type { CourseId } from '../types/hsk';
import { CreatorCreditBadge } from './CreatorCredit';
import {
  ChineseSealStamp,
  CraneCompanionSvg,
  DragonCompanionSvg,
  JadeRabbitCompanionSvg,
  KoiCompanionSvg,
  LionCubsCompanionSvg,
} from './TempleMotifs';

interface WelcomeCourtyardModalProps {
  open: boolean;
  activeCourse: CourseId;
  onSelectCourse: (course: CourseId, startLessonId?: number) => void;
  onOpenPreTestReview: () => void;
  onOpenFastTrack: () => void;
  onOpenWorkbook: (targetCourse?: CourseId) => void;
  onClose: () => void;
}

const FLOATING_PETALS = [
  { left: '6%', dur: '9.5s', delay: '0s', size: 10, color: '#F4A7B9' },
  { left: '16%', dur: '11.2s', delay: '1.6s', size: 8, color: '#FBCFE8' },
  { left: '28%', dur: '10.4s', delay: '3.4s', size: 11, color: '#F4A7B9' },
  { left: '42%', dur: '12s', delay: '0.8s', size: 9, color: '#FDE68A' },
  { left: '56%', dur: '9.8s', delay: '2.5s', size: 10, color: '#F4A7B9' },
  { left: '69%', dur: '11.5s', delay: '4.2s', size: 8, color: '#FBCFE8' },
  { left: '82%', dur: '10.1s', delay: '1.2s', size: 11, color: '#F4A7B9' },
  { left: '92%', dur: '9.4s', delay: '2.0s', size: 9, color: '#FDE68A' },
];

const FIREFLIES = [
  { top: '16%', left: '12%', dur: '4.1s', delay: '0s' },
  { top: '20%', left: '86%', dur: '4.8s', delay: '0.7s' },
  { top: '38%', left: '7%', dur: '3.9s', delay: '1.5s' },
  { top: '42%', left: '92%', dur: '4.5s', delay: '2.1s' },
  { top: '74%', left: '16%', dur: '4.3s', delay: '0.9s' },
  { top: '76%', left: '84%', dur: '5.0s', delay: '1.8s' },
  { top: '86%', left: '34%', dur: '4.6s', delay: '2.6s' },
  { top: '84%', left: '66%', dur: '4.2s', delay: '0.4s' },
];

const WelcomePandaSvg: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 110 100" className="w-full h-full overflow-visible" aria-hidden="true">
    <motion.g
      style={{ transformOrigin: '20px 86px' }}
      animate={reduced ? undefined : { rotate: [-3, 3, -3] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M19 88 L22 18" stroke="#2A8B66" strokeWidth="3.8" strokeLinecap="round" />
      <ellipse cx="13" cy="31" rx="8.5" ry="3.2" transform="rotate(-24 13 31)" fill="#34A87B" />
      <ellipse cx="30" cy="21" rx="8" ry="3" transform="rotate(22 30 21)" fill="#2A8B66" />
      <ellipse cx="12" cy="51" rx="7.5" ry="2.8" transform="rotate(-18 12 51)" fill="#2A8B66" />
    </motion.g>
    <ellipse cx="55" cy="90" rx="25" ry="4.5" fill="rgba(44,33,24,0.18)" />
    <motion.g
      animate={reduced ? undefined : { y: [0, -3.5, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <ellipse cx="42" cy="83" rx="8.5" ry="6.5" fill="#231F20" />
      <ellipse cx="68" cy="83" rx="8.5" ry="6.5" fill="#231F20" />
      <ellipse cx="55" cy="70" rx="20" ry="16" fill="#FFFDF9" stroke="#2D241E" strokeWidth="1.6" />
      <path d="M36 66 C42 58, 68 58, 74 66 C71 71, 39 71, 36 66 Z" fill="#231F20" />
      <path d="M42 58 Q55 64 68 58 L65 63 Q55 68 45 63 Z" fill="#B42B1E" />
      <ellipse cx="36" cy="70" rx="7" ry="5.5" transform="rotate(-22 36 70)" fill="#231F20" />
      <rect x="27" y="67" width="13" height="6" rx="2" fill="#E5CFA0" stroke="#875F20" strokeWidth="1.2" />
      <motion.g
        style={{ transformOrigin: '72px 66px' }}
        animate={reduced ? undefined : { rotate: [0, 18, -4, 20, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.9, ease: 'easeInOut' }}
      >
        <ellipse cx="78" cy="58" rx="6.5" ry="8.5" transform="rotate(28 78 58)" fill="#231F20" />
        <circle cx="79" cy="56" r="2.6" fill="#F2B5BA" opacity="0.8" />
      </motion.g>
      <circle cx="35" cy="22" r="8.5" fill="#231F20" />
      <circle cx="75" cy="22" r="8.5" fill="#231F20" />
      <ellipse cx="55" cy="40" rx="23" ry="19.5" fill="#FFFDF9" stroke="#2D241E" strokeWidth="1.6" />
      <ellipse cx="45" cy="39" rx="6.5" ry="7.8" transform="rotate(-14 45 39)" fill="#231F20" />
      <ellipse cx="65" cy="39" rx="6.5" ry="7.8" transform="rotate(14 65 39)" fill="#231F20" />
      <circle cx="46" cy="38" r="2.5" fill="#FFFFFF" />
      <circle cx="64" cy="38" r="2.5" fill="#FFFFFF" />
      <circle cx="46.8" cy="37.2" r="1" fill="#231F20" />
      <circle cx="63.2" cy="37.2" r="1" fill="#231F20" />
      <ellipse cx="38" cy="46" rx="3.8" ry="2.1" fill="#F49A9A" opacity="0.7" />
      <ellipse cx="72" cy="46" rx="3.8" ry="2.1" fill="#F49A9A" opacity="0.7" />
      <ellipse cx="55" cy="45" rx="3.2" ry="2.2" fill="#231F20" />
      <path d="M50 49 Q55 53 60 49" fill="none" stroke="#231F20" strokeWidth="1.8" strokeLinecap="round" />
    </motion.g>
  </svg>
);

const ButterflySvg: React.FC<{ reduced: boolean; accent?: string }> = ({
  reduced,
  accent = '#CE3B2B',
}) => (
  <svg viewBox="0 0 64 56" className="w-full h-full overflow-visible" aria-hidden="true">
    <motion.g
      style={{ transformOrigin: '32px 28px' }}
      animate={reduced ? undefined : { y: [0, -6, 0], rotate: [-6, 6, -6] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.path
        d="M32 28 C18 8, 4 14, 10 28 C14 36, 24 34, 32 28 Z"
        fill={accent}
        stroke="#875F20"
        strokeWidth="1.1"
        style={{ transformOrigin: '32px 28px' }}
        animate={reduced ? undefined : { scaleX: [1, 0.42, 1] }}
        transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M32 28 C46 8, 60 14, 54 28 C50 36, 40 34, 32 28 Z"
        fill="#D4B26C"
        stroke="#875F20"
        strokeWidth="1.1"
        style={{ transformOrigin: '32px 28px' }}
        animate={reduced ? undefined : { scaleX: [1, 0.42, 1] }}
        transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M32 30 C20 34, 12 46, 22 46 C28 46, 31 38, 32 30 Z"
        fill="#F4A7B9"
        stroke="#875F20"
        strokeWidth="1"
        style={{ transformOrigin: '32px 30px' }}
        animate={reduced ? undefined : { scaleX: [1, 0.48, 1] }}
        transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M32 30 C44 34, 52 46, 42 46 C36 46, 33 38, 32 30 Z"
        fill="#F4C3BB"
        stroke="#875F20"
        strokeWidth="1"
        style={{ transformOrigin: '32px 30px' }}
        animate={reduced ? undefined : { scaleX: [1, 0.48, 1] }}
        transition={{ duration: 0.75, repeat: Infinity, ease: 'easeInOut' }}
      />
      <ellipse cx="32" cy="30" rx="2.3" ry="10" fill="#231A14" />
      <path d="M31 20 Q26 12 22 13 M33 20 Q38 12 42 13" fill="none" stroke="#231A14" strokeWidth="1.2" strokeLinecap="round" />
    </motion.g>
  </svg>
);

const SwallowSvg: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 80 56" className="w-full h-full overflow-visible" aria-hidden="true">
    <motion.g
      animate={reduced ? undefined : { y: [0, -4, 0], x: [0, 5, 0] }}
      transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path d="M22 30 L6 22 L15 30 L8 39 Z" fill="#1E293B" />
      <ellipse cx="38" cy="30" rx="16" ry="7.5" fill="#1E293B" />
      <ellipse cx="42" cy="32.5" rx="10" ry="4.5" fill="#FFFDF9" />
      <ellipse cx="52" cy="30.5" rx="4.5" ry="3.2" fill="#CE3B2B" />
      <polygon points="55,28.5 64,29.5 55,31" fill="#C29644" />
      <circle cx="51" cy="27.5" r="1.2" fill="#FFFDF9" />
      <motion.path
        d="M34 27 C24 8, 12 10, 18 22 C24 28, 30 29, 38 28 Z"
        fill="#334155"
        style={{ transformOrigin: '36px 28px' }}
        animate={reduced ? undefined : { rotate: [-14, 16, -14] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.g>
  </svg>
);

const HangingLanternSvg: React.FC<{ reduced: boolean; delay?: number }> = ({
  reduced,
  delay = 0,
}) => (
  <motion.svg
    viewBox="0 0 56 108"
    className="w-full h-full overflow-visible"
    style={{ transformOrigin: '28px 0px' }}
    animate={reduced ? undefined : { rotate: [-4, 4, -4] }}
    transition={{ duration: 4.2, delay, repeat: Infinity, ease: 'easeInOut' }}
    aria-hidden="true"
  >
    <line x1="28" y1="0" x2="28" y2="16" stroke="#A5782C" strokeWidth="1.8" />
    <rect x="19" y="16" width="18" height="4.5" rx="2" fill="#875F20" />
    <ellipse cx="28" cy="42" rx="22" ry="25" fill="rgba(239, 68, 68, 0.22)" />
    <ellipse cx="28" cy="42" rx="16" ry="21" fill="#CE3B2B" stroke="#D4B26C" strokeWidth="1.4" />
    <ellipse cx="28" cy="42" rx="8.5" ry="21" fill="none" stroke="#FDE68A" strokeOpacity="0.6" strokeWidth="1" />
    <ellipse cx="28" cy="42" rx="5" ry="8" fill="#FDE68A" fillOpacity="0.68" />
    <rect x="20" y="62" width="16" height="4.5" rx="2" fill="#875F20" />
    <motion.g
      style={{ transformOrigin: '28px 66px' }}
      animate={reduced ? undefined : { rotate: [3, -4, 3] }}
      transition={{ duration: 3, delay: delay + 0.3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <line x1="25" y1="67" x2="23" y2="95" stroke="#B42B1E" strokeWidth="1.5" />
      <line x1="28" y1="67" x2="28" y2="99" stroke="#CE3B2B" strokeWidth="1.8" />
      <line x1="31" y1="67" x2="33" y2="95" stroke="#B42B1E" strokeWidth="1.5" />
      <circle cx="28" cy="69" r="2.3" fill="#D4B26C" />
    </motion.g>
  </motion.svg>
);

const IncenseBurnerObject: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <div className="relative w-11 h-12 sm:w-14 sm:h-16 flex items-end justify-center select-none pointer-events-none" aria-hidden="true">
    {!reduced && (
      <>
        <span
          className="courtyard-smoke absolute bottom-8 sm:bottom-10 left-1/2 -translate-x-1/2 w-2 h-6 sm:w-2.5 sm:h-8 rounded-full bg-gradient-to-t from-bronze-400/55 to-transparent blur-[1px]"
          style={{ '--smoke-dur': '3.8s', '--smoke-delay': '0s' } as React.CSSProperties}
        />
        <span
          className="courtyard-smoke absolute bottom-8 sm:bottom-10 left-[44%] w-2 h-7 sm:w-2.5 sm:h-9 rounded-full bg-gradient-to-t from-amber-300/50 to-transparent blur-[1px]"
          style={{ '--smoke-dur': '4.4s', '--smoke-delay': '1.4s' } as React.CSSProperties}
        />
      </>
    )}
    <svg viewBox="0 0 64 56" className="w-10 h-9 sm:w-13 sm:h-12">
      <line x1="28" y1="22" x2="25" y2="8" stroke="#875F20" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="32" y1="22" x2="32" y2="6" stroke="#875F20" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="36" y1="22" x2="39" y2="8" stroke="#875F20" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="25" cy="8" r="1.4" fill="#EF4444" />
      <circle cx="32" cy="6" r="1.4" fill="#EF4444" />
      <circle cx="39" cy="8" r="1.4" fill="#EF4444" />
      <path d="M16 25 C12 20, 16 17, 20 22" fill="none" stroke="#A5782C" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M48 25 C52 20, 48 17, 44 22" fill="none" stroke="#A5782C" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="32" cy="31" rx="16" ry="10" fill="#C29644" stroke="#684818" strokeWidth="1.4" />
      <ellipse cx="32" cy="23" rx="13" ry="3.5" fill="#E5CFA0" stroke="#684818" strokeWidth="1.2" />
      <path d="M24 31 Q32 35 40 31" fill="none" stroke="#684818" strokeWidth="1.2" />
      <line x1="22" y1="40" x2="20" y2="50" stroke="#875F20" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="32" y1="41" x2="32" y2="51" stroke="#875F20" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="42" y1="40" x2="44" y2="50" stroke="#875F20" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  </div>
);

const ScrollAndTeaObject: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 88 58" className="w-15 h-10 sm:w-20 sm:h-13 overflow-visible pointer-events-none select-none" aria-hidden="true">
    <rect x="8" y="26" width="46" height="22" rx="3" fill="#FFFDF5" stroke="#A5782C" strokeWidth="1.4" />
    <rect x="4" y="23" width="6" height="28" rx="3" fill="#875F20" />
    <rect x="52" y="23" width="6" height="28" rx="3" fill="#875F20" />
    <line x1="16" y1="33" x2="44" y2="33" stroke="#C29644" strokeWidth="1.3" strokeLinecap="round" />
    <line x1="16" y1="39" x2="38" y2="39" stroke="#C29644" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="44" cy="41" r="3" fill="#B42B1E" opacity="0.85" />
    <g transform="translate(60, 22)">
      {!reduced && (
        <motion.path
          d="M12 3 C9 -2, 16 -5, 13 -10"
          fill="none"
          stroke="#C29644"
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={{ y: [0, -4, 0], opacity: [0.3, 0.85, 0.3] }}
          transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <path d="M18 14 C23 12, 23 22, 18 21" fill="none" stroke="#1F7252" strokeWidth="2" strokeLinecap="round" />
      <path d="M6 15 L1 10" stroke="#1F7252" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="12" cy="18" rx="8" ry="7" fill="#D7EFE2" stroke="#1F7252" strokeWidth="1.3" />
      <circle cx="12" cy="10" r="2.2" fill="#2A8B66" />
    </g>
  </svg>
);

const StoneLanternObject: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 48 80" className="w-8 h-14 sm:w-11 sm:h-18 overflow-visible pointer-events-none select-none" aria-hidden="true">
    <path d="M8 22 L24 8 L40 22 Z" fill="#8E7D6A" stroke="#4B3412" strokeWidth="1.3" />
    <circle cx="24" cy="6" r="3" fill="#C29644" />
    <rect x="14" y="22" width="20" height="16" rx="2" fill="#E5D8C1" stroke="#684818" strokeWidth="1.2" />
    <motion.rect
      x="18"
      y="25"
      width="12"
      height="10"
      rx="1.5"
      fill="#FDE68A"
      animate={reduced ? undefined : { opacity: [0.55, 1, 0.55] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
    />
    <rect x="12" y="38" width="24" height="4" rx="1.5" fill="#9E8C75" />
    <rect x="19" y="42" width="10" height="24" fill="#B5A48B" stroke="#684818" strokeWidth="1.2" />
    <rect x="10" y="66" width="28" height="7" rx="2" fill="#8E7D6A" stroke="#4B3412" strokeWidth="1.2" />
  </svg>
);

const PlumTreeBranchSvg: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
  <svg
    viewBox="0 0 220 150"
    className={`w-28 sm:w-44 lg:w-56 h-20 sm:h-28 lg:h-36 pointer-events-none select-none ${
      side === 'right' ? '-scale-x-100' : ''
    }`}
    aria-hidden="true"
  >
    <path
      d="M0 18 Q65 28 115 62 Q155 88 205 94"
      fill="none"
      stroke="#5C3D28"
      strokeWidth="6"
      strokeLinecap="round"
    />
    <path
      d="M62 34 Q95 16 142 22"
      fill="none"
      stroke="#5C3D28"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <path
      d="M108 58 Q138 42 172 46"
      fill="none"
      stroke="#5C3D28"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    {[
      [48, 22, 9],
      [78, 36, 8],
      [115, 22, 10],
      [142, 24, 7],
      [135, 58, 9],
      [168, 48, 8],
      [194, 90, 9],
      [92, 54, 7],
    ].map(([cx, cy, r], i) => (
      <g key={i}>
        <circle cx={cx} cy={cy} r={r} fill="#F4A7B9" opacity="0.92" />
        <circle cx={cx - 3} cy={cy - 2} r={r * 0.65} fill="#FBCFE8" />
        <circle cx={cx} cy={cy} r={2.2} fill="#FDE68A" />
      </g>
    ))}
  </svg>
);

/** Royal crimson & gold silk theater/palace curtains that part open to reveal the courtyard intro */
const ImperialCurtainReveal: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <div className="fixed inset-0 z-30 pointer-events-none overflow-hidden" aria-hidden="true">
    {/* Top Golden-Trimmed Silk Pelmet / Valance */}
    <motion.div
      initial={reduced ? { y: 0 } : { y: -32 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 h-4 sm:h-6 w-full bg-gradient-to-b from-[#6B140E] via-[#912117] to-[#721A12] border-b-2 border-amber-300/80 shadow-lg"
    >
      <div
        className="w-full h-full opacity-35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, rgba(253,230,138,0.35) 0px, rgba(253,230,138,0.35) 2px, transparent 2px, transparent 28px)',
        }}
      />
    </motion.div>

    {/* Left Silk Curtain Panel */}
    <motion.div
      initial={reduced ? { x: '-100%' } : { x: '0%' }}
      animate={{ x: '-100%' }}
      transition={{ duration: 1.35, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-y-0 left-0 w-1/2 z-10 shadow-[12px_0_32px_rgba(0,0,0,0.45)]"
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, #6E150E 0px, #9D2419 18px, #B42B1E 34px, #7A1811 52px)',
      }}
    >
      {/* Inner Gold Brocade Trim */}
      <div className="absolute inset-y-0 right-0 w-3 sm:w-5 bg-gradient-to-l from-amber-300 via-bronze-400 to-amber-500/80 border-l border-amber-200/70" />
      <div className="absolute top-1/2 -translate-y-1/2 right-4 sm:right-7 w-3 h-14 sm:w-4 sm:h-20 rounded-full bg-gradient-to-b from-amber-200 via-bronze-400 to-amber-700 shadow-md" />
    </motion.div>

    {/* Right Silk Curtain Panel */}
    <motion.div
      initial={reduced ? { x: '100%' } : { x: '0%' }}
      animate={{ x: '100%' }}
      transition={{ duration: 1.35, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-y-0 right-0 w-1/2 z-10 shadow-[-12px_0_32px_rgba(0,0,0,0.45)]"
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, #7A1811 0px, #B42B1E 18px, #9D2419 34px, #6E150E 52px)',
      }}
    >
      {/* Inner Gold Brocade Trim */}
      <div className="absolute inset-y-0 left-0 w-3 sm:w-5 bg-gradient-to-r from-amber-300 via-bronze-400 to-amber-500/80 border-r border-amber-200/70" />
      <div className="absolute top-1/2 -translate-y-1/2 left-4 sm:left-7 w-3 h-14 sm:w-4 sm:h-20 rounded-full bg-gradient-to-b from-amber-200 via-bronze-400 to-amber-700 shadow-md" />
    </motion.div>
  </div>
);

export const WelcomeCourtyardModal: React.FC<WelcomeCourtyardModalProps> = ({
  open,
  activeCourse,
  onSelectCourse,
  onOpenPreTestReview,
  onOpenFastTrack,
  onOpenWorkbook,
  onClose,
}) => {
  const { locale, t } = useI18n();
  const prefersReducedMotion = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [reactingId, setReactingId] = useState<string | null>(null);
  const reactTimerRef = useRef<number | null>(null);

  const triggerReact = (id: string) => {
    if (reactTimerRef.current) {
      window.clearTimeout(reactTimerRef.current);
    }
    setReactingId(id);
    reactTimerRef.current = window.setTimeout(() => {
      setReactingId((prev) => (prev === id ? null : prev));
    }, 550);
  };

  useEffect(() => {
    return () => {
      if (reactTimerRef.current) {
        window.clearTimeout(reactTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || prefersReducedMotion || typeof window === 'undefined') return;
    const node = stageRef.current;
    if (!node) return;
    const onMove = (e: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${x - 220}px, ${y - 220}px, 0)`;
      }
    };
    node.addEventListener('pointermove', onMove, { passive: true });
    return () => node.removeEventListener('pointermove', onMove);
  }, [open, prefersReducedMotion]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={stageRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label={t.welcomeIntroAriaLabel}
          className="fixed inset-0 z-[95] overflow-y-auto bg-gradient-to-b from-[#F4DFBC] via-[#F9EDD7] to-[#D8EAD9] dark:from-[#0C1322] dark:via-[#141F30] dark:to-[#0E1E21]"
        >
          {/* Opening Silk Curtains Parting Animation */}
          <ImperialCurtainReveal reduced={prefersReducedMotion} />

          {/* Scenic Animated Temple Courtyard Background (Fully Visible Around Compact Mobile/Tablet Card) */}
          <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {!prefersReducedMotion && (
              <div
                ref={spotlightRef}
                className="absolute top-0 left-0 w-[440px] h-[440px] rounded-full opacity-75 dark:opacity-50 bg-[radial-gradient(circle,rgba(245,196,95,0.28)_0%,rgba(206,59,43,0.08)_46%,transparent_72%)]"
              />
            )}

            {/* Golden Imperial Sun / Moon Halo */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { scale: [1, 1.04, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-8 sm:top-12 left-1/2 -translate-x-1/2 w-52 h-52 sm:w-76 sm:h-76 rounded-full bg-gradient-to-b from-amber-200/75 via-amber-100/35 to-transparent dark:from-amber-200/20 dark:via-amber-300/10 dark:to-transparent blur-[1px]"
            />

            {/* Drifting Silk Clouds */}
            <svg
              viewBox="0 0 320 70"
              className="courtyard-cloud absolute top-10 left-[3%] w-40 sm:w-64 opacity-60 dark:opacity-20 text-[#FFFDF9]"
              style={{ '--cloud-dur': '20s', '--cloud-delay': '0s' } as React.CSSProperties}
              fill="currentColor"
            >
              <path d="M24 52 H286 C298 52 304 38 290 34 C288 18 264 12 248 22 C234 4 198 6 188 26 C172 16 146 22 140 36 C122 28 96 34 90 44 C70 36 42 40 24 52 Z" />
            </svg>
            <svg
              viewBox="0 0 320 70"
              className="courtyard-cloud absolute top-16 right-[4%] w-36 sm:w-60 opacity-55 dark:opacity-18 text-[#FFFDF9]"
              style={{ '--cloud-dur': '24s', '--cloud-delay': '3s' } as React.CSSProperties}
              fill="currentColor"
            >
              <path d="M24 52 H286 C298 52 304 38 290 34 C288 18 264 12 248 22 C234 4 198 6 188 26 C172 16 146 22 140 36 C122 28 96 34 90 44 C70 36 42 40 24 52 Z" />
            </svg>

            {/* Distant Mountains & Grand Imperial Temple Hall */}
            <svg
              viewBox="0 0 1440 420"
              preserveAspectRatio="xMidYMax slice"
              className="absolute bottom-20 sm:bottom-24 inset-x-0 w-full h-[56vh] text-[#C8AE82]/40 dark:text-[#1D293B]/82"
              fill="currentColor"
            >
              <path d="M0 320 Q210 180 420 265 Q660 140 900 245 Q1160 155 1440 270 L1440 420 L0 420 Z" />
              <path
                d="M0 350 Q310 250 580 315 Q890 230 1160 305 Q1310 270 1440 310 L1440 420 L0 420 Z"
                opacity="0.7"
              />
              <g transform="translate(520, 82)" className="text-[#8F281D]/38 dark:text-[#283548]/88">
                <path d="M110 38 Q200 10 290 38 L272 48 Q200 28 128 48 Z" />
                <rect x="148" y="48" width="104" height="32" />
                <path d="M75 82 Q200 44 325 82 L302 96 Q200 66 98 96 Z" />
                <rect x="116" y="96" width="168" height="44" />
                <path d="M30 142 Q200 94 370 142 L344 160 Q200 120 56 160 Z" />
                <rect x="74" y="160" width="252" height="90" opacity="0.65" />
                <circle cx="200" cy="210" r="34" fill="rgba(253, 230, 138, 0.38)" />
              </g>
              <g transform="translate(150, 195)" className="text-[#9E7B48]/34 dark:text-[#222E40]/75">
                <path d="M10 38 Q100 10 190 38 L172 48 Q100 28 28 48 Z" />
                <rect x="44" y="48" width="112" height="82" opacity="0.7" />
              </g>
              <g transform="translate(1090, 195)" className="text-[#9E7B48]/34 dark:text-[#222E40]/75">
                <path d="M10 38 Q100 10 190 38 L172 48 Q100 28 28 48 Z" />
                <rect x="44" y="48" width="112" height="82" opacity="0.7" />
              </g>
            </svg>

            {/* Courtyard Terrace Floor & Jade Koi Pond */}
            <div className="absolute bottom-0 inset-x-0 h-26 sm:h-32 bg-gradient-to-b from-[#DFCCA9]/92 via-[#CBB187]/94 to-[#277862]/88 dark:from-[#1A2433]/95 dark:via-[#14202D]/95 dark:to-[#0E2B2A]/95 border-t-2 border-bronze-400/50 dark:border-amber-400/20">
              <div className="absolute bottom-0 inset-x-0 h-13 sm:h-16 bg-gradient-to-b from-[#338C72]/85 to-[#1A5847]/95 dark:from-[#144340]/90 dark:to-[#0A2628]/95 border-t border-jade-500/40" />
              <svg
                viewBox="0 0 1200 60"
                preserveAspectRatio="none"
                className="absolute bottom-0.5 inset-x-0 w-full h-12 opacity-85"
              >
                <ellipse cx="140" cy="36" rx="34" ry="9" fill="#2A8B66" />
                <ellipse cx="320" cy="44" rx="28" ry="7" fill="#1F7252" />
                <ellipse cx="890" cy="40" rx="32" ry="8" fill="#2A8B66" />
                <ellipse cx="1070" cy="34" rx="26" ry="7" fill="#1F7252" />
                <circle cx="148" cy="29" r="5.5" fill="#F4A7B9" />
                <circle cx="886" cy="33" r="5" fill="#FBCFE8" />
              </svg>
            </div>

            {/* Plum Blossom Branches */}
            <div className="absolute top-2 left-0">
              <PlumTreeBranchSvg side="left" />
            </div>
            <div className="absolute top-2 right-0">
              <PlumTreeBranchSvg side="right" />
            </div>

            {/* Swaying Palace Lanterns (Interactive Left & Right + Mid) */}
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="lantern"
              onClick={() => triggerReact('lantern_left')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.9, rotate: -10 }}
              animate={
                reactingId === 'lantern_left' && !prefersReducedMotion
                  ? { rotate: [-12, 12, -8, 4, 0], scale: [1, 1.15, 1] }
                  : undefined
              }
              transition={{ duration: 0.55 }}
              className="pointer-events-auto cursor-pointer absolute top-2 left-[5%] sm:left-[12%] w-8 h-16 sm:w-11 sm:h-22"
            >
              <HangingLanternSvg reduced={prefersReducedMotion} delay={0} />
            </motion.button>
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="lantern"
              onClick={() => triggerReact('lantern_mid_l')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.9, rotate: 10 }}
              animate={
                reactingId === 'lantern_mid_l' && !prefersReducedMotion
                  ? { rotate: [12, -12, 8, -4, 0], scale: [1, 1.15, 1] }
                  : undefined
              }
              transition={{ duration: 0.55 }}
              className="hidden xl:block pointer-events-auto cursor-pointer absolute top-2 left-[22%] w-9 h-18"
            >
              <HangingLanternSvg reduced={prefersReducedMotion} delay={0.9} />
            </motion.button>
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="lantern"
              onClick={() => triggerReact('lantern_mid_r')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.9, rotate: -10 }}
              animate={
                reactingId === 'lantern_mid_r' && !prefersReducedMotion
                  ? { rotate: [-12, 12, -8, 4, 0], scale: [1, 1.15, 1] }
                  : undefined
              }
              transition={{ duration: 0.55 }}
              className="hidden xl:block pointer-events-auto cursor-pointer absolute top-2 right-[22%] w-9 h-18"
            >
              <HangingLanternSvg reduced={prefersReducedMotion} delay={1.6} />
            </motion.button>
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="lantern"
              onClick={() => triggerReact('lantern_right')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.9, rotate: 10 }}
              animate={
                reactingId === 'lantern_right' && !prefersReducedMotion
                  ? { rotate: [12, -12, 8, -4, 0], scale: [1, 1.15, 1] }
                  : undefined
              }
              transition={{ duration: 0.55 }}
              className="pointer-events-auto cursor-pointer absolute top-2 right-[5%] sm:right-[12%] w-8 h-16 sm:w-11 sm:h-22"
            >
              <HangingLanternSvg reduced={prefersReducedMotion} delay={0.5} />
            </motion.button>

            {/* Fireflies */}
            {!prefersReducedMotion &&
              FIREFLIES.map((ff, idx) => (
                <span
                  key={idx}
                  className="courtyard-firefly absolute w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-amber-300 shadow-[0_0_10px_rgba(253,224,71,0.9)]"
                  style={
                    {
                      top: ff.top,
                      left: ff.left,
                      '--ff-dur': ff.dur,
                      '--ff-delay': ff.delay,
                    } as React.CSSProperties
                  }
                />
              ))}

            {/* Drifting Petals */}
            {!prefersReducedMotion &&
              FLOATING_PETALS.map((petal, idx) => (
                <span
                  key={idx}
                  className="courtyard-petal absolute -top-6 rounded-tl-full rounded-br-full opacity-80"
                  style={
                    {
                      left: petal.left,
                      width: `${petal.size}px`,
                      height: `${petal.size * 0.72}px`,
                      backgroundColor: petal.color,
                      '--petal-dur': petal.dur,
                      '--petal-delay': petal.delay,
                    } as React.CSSProperties
                  }
                />
              ))}
          </div>

          {/* Interactive Scenic Animals & Cultural Objects Framed Around Top & Bottom Perimeter */}
          <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden" aria-hidden="true">
            {/* Top-Left Sky: Auspicious Dragon */}
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="pearl"
              onClick={() => triggerReact('dragon')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.88, y: -14 }}
              animate={
                reactingId === 'dragon' && !prefersReducedMotion
                  ? { scale: [1, 1.24, 1], rotate: [-8, 8, -4, 0], y: [0, -14, 0] }
                  : prefersReducedMotion
                    ? undefined
                    : { y: [0, -8, 0, -5, 0], x: [0, 12, 0, -6, 0], rotate: [-2, 3, -2] }
              }
              transition={
                reactingId === 'dragon'
                  ? { duration: 0.52 }
                  : { duration: 7.2, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-auto cursor-pointer absolute top-10 sm:top-12 md:top-8 left-[12%] sm:left-[15%] md:left-[8%] xl:left-[17%] w-16 h-13 sm:w-22 sm:h-18 lg:w-26 lg:h-22"
            >
              <DragonCompanionSvg reduced={prefersReducedMotion} />
            </motion.button>

            {/* Top-Right Sky: Red-Crowned Crane */}
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="cloud"
              onClick={() => triggerReact('crane')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.88, y: -14 }}
              animate={
                reactingId === 'crane' && !prefersReducedMotion
                  ? { scale: [1, 1.22, 1], y: [0, -14, 0] }
                  : prefersReducedMotion
                    ? undefined
                    : { y: [0, -7, 0], x: [0, -14, 0] }
              }
              transition={
                reactingId === 'crane'
                  ? { duration: 0.5 }
                  : { duration: 6.4, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-auto cursor-pointer absolute top-10 sm:top-12 md:top-8 right-[12%] sm:right-[15%] md:right-[8%] xl:right-[17%] w-14 h-12 sm:w-20 sm:h-16 lg:w-24 lg:h-20"
            >
              <CraneCompanionSvg reduced={prefersReducedMotion} />
            </motion.button>

            {/* Mid-Left Air: Spring Swallow */}
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="blossom"
              onClick={() => triggerReact('swallow')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.88, y: -12 }}
              animate={
                reactingId === 'swallow' && !prefersReducedMotion
                  ? { scale: [1, 1.24, 1], rotate: [0, -14, 10, 0] }
                  : prefersReducedMotion
                    ? undefined
                    : { x: [0, 18, 0], y: [0, -10, 4, 0] }
              }
              transition={
                reactingId === 'swallow'
                  ? { duration: 0.48 }
                  : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-auto cursor-pointer absolute top-[24%] sm:top-[26%] left-[1.5%] sm:left-[2%] lg:left-[3%] w-10 h-8 sm:w-12 sm:h-10 lg:w-15 lg:h-12"
            >
              <SwallowSvg reduced={prefersReducedMotion} />
            </motion.button>

            {/* Mid-Right Air: Butterflies */}
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="fan"
              onClick={() => triggerReact('butterfly_r')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.88, y: -10 }}
              animate={
                reactingId === 'butterfly_r' && !prefersReducedMotion
                  ? { scale: [1, 1.28, 1], rotate: [-16, 16, 0] }
                  : prefersReducedMotion
                    ? undefined
                    : { x: [0, -12, 6, 0], y: [0, -12, -4, 0] }
              }
              transition={
                reactingId === 'butterfly_r'
                  ? { duration: 0.48 }
                  : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-auto cursor-pointer absolute top-[26%] sm:top-[30%] right-[1.5%] sm:right-[2.5%] lg:right-[4%] w-9 h-8 sm:w-11 sm:h-10 lg:w-14 lg:h-12"
            >
              <ButterflySvg reduced={prefersReducedMotion} accent="#CE3B2B" />
            </motion.button>

            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="blossom"
              onClick={() => triggerReact('butterfly_l')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.88, y: -10 }}
              animate={
                reactingId === 'butterfly_l' && !prefersReducedMotion
                  ? { scale: [1, 1.28, 1], rotate: [16, -16, 0] }
                  : prefersReducedMotion
                    ? undefined
                    : { x: [0, 10, -5, 0], y: [0, -9, 3, 0] }
              }
              transition={
                reactingId === 'butterfly_l'
                  ? { duration: 0.48 }
                  : { duration: 5.2, delay: 0.7, repeat: Infinity, ease: 'easeInOut' }
              }
              className="hidden sm:block pointer-events-auto cursor-pointer absolute top-[54%] left-[2%] lg:left-[6%] w-10 h-9 lg:w-12 lg:h-11"
            >
              <ButterflySvg reduced={prefersReducedMotion} accent="#2A8B66" />
            </motion.button>

            {/* Bottom Terrace Left: Stone Lantern, Panda & Incense */}
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="lantern"
              onClick={() => triggerReact('stone_lantern')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.9, y: -6 }}
              animate={
                reactingId === 'stone_lantern' && !prefersReducedMotion
                  ? { scale: [1, 1.2, 1], y: [0, -6, 0] }
                  : undefined
              }
              transition={{ duration: 0.45 }}
              className="hidden sm:block pointer-events-auto cursor-pointer absolute bottom-16 lg:bottom-20 left-[2%] lg:left-[5%]"
            >
              <StoneLanternObject reduced={prefersReducedMotion} />
            </motion.button>

            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="teacup"
              onClick={() => triggerReact('panda')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.88, y: -12 }}
              animate={
                reactingId === 'panda' && !prefersReducedMotion
                  ? { scale: [1, 1.22, 1], y: [0, -14, 0] }
                  : undefined
              }
              transition={{ duration: 0.5 }}
              className="pointer-events-auto cursor-pointer absolute bottom-9 sm:bottom-10 md:bottom-6 left-[3%] sm:left-[7%] xl:left-[10%] w-16 h-14 sm:w-20 sm:h-18 lg:w-24 lg:h-22"
            >
              <WelcomePandaSvg reduced={prefersReducedMotion} />
            </motion.button>

            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="cloud"
              onClick={() => triggerReact('incense')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.9, y: -6 }}
              animate={
                reactingId === 'incense' && !prefersReducedMotion
                  ? { scale: [1, 1.2, 1], y: [0, -7, 0] }
                  : undefined
              }
              transition={{ duration: 0.45 }}
              className="pointer-events-auto cursor-pointer absolute bottom-11 sm:bottom-12 md:bottom-8 left-[21%] sm:left-[20%] xl:left-[25%]"
            >
              <IncenseBurnerObject reduced={prefersReducedMotion} />
            </motion.button>

            {/* Bottom Terrace Right: Stone Lions, Scroll & Tea, Jade Rabbit */}
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="bell"
              onClick={() => triggerReact('lions')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.9, y: -12 }}
              animate={
                reactingId === 'lions' && !prefersReducedMotion
                  ? { scale: [1, 1.22, 1], y: [0, -12, 0] }
                  : undefined
              }
              transition={{ duration: 0.5 }}
              className="hidden xl:block pointer-events-auto cursor-pointer absolute bottom-13 right-[23%] w-20 h-16 lg:w-24 lg:h-20"
            >
              <LionCubsCompanionSvg reduced={prefersReducedMotion} />
            </motion.button>

            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="scroll"
              onClick={() => triggerReact('scroll_tea')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.9, y: -8 }}
              animate={
                reactingId === 'scroll_tea' && !prefersReducedMotion
                  ? { scale: [1, 1.2, 1], y: [0, -8, 0] }
                  : undefined
              }
              transition={{ duration: 0.45 }}
              className="hidden sm:block pointer-events-auto cursor-pointer absolute bottom-12 md:bottom-8 right-[16%] xl:right-[16%]"
            >
              <ScrollAndTeaObject reduced={prefersReducedMotion} />
            </motion.button>

            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="moon"
              onClick={() => triggerReact('rabbit')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.88, y: -12 }}
              animate={
                reactingId === 'rabbit' && !prefersReducedMotion
                  ? { scale: [1, 1.24, 1], y: [0, -14, 0] }
                  : prefersReducedMotion
                    ? undefined
                    : { y: [0, -5, 0] }
              }
              transition={
                reactingId === 'rabbit'
                  ? { duration: 0.5 }
                  : { duration: 3.1, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-auto cursor-pointer absolute bottom-9 sm:bottom-10 md:bottom-6 right-[3%] sm:right-[7%] xl:right-[8%] w-15 h-13 sm:w-19 sm:h-17 lg:w-22 lg:h-20"
            >
              <JadeRabbitCompanionSvg reduced={prefersReducedMotion} />
            </motion.button>

            {/* Bottom Jade Pond: Twin Koi */}
            <motion.button
              type="button"
              tabIndex={-1}
              data-touch-object="lotus"
              onClick={() => triggerReact('koi')}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.88, y: -10 }}
              animate={
                reactingId === 'koi' && !prefersReducedMotion
                  ? { scale: [1, 1.24, 1], y: [0, -12, 0] }
                  : prefersReducedMotion
                    ? undefined
                    : { x: [-24, 30, -24], y: [0, -3, 0] }
              }
              transition={
                reactingId === 'koi'
                  ? { duration: 0.5 }
                  : { duration: 8.5, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-auto cursor-pointer absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 w-18 h-11 sm:w-24 sm:h-14 lg:w-28 lg:h-16"
            >
              <KoiCompanionSvg reduced={prefersReducedMotion} />
            </motion.button>
          </div>

          {/* Centered Compact Intro Card (Balanced on mobile & tablet so scenic background shines around it) */}
          <div className="relative z-20 min-h-full pointer-events-none flex justify-center px-3.5 py-4 sm:px-6 sm:py-6 md:py-8">
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.92, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{
                duration: 0.42,
                delay: prefersReducedMotion ? 0 : 0.45,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="pointer-events-auto relative my-auto w-full max-w-[400px] sm:max-w-[620px] md:max-w-[680px] lg:max-w-[720px] overflow-hidden rounded-2xl sm:rounded-3xl border-2 border-bronze-400/80 dark:border-amber-400/35 bg-[#FBF4E6]/88 dark:bg-[#131A26]/88 backdrop-blur-md shadow-2xl"
            >
              {/* Crimson & Gold Trim */}
              <div className="h-1 sm:h-1.5 bg-gradient-to-r from-crimson-700 via-bronze-400 to-crimson-700" />

              <div className="p-3.5 sm:p-5 space-y-2.5 sm:space-y-3.5">
                {/* Compact Header */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ChineseSealStamp character="迎" size="sm" />
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-crimson-700 dark:text-amber-300 leading-snug">
                        {t.courtyardHallName}
                      </p>
                      <h1 className="hanzi-serif text-lg sm:text-2xl lg:text-[26px] font-bold text-[#231A14] dark:text-slate-100 tracking-tight leading-tight">
                        {t.welcomeHeadline}
                      </h1>
                    </div>
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    type="button"
                    onClick={onClose}
                    aria-label={t.closeLabel}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FFFDF9]/90 dark:bg-[#1C2433] hover:bg-[#EFE6D5] dark:hover:bg-[#273145] text-[#5E4E40] dark:text-slate-200 flex items-center justify-center cursor-pointer transition-colors shrink-0"
                  >
                    <X className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </motion.button>
                </div>

                {/* 2 Compact Course Options */}
                <div className="space-y-2">
                  <p className="text-[11px] sm:text-xs font-semibold text-[#5E4E40] dark:text-slate-300">
                    {t.chooseCoursePrompt}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    {/* Option 1: HSK 3 */}
                    <div
                      className={`rounded-xl sm:rounded-2xl border-2 p-2.5 sm:p-3.5 flex flex-col justify-between gap-2.5 transition-colors ${
                        activeCourse === 'hsk3'
                          ? 'bg-[#FFFDF9]/92 dark:bg-[#192231]/92 border-crimson-600 dark:border-rose-400 shadow-sm'
                          : 'bg-[#FCF8F0]/88 dark:bg-[#161E2B]/88 border-[#DFD2BC] dark:border-[#2B3544]'
                      }`}
                    >
                      <div className="space-y-0.5 sm:space-y-1">
                        <div className="flex items-center justify-between gap-1.5 text-[11px] font-bold text-crimson-700 dark:text-rose-300">
                          <span className="inline-flex items-center gap-1">
                            <BookOpen className="w-3.5 h-3.5" />
                            <span>HSK 3</span>
                          </span>
                          <span className="font-mono text-[10px] sm:text-[11px] text-[#7A6856] dark:text-slate-400 tabular-nums">
                            {t.welcomeHsk3LessonsCount}
                          </span>
                        </div>
                        <h2 className="hanzi-serif text-base sm:text-lg font-bold text-[#231A14] dark:text-slate-100">
                          新HSK教程 3
                        </h2>
                        <p className="hidden sm:block text-[11px] md:text-xs text-[#6E5C4B] dark:text-slate-300 leading-relaxed">
                          {t.welcomeHsk3Desc}
                        </p>
                      </div>

                      <motion.button
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() => onSelectCourse('hsk3', 1)}
                        className="w-full min-h-[38px] sm:min-h-[40px] px-3 py-1.5 rounded-lg sm:rounded-xl bg-crimson-600 hover:bg-crimson-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                      >
                        <span>{t.welcomeReadHsk3}</span>
                        <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180 shrink-0" />
                      </motion.button>
                    </div>

                    {/* Option 2: HSK 4 (4A & 4B) */}
                    <div
                      className={`rounded-xl sm:rounded-2xl border-2 p-2.5 sm:p-3.5 flex flex-col justify-between gap-2.5 transition-colors ${
                        activeCourse === 'hsk4'
                          ? 'bg-[#FFFDF9]/92 dark:bg-[#192231]/92 border-jade-600 dark:border-emerald-400 shadow-sm'
                          : 'bg-[#FCF8F0]/88 dark:bg-[#161E2B]/88 border-[#DFD2BC] dark:border-[#2B3544]'
                      }`}
                    >
                      <div className="space-y-0.5 sm:space-y-1">
                        <div className="flex items-center justify-between gap-1.5 text-[11px] font-bold text-jade-700 dark:text-emerald-300">
                          <span className="inline-flex items-center gap-1">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>{t.courseHsk4Short}</span>
                          </span>
                          <span className="font-mono text-[10px] sm:text-[11px] text-[#7A6856] dark:text-slate-400 tabular-nums">
                            {t.welcomeHsk4LessonsCount}
                          </span>
                        </div>
                        <h2 className="hanzi-serif text-base sm:text-lg font-bold text-[#231A14] dark:text-slate-100">
                          新HSK教程 4
                        </h2>
                        <p className="hidden sm:block text-[11px] md:text-xs text-[#6E5C4B] dark:text-slate-300 leading-relaxed">
                          {t.welcomeHsk4Desc}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() => onSelectCourse('hsk4', 1)}
                          className="min-h-[38px] sm:min-h-[40px] px-2 py-1.5 rounded-lg sm:rounded-xl bg-jade-600 hover:bg-jade-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center text-center leading-snug shadow-xs transition-colors cursor-pointer"
                        >
                          <span>{t.vol4AButton}</span>
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() => onSelectCourse('hsk4', 11)}
                          className="min-h-[38px] sm:min-h-[40px] px-2 py-1.5 rounded-lg sm:rounded-xl border border-jade-600/50 dark:border-emerald-400/50 bg-jade-50 dark:bg-emerald-950/50 hover:bg-jade-100 dark:hover:bg-emerald-900/60 text-jade-700 dark:text-emerald-200 text-xs sm:text-sm font-bold flex items-center justify-center text-center leading-snug transition-colors cursor-pointer"
                        >
                          <span>{t.vol4BButton}</span>
                        </motion.button>
                        <motion.button
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() => onOpenWorkbook('hsk4')}
                          className="col-span-2 min-h-[36px] px-2.5 py-1.5 rounded-lg sm:rounded-xl border border-jade-600/40 dark:border-emerald-400/40 bg-[#FFFDF9] dark:bg-[#161B24] hover:bg-jade-50 dark:hover:bg-emerald-950/50 text-jade-700 dark:text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5 text-center leading-snug transition-colors cursor-pointer"
                        >
                          <BookMarked className="w-3.5 h-3.5 shrink-0" />
                          <span>{getHsk4WorkbookUi(locale).navLabelShort}</span>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick-Entry Options When Opening: Review All Before Test, Fast-Track Guide & HSK 3 Workbook */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={onOpenPreTestReview}
                    className="w-full min-h-[48px] sm:min-h-[52px] px-2.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/90 dark:bg-[#192231]/90 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D] text-start flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-crimson-50 dark:bg-rose-950/50 text-crimson-600 dark:text-rose-300 flex items-center justify-center shrink-0">
                      <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <span className="min-w-0 flex-1 space-y-0.5">
                      <span className="block text-[11px] sm:text-xs font-bold text-[#231A14] dark:text-slate-100 leading-snug line-clamp-2">
                        {t.navPreTestReview}
                      </span>
                      <span className="block text-[10px] text-[#6E5C4B] dark:text-slate-400 leading-snug line-clamp-2">
                        {t.navPreTestReviewDesc}
                      </span>
                    </span>
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={onOpenFastTrack}
                    className="w-full min-h-[48px] sm:min-h-[52px] px-2.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/90 dark:bg-[#192231]/90 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D] text-start flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-amber-100/80 dark:bg-amber-950/50 text-bronze-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <span className="min-w-0 flex-1 space-y-0.5">
                      <span className="block text-[11px] sm:text-xs font-bold text-[#231A14] dark:text-slate-100 leading-snug line-clamp-2">
                        {t.navFastTrack}
                      </span>
                      <span className="block text-[10px] text-[#6E5C4B] dark:text-slate-400 leading-snug line-clamp-2">
                        {t.navFastTrackDesc}
                      </span>
                    </span>
                  </motion.button>

                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    type="button"
                    onClick={() => onOpenWorkbook(activeCourse)}
                    className="w-full min-h-[48px] sm:min-h-[52px] px-2.5 py-2 rounded-xl border border-[#DFD2BC] dark:border-[#2B3544] bg-[#FCF8F0]/90 dark:bg-[#192231]/90 hover:bg-[#F4EDE0] dark:hover:bg-[#232D3D] text-start flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-jade-50 dark:bg-emerald-950/50 text-jade-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                      <BookMarked className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </span>
                    <span className="min-w-0 flex-1 space-y-0.5">
                      <span className="block text-[11px] sm:text-xs font-bold text-[#231A14] dark:text-slate-100 leading-snug line-clamp-2">
                        {activeCourse === 'hsk4'
                          ? getHsk4WorkbookUi(locale).navLabelShort
                          : t.navWorkbook}
                      </span>
                      <span className="block text-[10px] text-[#6E5C4B] dark:text-slate-400 leading-snug line-clamp-2">
                        {activeCourse === 'hsk4'
                          ? getHsk4WorkbookUi(locale).badge
                          : t.navWorkbookDesc}
                      </span>
                    </span>
                  </motion.button>
                </div>

                {/* Compact Footer */}
                <div className="pt-2 border-t border-[#E2D4BC]/80 dark:border-[#263040] flex flex-wrap items-center justify-between gap-2">
                  <CreatorCreditBadge variant="banner" />
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[36px] inline-flex items-center text-[11px] sm:text-xs font-semibold text-[#7A6856] dark:text-slate-400 hover:text-crimson-600 dark:hover:text-rose-300 transition-colors cursor-pointer"
                  >
                    {t.enterHubButton} →
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
