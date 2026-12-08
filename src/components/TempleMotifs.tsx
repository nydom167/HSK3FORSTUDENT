import React from 'react';
import { motion } from 'motion/react';

/**
 * Upturned Traditional Chinese Curved Temple Eave Corner Ornament (飞檐斗拱角)
 */
export const CurvedEaveAccent: React.FC<{
  side?: 'left' | 'right';
  className?: string;
}> = ({ side = 'left', className = '' }) => (
  <svg
    viewBox="0 0 88 32"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${side === 'right' ? '-scale-x-100' : ''} ${className}`}
  >
    {/* Upturned Glazed Roof Ridge */}
    <path
      d="M4 12 C16 14, 34 22, 86 24"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    {/* Secondary Eave Under-Curve */}
    <path
      d="M10 18 C24 20, 44 26, 86 27"
      stroke="currentColor"
      strokeOpacity="0.45"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    {/* Imperial Roof Tip Finial (翘角瑞兽脊) */}
    <path
      d="M4 12 C1 9, 2 4, 6 3 C8 5, 7 8, 9 11"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle Tile Ridges */}
    <path
      d="M24 17 V22 M38 20 V25 M52 22 V26 M66 23 V26"
      stroke="currentColor"
      strokeOpacity="0.4"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Traditional Cinnabar Seal Stamp (朱砂篆刻印章)
 */
export const ChineseSealStamp: React.FC<{
  character?: string;
  size?: 'sm' | 'md';
  className?: string;
}> = ({ character = '学', size = 'md', className = '' }) => {
  const dim = size === 'sm' ? 'w-6 h-6 text-[11px]' : 'w-9 h-9 text-base';
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-md bg-crimson-600 text-[#FFF8EE] hanzi-serif font-bold border border-crimson-700/80 ring-1 ring-inset ring-amber-200/35 shadow-xs select-none shrink-0 ${dim} ${className}`}
    >
      {character}
    </span>
  );
};

/**
 * Animated Chinese Imperial Dragon (祥龙戏珠)
 */
export const DragonCompanionSvg: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 110 100" className="w-full h-full overflow-visible" aria-hidden="true">
    {/* Auspicious Cloud Wisps */}
    <motion.g
      animate={reduced ? undefined : { x: [-2, 2, -2] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      opacity="0.7"
    >
      <path
        d="M14 82 Q22 75 30 82 Q36 77 42 82 H12 Z"
        fill="#E5CFA0"
        stroke="#A5782C"
        strokeWidth="1"
      />
      <path
        d="M68 84 Q75 78 82 84 Q88 79 94 84 H66 Z"
        fill="#E5CFA0"
        stroke="#A5782C"
        strokeWidth="1"
      />
    </motion.g>

    {/* Luminous Dragon Pearl (龙珠) */}
    <motion.g
      animate={reduced ? undefined : { y: [0, -3.5, 0], scale: [1, 1.07, 1] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <circle cx="88" cy="30" r="10" fill="rgba(212, 178, 108, 0.25)" />
      <circle cx="88" cy="30" r="5.5" fill="#FDE68A" stroke="#C29644" strokeWidth="1.4" />
      <circle cx="86.5" cy="28.5" r="1.5" fill="#FFFDF9" />
    </motion.g>

    {/* Undulating Dragon Body & Tail */}
    <motion.g
      animate={reduced ? undefined : { y: [0, -2.5, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Sinuous Crimson-Gold Body */}
      <path
        d="M22 68 C16 54, 34 44, 42 58 C50 72, 68 68, 72 52 C75 40, 62 34, 54 38"
        fill="none"
        stroke="#B42B1E"
        strokeWidth="10"
        strokeLinecap="round"
      />
      {/* Golden Belly Scales */}
      <path
        d="M22 68 C16 54, 34 44, 42 58 C50 72, 68 68, 72 52 C75 40, 62 34, 54 38"
        fill="none"
        stroke="#D4B26C"
        strokeWidth="3.5"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />
      {/* Dorsal Spine Fins */}
      <path
        d="M20 56 L15 50 L23 51 M36 48 L36 41 L41 47 M64 64 L68 70 L70 62"
        fill="#C29644"
      />
      {/* Tail Fan */}
      <path d="M22 68 Q11 72 13 80 Q21 76 24 71 Z" fill="#CE3B2B" stroke="#875F20" strokeWidth="1" />

      {/* Dragon Head */}
      <motion.g
        style={{ transformOrigin: '52px 38px' }}
        animate={reduced ? undefined : { rotate: [-3, 3, -3] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Antlers */}
        <path
          d="M44 26 L38 15 M40 19 L34 18 M50 25 L48 14 M49 18 L54 15"
          stroke="#C29644"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Mane */}
        <path d="M36 33 Q32 42 40 46 Q45 42 44 34 Z" fill="#912117" />
        {/* Head */}
        <ellipse cx="52" cy="34" rx="12" ry="9.5" fill="#B42B1E" stroke="#875F20" strokeWidth="1.3" />
        {/* Snout */}
        <ellipse cx="62" cy="35" rx="6.5" ry="5" fill="#CE3B2B" stroke="#875F20" strokeWidth="1.1" />
        {/* Whiskers */}
        <motion.path
          d="M65 34 Q74 28 78 33 M64 38 Q73 43 77 39"
          fill="none"
          stroke="#D4B26C"
          strokeWidth="1.4"
          strokeLinecap="round"
          animate={reduced ? undefined : { d: ['M65 34 Q74 28 78 33 M64 38 Q73 43 77 39', 'M65 34 Q73 25 79 30 M64 38 Q74 46 78 41', 'M65 34 Q74 28 78 33 M64 38 Q73 43 77 39'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Bright Eye */}
        <circle cx="54" cy="31" r="2.6" fill="#FDE68A" />
        <circle cx="54.7" cy="31" r="1.2" fill="#231A14" />
      </motion.g>
    </motion.g>
  </svg>
);

/**
 * Animated Twin Koi Fish in Lotus Pond (双鲤戏莲)
 */
export const KoiCompanionSvg: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 110 100" className="w-full h-full overflow-visible" aria-hidden="true">
    {/* Jade Water Pond Circle */}
    <circle cx="55" cy="52" r="38" fill="#D7EFE2" fillOpacity="0.65" stroke="#2A8B66" strokeOpacity="0.45" strokeWidth="1.5" />
    {/* Expanding Water Ripples */}
    <motion.circle
      cx="55"
      cy="52"
      r="22"
      fill="none"
      stroke="#2A8B66"
      strokeOpacity="0.35"
      strokeWidth="1.2"
      animate={reduced ? undefined : { scale: [0.85, 1.25, 0.85], opacity: [0.5, 0.15, 0.5] }}
      transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '55px 52px' }}
    />

    {/* Floating Lotus Leaf & Blossom */}
    <circle cx="32" cy="36" r="7.5" fill="#2A8B66" fillOpacity="0.75" />
    <path d="M32 36 L38 32" stroke="#D7EFE2" strokeWidth="1.2" />
    <path d="M77 65 Q80 58 83 65 Q87 61 84 68 Q78 70 74 66 Z" fill="#F4A7B9" stroke="#B42B1E" strokeWidth="0.8" />

    {/* Orbiting Koi Pair */}
    <motion.g
      style={{ transformOrigin: '55px 52px' }}
      animate={reduced ? undefined : { rotate: 360 }}
      transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
    >
      {/* Vermilion & White Kohaku Koi */}
      <g transform="translate(55, 25) rotate(12)">
        <path d="M-12 0 Q0 -7 12 0 Q0 7 -12 0 Z" fill="#FFFDF9" stroke="#B42B1E" strokeWidth="1.2" />
        <ellipse cx="2" cy="-1" rx="5" ry="3.2" fill="#CE3B2B" />
        <ellipse cx="-5" cy="1" rx="3" ry="2" fill="#CE3B2B" />
        <path d="M-11 0 L-19 -5 L-17 0 L-19 5 Z" fill="#F4C3BB" stroke="#B42B1E" strokeWidth="0.9" />
        <circle cx="8" cy="-1.5" r="1" fill="#231A14" />
      </g>

      {/* Imperial Gold Yamabuki Koi */}
      <g transform="translate(55, 79) rotate(192)">
        <path d="M-11 0 Q0 -6.5 11 0 Q0 6.5 -11 0 Z" fill="#F4EAD0" stroke="#A5782C" strokeWidth="1.2" />
        <ellipse cx="1" cy="0" rx="6" ry="3" fill="#D4B26C" />
        <path d="M-10 0 L-17 -4.5 L-15 0 L-17 4.5 Z" fill="#E5CFA0" stroke="#A5782C" strokeWidth="0.9" />
        <circle cx="7" cy="-1.3" r="1" fill="#231A14" />
      </g>
    </motion.g>
  </svg>
);

/**
 * Animated Moon Palace Jade Rabbit (广寒玉兔)
 */
export const JadeRabbitCompanionSvg: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 110 100" className="w-full h-full overflow-visible" aria-hidden="true">
    {/* Luminous Full Moon Backdrop */}
    <circle cx="55" cy="46" r="34" fill="#FDE68A" fillOpacity="0.45" stroke="#C29644" strokeOpacity="0.5" strokeWidth="1.4" />
    {/* Osmanthus Sprig */}
    <path d="M22 28 Q30 22 38 26" fill="none" stroke="#875F20" strokeWidth="1.4" strokeLinecap="round" />
    <circle cx="29" cy="23" r="2.2" fill="#D4B26C" />
    <circle cx="34" cy="21" r="1.8" fill="#E5CFA0" />
    <circle cx="38" cy="24" r="2" fill="#D4B26C" />

    {/* Ground shadow */}
    <ellipse cx="55" cy="86" rx="22" ry="4" fill="rgba(44,33,24,0.13)" />

    {/* Hopping Jade Rabbit */}
    <motion.g
      animate={reduced ? undefined : { y: [0, -4, 0] }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Fluffy Tail */}
      <circle cx="35" cy="73" r="6" fill="#FFFDF9" stroke="#C29644" strokeWidth="1.2" />
      {/* Seated Body */}
      <ellipse cx="53" cy="70" rx="16" ry="14" fill="#FFFDF9" stroke="#4B3412" strokeWidth="1.5" />
      {/* Jade Ribbon Collar */}
      <path d="M41 61 Q53 66 65 61" fill="none" stroke="#2A8B66" strokeWidth="3.2" strokeLinecap="round" />
      {/* Front Paws */}
      <ellipse cx="64" cy="72" rx="5" ry="3.5" fill="#FFFDF9" stroke="#4B3412" strokeWidth="1.3" />

      {/* Head */}
      <g>
        {/* Twitching Ears */}
        <motion.ellipse
          cx="48"
          cy="28"
          rx="4.8"
          ry="15"
          transform="rotate(-12 48 28)"
          fill="#FFFDF9"
          stroke="#4B3412"
          strokeWidth="1.4"
          style={{ transformOrigin: '50px 42px' }}
          animate={reduced ? undefined : { rotate: [-12, -18, -12] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <ellipse cx="48" cy="28" rx="2.3" ry="10" transform="rotate(-12 48 28)" fill="#F4A7B9" opacity="0.65" />

        <motion.ellipse
          cx="60"
          cy="27"
          rx="4.8"
          ry="15"
          transform="rotate(10 60 27)"
          fill="#FFFDF9"
          stroke="#4B3412"
          strokeWidth="1.4"
          style={{ transformOrigin: '58px 42px' }}
          animate={reduced ? undefined : { rotate: [10, 16, 10] }}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
        />
        <ellipse cx="60" cy="27" rx="2.3" ry="10" transform="rotate(10 60 27)" fill="#F4A7B9" opacity="0.65" />

        {/* Face */}
        <ellipse cx="55" cy="49" rx="14.5" ry="12.5" fill="#FFFDF9" stroke="#4B3412" strokeWidth="1.5" />
        {/* Eyes */}
        <circle cx="50" cy="48" r="2.1" fill="#B42B1E" />
        <circle cx="60" cy="48" r="2.1" fill="#B42B1E" />
        <circle cx="50.7" cy="47.3" r="0.7" fill="#FFFFFF" />
        <circle cx="60.7" cy="47.3" r="0.7" fill="#FFFFFF" />
        {/* Cheeks & Nose */}
        <ellipse cx="45" cy="52.5" rx="2.8" ry="1.6" fill="#F49A9A" opacity="0.7" />
        <ellipse cx="65" cy="52.5" rx="2.8" ry="1.6" fill="#F49A9A" opacity="0.7" />
        <polygon points="55,51 53,53.5 57,53.5" fill="#CE3B2B" />
      </g>

      {/* Small Jade Mortar */}
      <path d="M74 74 H88 L85 85 H77 Z" fill="#D7EFE2" stroke="#1F7252" strokeWidth="1.3" />
      <line x1="80" y1="74" x2="76" y2="66" stroke="#2A8B66" strokeWidth="2.2" strokeLinecap="round" />
    </motion.g>
  </svg>
);

/**
 * Animated Red-Crowned Crane (松鹤延年 · 丹顶鹤)
 */
export const CraneCompanionSvg: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 110 100" className="w-full h-full overflow-visible" aria-hidden="true">
    {/* Pine Bough Silhouette */}
    <path d="M12 28 Q26 22 40 28" fill="none" stroke="#1F7252" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="22" cy="24" r="6" fill="#2A8B66" fillOpacity="0.35" />
    <circle cx="32" cy="23" r="5" fill="#2A8B66" fillOpacity="0.45" />

    {/* Courtyard Moss Rock */}
    <path d="M30 88 Q55 77 80 88 Z" fill="#8E7D6A" fillOpacity="0.3" stroke="#875F20" strokeOpacity="0.4" strokeWidth="1" />

    {/* Slender Crane Legs */}
    <line x1="52" y1="66" x2="50" y2="85" stroke="#231F20" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="58" y1="66" x2="62" y2="78" stroke="#231F20" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="62" y1="78" x2="54" y2="79" stroke="#231F20" strokeWidth="1.6" strokeLinecap="round" />

    {/* Graceful Breathing / Wing Poise */}
    <motion.g
      animate={reduced ? undefined : { y: [0, -2, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Black Tail Feathers */}
      <path d="M36 58 Q25 65 29 73 Q38 69 43 62 Z" fill="#231F20" />
      {/* White Crane Body */}
      <ellipse cx="53" cy="58" rx="18" ry="11.5" transform="rotate(-12 53 58)" fill="#FFFDF9" stroke="#3A2D22" strokeWidth="1.4" />
      {/* Gentle Wing Flap */}
      <motion.path
        d="M42 54 Q54 41 68 51 Q57 62 42 58 Z"
        fill="#FFFDF9"
        stroke="#3A2D22"
        strokeWidth="1.2"
        style={{ transformOrigin: '54px 54px' }}
        animate={reduced ? undefined : { rotate: [-3, 6, -3] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Graceful Curved Neck */}
      <path
        d="M65 54 C74 46, 65 32, 72 22"
        fill="none"
        stroke="#FFFDF9"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M65 54 C74 46, 65 32, 72 22"
        fill="none"
        stroke="#231F20"
        strokeWidth="2.2"
        strokeDasharray="16 20"
        strokeDashoffset="-6"
        strokeLinecap="round"
      />
      {/* Head + Signature Red Crown */}
      <circle cx="74" cy="21" r="6" fill="#FFFDF9" stroke="#3A2D22" strokeWidth="1.3" />
      <ellipse cx="73.5" cy="16.5" rx="3.5" ry="2.2" fill="#CE3B2B" />
      {/* Beak */}
      <polygon points="79,20 91,22 79,23.5" fill="#A5782C" />
      {/* Eye */}
      <circle cx="75.5" cy="20.5" r="1.2" fill="#231F20" />
    </motion.g>
  </svg>
);

/**
 * Animated Temple Guardian Lion Cubs (石狮小瑞兽)
 */
export const LionCubsCompanionSvg: React.FC<{ reduced: boolean }> = ({ reduced }) => (
  <svg viewBox="0 0 110 100" className="w-full h-full overflow-visible" aria-hidden="true">
    {/* Courtyard Stone Pedestal */}
    <rect x="18" y="80" width="74" height="10" rx="3" fill="#E5CFA0" stroke="#875F20" strokeWidth="1.3" />
    <line x1="24" y1="85" x2="86" y2="85" stroke="#A5782C" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="4 4" />

    {/* Embroidered Silk Ball (绣球) in center */}
    <motion.g
      animate={reduced ? undefined : { rotate: [0, 18, 0], y: [0, -1.5, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '55px 73px' }}
    >
      <circle cx="55" cy="73" r="7" fill="#CE3B2B" stroke="#875F20" strokeWidth="1.2" />
      <path d="M49 71 Q55 75 61 71 M51 67 Q55 73 59 79" fill="none" stroke="#FDE68A" strokeWidth="1.2" />
    </motion.g>

    {/* Left Guardian Lion Cub (Jade/Stone) */}
    <motion.g
      animate={reduced ? undefined : { y: [0, -2.2, 0] }}
      transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Body */}
      <ellipse cx="34" cy="68" rx="11.5" ry="11" fill="#F4EAD0" stroke="#684818" strokeWidth="1.4" />
      {/* Red Collar & Gold Bell */}
      <path d="M25 60 Q34 65 43 60" fill="none" stroke="#B42B1E" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="34" cy="64" r="2.2" fill="#D4B26C" stroke="#684818" strokeWidth="0.8" />
      {/* Head & Curly Mane */}
      <motion.g
        style={{ transformOrigin: '34px 48px' }}
        animate={reduced ? undefined : { rotate: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="24" cy="40" r="4" fill="#D4B26C" stroke="#684818" strokeWidth="1.1" />
        <circle cx="44" cy="40" r="4" fill="#D4B26C" stroke="#684818" strokeWidth="1.1" />
        <circle cx="34" cy="48" r="12" fill="#F4EAD0" stroke="#684818" strokeWidth="1.4" />
        {/* Mane curls */}
        <circle cx="26" cy="39" r="3" fill="#C29644" />
        <circle cx="34" cy="36" r="3.2" fill="#C29644" />
        <circle cx="42" cy="39" r="3" fill="#C29644" />
        {/* Cute Eyes & Snout */}
        <circle cx="29.5" cy="47.5" r="2" fill="#231A14" />
        <circle cx="38.5" cy="47.5" r="2" fill="#231A14" />
        <circle cx="30" cy="46.8" r="0.7" fill="#FFFFFF" />
        <circle cx="39" cy="46.8" r="0.7" fill="#FFFFFF" />
        <ellipse cx="34" cy="51.5" rx="3.2" ry="2" fill="#CE3B2B" />
      </motion.g>
    </motion.g>

    {/* Right Guardian Lion Cub */}
    <motion.g
      animate={reduced ? undefined : { y: [0, -2.2, 0] }}
      transition={{ duration: 2.5, delay: 0.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Body */}
      <ellipse cx="76" cy="68" rx="11.5" ry="11" fill="#F4EAD0" stroke="#684818" strokeWidth="1.4" />
      {/* Red Collar & Gold Bell */}
      <path d="M67 60 Q76 65 85 60" fill="none" stroke="#B42B1E" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="76" cy="64" r="2.2" fill="#D4B26C" stroke="#684818" strokeWidth="0.8" />
      {/* Head & Curly Mane */}
      <motion.g
        style={{ transformOrigin: '76px 48px' }}
        animate={reduced ? undefined : { rotate: [2.5, -2.5, 2.5] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <circle cx="66" cy="40" r="4" fill="#D4B26C" stroke="#684818" strokeWidth="1.1" />
        <circle cx="86" cy="40" r="4" fill="#D4B26C" stroke="#684818" strokeWidth="1.1" />
        <circle cx="76" cy="48" r="12" fill="#F4EAD0" stroke="#684818" strokeWidth="1.4" />
        <circle cx="68" cy="39" r="3" fill="#C29644" />
        <circle cx="76" cy="36" r="3.2" fill="#C29644" />
        <circle cx="84" cy="39" r="3" fill="#C29644" />
        <circle cx="71.5" cy="47.5" r="2" fill="#231A14" />
        <circle cx="80.5" cy="47.5" r="2" fill="#231A14" />
        <circle cx="72" cy="46.8" r="0.7" fill="#FFFFFF" />
        <circle cx="81" cy="46.8" r="0.7" fill="#FFFFFF" />
        <ellipse cx="76" cy="51.5" rx="3.2" ry="2" fill="#CE3B2B" />
      </motion.g>
    </motion.g>
  </svg>
);
