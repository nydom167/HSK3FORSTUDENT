import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export type CulturalObjectType =
  | 'lantern'
  | 'lotus'
  | 'pearl'
  | 'scroll'
  | 'teacup'
  | 'fan'
  | 'blossom'
  | 'cloud'
  | 'bell'
  | 'moon';

const OBJECT_CYCLE: CulturalObjectType[] = [
  'lantern',
  'lotus',
  'pearl',
  'blossom',
  'scroll',
  'fan',
  'teacup',
  'cloud',
  'bell',
  'moon',
];

const PALETTES: Record<CulturalObjectType, { ring: string; glow: string; spark: string }> = {
  lantern: { ring: '#CE3B2B', glow: 'rgba(206, 59, 43, 0.35)', spark: '#FDE68A' },
  lotus: { ring: '#EC4899', glow: 'rgba(244, 167, 185, 0.42)', spark: '#FBCFE8' },
  pearl: { ring: '#D97706', glow: 'rgba(253, 224, 71, 0.45)', spark: '#FDE68A' },
  scroll: { ring: '#A5782C', glow: 'rgba(212, 178, 108, 0.38)', spark: '#F4EAD0' },
  teacup: { ring: '#2A8B66', glow: 'rgba(42, 139, 102, 0.36)', spark: '#A7F3D0' },
  fan: { ring: '#B42B1E', glow: 'rgba(212, 178, 108, 0.4)', spark: '#FDE68A' },
  blossom: { ring: '#E11D48', glow: 'rgba(244, 167, 185, 0.45)', spark: '#FBCFE8' },
  cloud: { ring: '#C29644', glow: 'rgba(245, 196, 95, 0.42)', spark: '#FEF3C7' },
  bell: { ring: '#B45309', glow: 'rgba(217, 119, 6, 0.38)', spark: '#FDE68A' },
  moon: { ring: '#CA8A04', glow: 'rgba(253, 224, 71, 0.45)', spark: '#FEF08A' },
};

const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

interface BurstInstance {
  id: number;
  x: number;
  y: number;
  type: CulturalObjectType;
  tilt: number;
  driftX: number;
}

const CulturalObjectSvg: React.FC<{ type: CulturalObjectType }> = ({ type }) => {
  switch (type) {
    case 'lantern':
      return (
        <svg viewBox="0 0 48 52" className="w-full h-full overflow-visible" aria-hidden="true">
          <line x1="24" y1="2" x2="24" y2="9" stroke="#875F20" strokeWidth="2" />
          <rect x="17" y="9" width="14" height="3.5" rx="1.5" fill="#875F20" />
          <ellipse cx="24" cy="24" rx="14" ry="13" fill="#CE3B2B" stroke="#FDE68A" strokeWidth="1.4" />
          <ellipse cx="24" cy="24" rx="7" ry="13" fill="none" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="1" />
          <ellipse cx="24" cy="24" rx="4" ry="6" fill="#FDE68A" fillOpacity="0.72" />
          <rect x="18" y="36" width="12" height="3.2" rx="1.2" fill="#875F20" />
          <line x1="22" y1="39" x2="21" y2="48" stroke="#B42B1E" strokeWidth="1.5" />
          <line x1="24" y1="39" x2="24" y2="50" stroke="#CE3B2B" strokeWidth="1.8" />
          <line x1="26" y1="39" x2="27" y2="48" stroke="#B42B1E" strokeWidth="1.5" />
        </svg>
      );
    case 'lotus':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible" aria-hidden="true">
          <ellipse cx="24" cy="36" rx="16" ry="5" fill="#2A8B66" stroke="#195941" strokeWidth="1.1" />
          <path d="M24 33 C14 31, 8 23, 12 18 C16 20, 20 26, 24 33 Z" fill="#F4A7B9" stroke="#BE185D" strokeWidth="1" />
          <path d="M24 33 C34 31, 40 23, 36 18 C32 20, 28 26, 24 33 Z" fill="#F4A7B9" stroke="#BE185D" strokeWidth="1" />
          <path d="M24 33 C17 26, 16 14, 24 8 C32 14, 31 26, 24 33 Z" fill="#FBCFE8" stroke="#BE185D" strokeWidth="1.1" />
          <circle cx="24" cy="20" r="2.6" fill="#FDE047" />
        </svg>
      );
    case 'pearl':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="rgba(253, 224, 71, 0.28)" />
          <circle cx="24" cy="24" r="11" fill="#FDE68A" stroke="#C29644" strokeWidth="1.8" />
          <circle cx="20" cy="20" r="3.4" fill="#FFFDF9" />
          <path d="M24 5 V9 M24 39 V43 M5 24 H9 M39 24 H43" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'scroll':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible" aria-hidden="true">
          <rect x="10" y="13" width="28" height="22" rx="2.5" fill="#FFFDF5" stroke="#A5782C" strokeWidth="1.5" />
          <rect x="6" y="10" width="5" height="28" rx="2.5" fill="#875F20" />
          <rect x="37" y="10" width="5" height="28" rx="2.5" fill="#875F20" />
          <line x1="15" y1="19" x2="32" y2="19" stroke="#C29644" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15" y1="24" x2="29" y2="24" stroke="#C29644" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15" y1="29" x2="25" y2="29" stroke="#C29644" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="32" cy="29" r="3" fill="#B42B1E" />
        </svg>
      );
    case 'teacup':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible" aria-hidden="true">
          <path d="M20 13 C18 9, 23 7, 21 3" fill="none" stroke="#C29644" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M27 14 C25 10, 30 8, 28 4" fill="none" stroke="#C29644" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M11 20 H35 C35 32, 29 36, 23 36 C17 36, 11 32, 11 20 Z" fill="#D7EFE2" stroke="#1F7252" strokeWidth="1.5" />
          <path d="M34 22 C39 22, 39 29, 34 29" fill="none" stroke="#1F7252" strokeWidth="1.6" />
          <ellipse cx="23" cy="20" rx="12" ry="3" fill="#A7F3D0" stroke="#1F7252" strokeWidth="1.2" />
          <ellipse cx="23" cy="38" rx="14" ry="3" fill="#E5CFA0" stroke="#875F20" strokeWidth="1.1" />
        </svg>
      );
    case 'fan':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible" aria-hidden="true">
          <path d="M24 38 L7 20 A22 22 0 0 1 41 20 Z" fill="#FCE7D6" stroke="#B42B1E" strokeWidth="1.5" />
          <path d="M24 38 L12 18 M24 38 L18 14 M24 38 V13 M24 38 L30 14 M24 38 L36 18" stroke="#C29644" strokeWidth="1.1" />
          <circle cx="24" cy="22" r="4" fill="#F4A7B9" opacity="0.85" />
          <circle cx="24" cy="38" r="2.8" fill="#875F20" />
        </svg>
      );
    case 'blossom':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible" aria-hidden="true">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="24"
              cy="14"
              rx="6.2"
              ry="8.5"
              fill="#F4A7B9"
              stroke="#BE185D"
              strokeWidth="1"
              transform={`rotate(${deg} 24 24)`}
            />
          ))}
          <circle cx="24" cy="24" r="4.5" fill="#FDE047" stroke="#A5782C" strokeWidth="1" />
        </svg>
      );
    case 'cloud':
      return (
        <svg viewBox="0 0 52 44" className="w-full h-full overflow-visible" aria-hidden="true">
          <path
            d="M11 30 H40 C44 30 46 24 41 22 C40 15 32 13 27 17 C24 10 14 12 13 20 C8 20 7 27 11 30 Z"
            fill="#FDE68A"
            stroke="#A5782C"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M16 25 Q20 21 24 25 M29 24 Q33 20 37 24" fill="none" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );
    case 'bell':
      return (
        <svg viewBox="0 0 48 50" className="w-full h-full overflow-visible" aria-hidden="true">
          <line x1="24" y1="3" x2="24" y2="9" stroke="#875F20" strokeWidth="2" />
          <path d="M14 29 C14 16, 18 11, 24 11 C30 11, 34 16, 34 29 L38 34 H10 Z" fill="#D4B26C" stroke="#684818" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="24" cy="36" r="2.8" fill="#875F20" />
          <path d="M24 38 L19 46 H29 Z" fill="#CE3B2B" stroke="#875F20" strokeWidth="1" />
        </svg>
      );
    case 'moon':
      return (
        <svg viewBox="0 0 48 48" className="w-full h-full overflow-visible" aria-hidden="true">
          <path
            d="M30 10 C20 11, 14 19, 15 29 C16 36, 22 41, 31 41 C23 39, 20 32, 21 24 C22 17, 26 12, 30 10 Z"
            fill="#FDE047"
            stroke="#B45309"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="34" cy="18" r="2" fill="#FDE68A" />
          <circle cx="37" cy="27" r="1.5" fill="#FDE68A" />
        </svg>
      );
  }
};

function isValidObjectType(val: string | undefined): val is CulturalObjectType {
  return Boolean(val && OBJECT_CYCLE.includes(val as CulturalObjectType));
}

export const TouchObjectBurstOverlay: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [bursts, setBursts] = useState<BurstInstance[]>([]);
  const nextIdRef = useRef(1);
  const cycleIdxRef = useRef(0);

  const spawnBurst = useCallback((clientX: number, clientY: number, explicitType?: string) => {
    if (typeof window === 'undefined') return;
    const clampedX = Math.max(30, Math.min(window.innerWidth - 30, clientX));
    const clampedY = Math.max(58, Math.min(window.innerHeight - 28, clientY));

    let type: CulturalObjectType;
    if (isValidObjectType(explicitType)) {
      type = explicitType;
    } else {
      type = OBJECT_CYCLE[cycleIdxRef.current % OBJECT_CYCLE.length];
      cycleIdxRef.current += 1;
    }

    const id = nextIdRef.current++;
    const tilt = ((id % 5) - 2) * 7;
    const driftX = ((id % 3) - 1) * 10;

    setBursts((prev) => [...prev.slice(-8), { id, x: clampedX, y: clampedY, type, tilt, driftX }]);

    window.setTimeout(() => {
      setBursts((prev) => prev.filter((item) => item.id !== id));
    }, 950);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePointerDown = (e: PointerEvent) => {
      // Only trigger for primary mouse button or any touch/pen tap
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      const target = e.target instanceof Element ? e.target : null;
      const taggedEl = target?.closest('[data-touch-object]');
      const explicitType = taggedEl?.getAttribute('data-touch-object') ?? undefined;

      spawnBurst(e.clientX, e.clientY, explicitType);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [spawnBurst]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[200] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence>
        {bursts.map((burst) => {
          const palette = PALETTES[burst.type];
          return (
            <div
              key={burst.id}
              className="fixed top-0 left-0 pointer-events-none"
              style={{
                transform: `translate3d(${burst.x}px, ${burst.y}px, 0)`,
              }}
            >
              {/* Expanding Outer Golden Glow Ring */}
              <motion.span
                initial={prefersReducedMotion ? { opacity: 0.45, scale: 0.8 } : { opacity: 0.85, scale: 0.25 }}
                animate={{ opacity: 0, scale: prefersReducedMotion ? 1.25 : 2.3 }}
                transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -left-6 -top-6 w-12 h-12 rounded-full border-2"
                style={{
                  borderColor: palette.ring,
                  boxShadow: `0 0 18px ${palette.glow}`,
                }}
              />

              {/* Secondary Inner Ink Ripple */}
              {!prefersReducedMotion && (
                <motion.span
                  initial={{ opacity: 0.7, scale: 0.2 }}
                  animate={{ opacity: 0, scale: 1.75 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute -left-4 -top-4 w-8 h-8 rounded-full border"
                  style={{
                    borderColor: palette.spark,
                  }}
                />
              )}

              {/* Radial Sparkle / Blossom Particles */}
              {!prefersReducedMotion &&
                SPARK_ANGLES.map((angle, idx) => {
                  const rad = (angle * Math.PI) / 180;
                  const dist = idx % 2 === 0 ? 36 : 26;
                  const tx = Math.cos(rad) * dist;
                  const ty = Math.sin(rad) * dist;
                  return (
                    <motion.span
                      key={angle}
                      initial={{ x: -3, y: -3, scale: 0.4, opacity: 1 }}
                      animate={{
                        x: tx - 3,
                        y: ty - 3,
                        scale: [0.9, 1.2, 0],
                        opacity: [1, 0.9, 0],
                      }}
                      transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: idx % 2 === 0 ? palette.spark : palette.ring,
                        boxShadow: `0 0 6px ${palette.glow}`,
                      }}
                    />
                  );
                })}

              {/* Pop-out Floating Cultural Object */}
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 0, x: -20, y: -42, scale: 0.85 }
                    : { opacity: 0, x: -20, y: -12, scale: 0.25, rotate: -14 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: [0, 1, 0], x: -20, y: -52, scale: 1 }
                    : {
                        opacity: [0, 1, 1, 0],
                        x: -20 + burst.driftX,
                        y: [-12, -52, -70],
                        scale: [0.25, 1.18, 1, 0.86],
                        rotate: [-14, burst.tilt, burst.tilt * 0.6],
                      }
                }
                transition={{
                  duration: prefersReducedMotion ? 0.45 : 0.88,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute w-10 h-10 drop-shadow-[0_4px_10px_rgba(35,26,20,0.28)]"
              >
                <CulturalObjectSvg type={burst.type} />
              </motion.div>
            </div>
          );
        })}
      </AnimatePresence>
    </div>,
    document.body
  );
};
