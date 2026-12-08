import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface InkRipple {
  id: number;
  x: number;
  y: number;
}

const FLOATING_SPECKS = [
  { left: '8%', top: '72%', dur: '16s', delay: '0s', size: 6 },
  { left: '22%', top: '84%', dur: '19s', delay: '2.5s', size: 5 },
  { left: '38%', top: '76%', dur: '15s', delay: '5s', size: 7 },
  { left: '54%', top: '88%', dur: '21s', delay: '1.2s', size: 5 },
  { left: '69%', top: '78%', dur: '17s', delay: '4s', size: 6 },
  { left: '83%', top: '86%', dur: '18s', delay: '6.5s', size: 5 },
  { left: '92%', top: '70%', dur: '14s', delay: '3.1s', size: 6 },
];

const PalaceLantern: React.FC<{ reduced: boolean; delay?: number }> = ({
  reduced,
  delay = 0,
}) => (
  <motion.svg
    viewBox="0 0 64 118"
    className="w-full h-full overflow-visible"
    style={{ transformOrigin: '32px 0px' }}
    animate={reduced ? undefined : { rotate: [-3.2, 3.2, -3.2] }}
    transition={{
      duration: 4.8,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  >
    {/* Hanging Silk Cord */}
    <line x1="32" y1="0" x2="32" y2="20" stroke="#9E7329" strokeWidth="1.6" />
    {/* Top Cap */}
    <rect x="22" y="20" width="20" height="5" rx="2" fill="#875F20" />
    {/* Warm Lantern Glow */}
    <ellipse cx="32" cy="48" rx="22" ry="26" fill="rgba(220, 80, 48, 0.16)" />
    {/* Lantern Body */}
    <ellipse
      cx="32"
      cy="48"
      rx="18"
      ry="23"
      fill="#B42B1E"
      fillOpacity="0.72"
      stroke="#C29644"
      strokeWidth="1.4"
    />
    {/* Ribs */}
    <ellipse
      cx="32"
      cy="48"
      rx="10"
      ry="23"
      fill="none"
      stroke="#D4B26C"
      strokeOpacity="0.55"
      strokeWidth="1"
    />
    <line
      x1="32"
      y1="25"
      x2="32"
      y2="71"
      stroke="#D4B26C"
      strokeOpacity="0.55"
      strokeWidth="1"
    />
    {/* Inner Flame */}
    <ellipse cx="32" cy="48" rx="6" ry="9" fill="#FDE68A" fillOpacity="0.48" />
    {/* Bottom Cap */}
    <rect x="23" y="70" width="18" height="4.5" rx="2" fill="#875F20" />
    {/* Swaying Tassel */}
    <motion.g
      style={{ transformOrigin: '32px 74px' }}
      animate={reduced ? undefined : { rotate: [2.5, -3.5, 2.5] }}
      transition={{ duration: 3.4, delay: delay + 0.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      <line x1="29" y1="75" x2="27" y2="104" stroke="#B42B1E" strokeOpacity="0.7" strokeWidth="1.5" />
      <line x1="32" y1="75" x2="32" y2="108" stroke="#CE3B2B" strokeOpacity="0.78" strokeWidth="1.7" />
      <line x1="35" y1="75" x2="37" y2="104" stroke="#B42B1E" strokeOpacity="0.7" strokeWidth="1.5" />
      <circle cx="32" cy="77" r="2.2" fill="#C29644" />
    </motion.g>
  </motion.svg>
);

export const AncientBackdrop: React.FC = () => {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const glowRef = useRef<HTMLDivElement>(null);
  const farHillRef = useRef<SVGSVGElement>(null);
  const nearHillRef = useRef<SVGSVGElement>(null);
  const [ripples, setRipples] = useState<InkRipple[]>([]);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let curX = targetX;
    let curY = targetY;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.11;
      curY += (targetY - curY) * 0.11;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${curX - 240}px, ${curY - 240}px, 0)`;
      }

      const normX = curX / Math.max(1, window.innerWidth) - 0.5;
      const normY = curY / Math.max(1, window.innerHeight) - 0.5;

      if (farHillRef.current) {
        farHillRef.current.style.transform = `translate3d(${normX * -14}px, ${normY * -6}px, 0)`;
      }
      if (nearHillRef.current) {
        nearHillRef.current.style.transform = `translate3d(${normX * -26}px, ${normY * -10}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') return;

    const handlePointerDown = (e: PointerEvent) => {
      const id = Date.now() + Math.floor(Math.random() * 10000);
      setRipples((prev) => [...prev.slice(-5), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 720);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      {/* Xuan Paper (Light) / Calm Moonlit Inkstone Wash (Dark) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(194,150,68,0.14),transparent_62%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(148,163,184,0.08),transparent_60%)]" />

      {/* Imperial Temple Courtyard Upper Curved Roof Eaves Cornices (飞檐琉璃瓦) */}
      <svg
        className="absolute top-14 sm:top-16 start-0 w-48 sm:w-64 h-28 text-[#9E7329]/24 dark:text-amber-300/14"
        viewBox="0 0 260 110"
        fill="none"
      >
        {/* Upturned Glazed Eave Silhouette */}
        <path
          d="M0 24 C45 26, 98 18, 134 6 C137 14, 128 22, 114 26 L0 36 Z"
          fill="currentColor"
          fillOpacity="0.45"
        />
        <path
          d="M0 24 C45 26, 98 18, 134 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Carved Lattice Bracket (斗拱回纹) */}
        <path
          d="M8 38 H92 V56 H40 V92 H14 V38 M26 56 H68 V74 H26"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
      </svg>

      <svg
        className="absolute top-14 sm:top-16 end-0 w-48 sm:w-64 h-28 text-[#9E7329]/24 dark:text-amber-300/14 -scale-x-100"
        viewBox="0 0 260 110"
        fill="none"
      >
        <path
          d="M0 24 C45 26, 98 18, 134 6 C137 14, 128 22, 114 26 L0 36 Z"
          fill="currentColor"
          fillOpacity="0.45"
        />
        <path
          d="M0 24 C45 26, 98 18, 134 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M8 38 H92 V56 H40 V92 H14 V38 M26 56 H68 V74 H26"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
      </svg>

      {/* Swaying Palace Red Lanterns Suspended from Curved Eaves */}
      <div className="absolute top-16 sm:top-18 start-2 sm:start-6 w-10 h-20 sm:w-13 sm:h-24 lg:w-16 lg:h-28 opacity-50 sm:opacity-65 dark:opacity-60">
        <PalaceLantern reduced={prefersReducedMotion} delay={0} />
      </div>
      <div className="absolute top-16 sm:top-18 end-2 sm:end-6 w-10 h-20 sm:w-13 sm:h-24 lg:w-16 lg:h-28 opacity-50 sm:opacity-65 dark:opacity-60">
        <PalaceLantern reduced={prefersReducedMotion} delay={1.3} />
      </div>

      {/* Sun / Jade Moon Halo Behind Courtyard with Delicate Jade Rabbit Silhouette */}
      <div className="absolute end-[9%] top-[17%] w-40 h-40 sm:w-56 sm:h-56 rounded-full bg-[radial-gradient(circle,rgba(180,43,30,0.11)_0%,rgba(194,150,68,0.08)_50%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(148,163,184,0.14)_0%,rgba(94,234,212,0.04)_52%,transparent_74%)] flex items-center justify-center">
        <motion.svg
          viewBox="0 0 80 80"
          className="w-16 h-16 sm:w-20 sm:h-20 text-[#9E7329]/20 dark:text-amber-200/15"
          fill="currentColor"
          animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Jade Rabbit Silhouette inside Moon Halo */}
          <ellipse cx="42" cy="52" rx="11" ry="9" />
          <circle cx="48" cy="40" r="6.5" />
          <ellipse cx="44" cy="27" rx="2.3" ry="8" transform="rotate(-14 44 27)" />
          <ellipse cx="50" cy="26" rx="2.3" ry="8" transform="rotate(8 50 26)" />
          <circle cx="31" cy="53" r="3" />
        </motion.svg>
      </div>

      {/* Gently Drifting Chinese Auspicious Dragon Silhouette in Misty Sky */}
      <motion.svg
        viewBox="0 0 320 90"
        className="hidden md:block absolute top-[20%] start-[10%] w-64 lg:w-80 h-20 text-[#B42B1E]/14 dark:text-amber-300/10"
        fill="none"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 32, 0], y: [0, -6, 0] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M24 52 C52 24, 86 68, 124 38 C156 12, 190 64, 228 36 C248 22, 266 28, 276 34"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
        />
        {/* Dragon Head & Antlers */}
        <ellipse cx="282" cy="34" rx="10" ry="6.5" fill="currentColor" />
        <path d="M276 28 L270 16 M282 27 L280 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        {/* Floating Dragon Pearl */}
        <circle cx="304" cy="30" r="4.5" fill="#C29644" fillOpacity="0.45" />
      </motion.svg>

      {/* Gracefully Soaring Red-Crowned Crane Silhouette */}
      <motion.svg
        viewBox="0 0 120 70"
        className="hidden sm:block absolute top-[28%] end-[22%] w-24 sm:w-32 h-16 text-[#3A2D22]/16 dark:text-slate-300/14"
        fill="currentColor"
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -28, 0], y: [0, -8, 0] }
        }
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Neck & Beak */}
        <path d="M72 38 C82 35, 92 31, 102 32 L112 33 L100 35 C90 36, 82 40, 72 42 Z" />
        {/* Red Crown Accent */}
        <circle cx="99" cy="30.5" r="2.2" fill="#CE3B2B" fillOpacity="0.55" />
        {/* Body & Trailing Legs */}
        <ellipse cx="64" cy="40" rx="14" ry="5" />
        <path d="M50 41 L24 46 M50 43 L28 49" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        {/* Flapping Wings */}
        <motion.path
          d="M58 38 C46 18, 28 14, 18 22 C30 28, 44 35, 58 38 Z"
          style={{ transformOrigin: '60px 38px' }}
          animate={prefersReducedMotion ? undefined : { scaleY: [1, 0.45, 1] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>

      {/* Gently Swaying Side Bamboo Silhouette (all devices) */}
      <motion.svg
        viewBox="0 0 120 260"
        className="absolute bottom-12 start-0 w-24 h-52 sm:w-32 sm:h-64 text-jade-600/20 dark:text-emerald-300/10"
        fill="currentColor"
        style={{ transformOrigin: '20px 260px' }}
        animate={prefersReducedMotion ? undefined : { rotate: [-1.8, 2.2, -1.8] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M22 260 L34 20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M52 260 L58 68" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
        <ellipse cx="44" cy="48" rx="18" ry="4.5" transform="rotate(-18 44 48)" />
        <ellipse cx="22" cy="76" rx="16" ry="4" transform="rotate(24 22 76)" />
        <ellipse cx="70" cy="96" rx="18" ry="4.5" transform="rotate(-14 70 96)" />
        <ellipse cx="42" cy="128" rx="16" ry="4" transform="rotate(20 42 128)" />
      </motion.svg>

      {/* Far Misty Shanshui Mountain Layer */}
      <svg
        ref={farHillRef}
        className="absolute bottom-0 inset-x-0 w-[108%] -start-[4%] h-64 sm:h-80 text-[#C9B694]/32 dark:text-[#1A222E]/75 transition-colors duration-300"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,256 C130,196 220,110 340,152 C470,198 540,86 680,126 C810,164 900,90 1040,148 C1180,204 1280,120 1440,168 L1440,320 L0,320 Z" />
      </svg>

      {/* Near Ink-Wash Mountain & Imperial Temple Courtyard Wall + Curved Eaves + Moon Gate Silhouette */}
      <svg
        ref={nearHillRef}
        className="absolute bottom-0 inset-x-0 w-[108%] -start-[4%] h-44 sm:h-56 text-[#8F7652]/22 dark:text-[#121821]/92 transition-colors duration-300"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        fill="currentColor"
      >
        <path d="M0,210 C150,155 260,185 385,132 C495,86 610,165 745,144 C875,124 980,76 1120,136 C1250,190 1350,145 1440,170 L1440,240 L0,240 Z" />
        {/* Imperial Temple Double-Eave Pavilion & Courtyard Moon Gate */}
        <g transform="translate(1065, 84)">
          {/* Upper Upturned Roof */}
          <path d="M18,22 Q40,16 62,22 Q48,12 40,6 Q32,12 18,22 Z" />
          {/* Lower Upturned Roof */}
          <path d="M6,38 Q40,30 74,38 Q56,26 40,21 Q24,26 6,38 Z" />
          {/* Temple Hall & Courtyard Wall with Moon Gate Cutout */}
          <path
            fillRule="evenodd"
            d="M16,38 H64 V64 H16 Z M40,42 A10,10 0 1,0 40,62 A10,10 0 1,0 40,42 Z"
          />
          {/* Flanking Courtyard Wall & Guardian Lion Silhouettes */}
          <rect x="-18" y="48" width="34" height="16" />
          <rect x="64" y="48" width="34" height="16" />
          <circle cx="14" cy="45" r="3" />
          <circle cx="66" cy="45" r="3" />
        </g>
      </svg>

      {/* Subtle Courtyard Koi Pond Silhouettes Swimming at Bottom Right */}
      <motion.svg
        viewBox="0 0 180 60"
        className="hidden sm:block absolute bottom-3 end-[6%] w-44 h-16 text-[#B42B1E]/18 dark:text-amber-300/12"
        fill="currentColor"
        animate={prefersReducedMotion ? undefined : { x: [0, -18, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Koi 1 */}
        <path d="M40 30 Q56 21 72 30 Q56 39 40 30 Z" />
        <path d="M71 30 L82 23 L79 30 L82 37 Z" />
        {/* Koi 2 */}
        <path d="M105 42 Q118 35 130 42 Q118 49 105 42 Z" fillOpacity="0.7" />
        <path d="M129 42 L138 37 L136 42 L138 47 Z" fillOpacity="0.7" />
        {/* Water Ripple Ring */}
        <ellipse cx="56" cy="30" rx="22" ry="8" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      </motion.svg>

      {/* Subtle Cursor Glow (Warm Lantern in Light, Soft Moonlight Mist in Dark) */}
      {!prefersReducedMotion && (
        <div
          ref={glowRef}
          className="fixed top-0 left-0 w-[480px] h-[480px] rounded-full opacity-80 dark:opacity-55 will-change-transform bg-[radial-gradient(circle,rgba(194,150,68,0.16)_0%,rgba(180,43,30,0.06)_40%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(148,163,184,0.14)_0%,rgba(94,234,212,0.04)_40%,transparent_72%)]"
        />
      )}

      {/* Drifting Flecks */}
      {!prefersReducedMotion &&
        FLOATING_SPECKS.map((speck, idx) => (
          <span
            key={idx}
            className="ancient-speck absolute rounded-full bg-bronze-500/35 dark:bg-slate-400/25"
            style={
              {
                left: speck.left,
                top: speck.top,
                width: `${speck.size}px`,
                height: `${speck.size}px`,
                '--dur': speck.dur,
                '--delay': speck.delay,
              } as React.CSSProperties
            }
          />
        ))}

      {/* Touch / Click Ink-Wash Seal Ripples */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="ink-ripple-ring fixed w-16 h-16 rounded-full border-2 border-crimson-500/45 dark:border-rose-300/45 bg-crimson-500/10 dark:bg-rose-300/10"
          style={{ left: ripple.x, top: ripple.y }}
        />
      ))}
    </div>
  );
};
