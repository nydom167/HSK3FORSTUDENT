import React from 'react';

export type AnimalEmotion = 'idle' | 'curious' | 'singing' | 'love' | 'celebrate';

interface WordBoxBackdropProps {
  seedKey: string;
  cardIndex?: number;
  emotion?: AnimalEmotion;
  burstKey?: number;
}

const ANIMAL_COUNT = 8;

function getHash(key: string): number {
  let hash = 0;
  for (let i = 0; i < key.length; i += 1) {
    hash = (hash * 31 + key.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function getAnimalVariant(seedKey: string, cardIndex?: number): number {
  if (typeof cardIndex === 'number' && cardIndex >= 0) {
    const lessonPart = seedKey.split('_')[0] ?? seedKey;
    const lessonOffset = getHash(lessonPart) % ANIMAL_COUNT;
    return (cardIndex + lessonOffset) % ANIMAL_COUNT;
  }
  return getHash(seedKey) % ANIMAL_COUNT;
}

interface FaceProps {
  emotion: AnimalEmotion;
  lx: number;
  rx: number;
  ey: number;
  mx: number;
  my: number;
  eyeColor?: string;
  blushDx?: number;
}

const EmotionalFace: React.FC<FaceProps> = ({
  emotion,
  lx,
  rx,
  ey,
  mx,
  my,
  eyeColor = '#231A14',
  blushDx = 5,
}) => {
  const showStrongBlush = emotion !== 'idle';

  return (
    <g>
      {/* Rosy Emotional Cheeks */}
      <ellipse
        cx={lx - blushDx}
        cy={ey + 5.2}
        rx={showStrongBlush ? 3.8 : 2.9}
        ry={showStrongBlush ? 2.1 : 1.5}
        fill="#F472B6"
        opacity={showStrongBlush ? 0.88 : 0.6}
      />
      <ellipse
        cx={rx + blushDx}
        cy={ey + 5.2}
        rx={showStrongBlush ? 3.8 : 2.9}
        ry={showStrongBlush ? 2.1 : 1.5}
        fill="#F472B6"
        opacity={showStrongBlush ? 0.88 : 0.6}
      />

      {/* Eyes by Emotional State */}
      {emotion === 'celebrate' ? (
        /* Happy ^ ^ Squinting Eyes */
        <g fill="none" stroke={eyeColor} strokeWidth="2" strokeLinecap="round">
          <path d={`M${lx - 3.2} ${ey + 1} Q${lx} ${ey - 3.5} ${lx + 3.2} ${ey + 1}`} />
          <path d={`M${rx - 3.2} ${ey + 1} Q${rx} ${ey - 3.5} ${rx + 3.2} ${ey + 1}`} />
        </g>
      ) : emotion === 'love' ? (
        /* Sparkling Heart-Lit Eyes */
        <g>
          <path
            d={`M${lx} ${ey + 3.2} C${lx - 4} ${ey + 0.4}, ${lx - 3.8} ${ey - 3.6}, ${lx} ${ey - 1.2} C${lx + 3.8} ${ey - 3.6}, ${lx + 4} ${ey + 0.4}, ${lx} ${ey + 3.2} Z`}
            fill="#E11D48"
          />
          <path
            d={`M${rx} ${ey + 3.2} C${rx - 4} ${ey + 0.4}, ${rx - 3.8} ${ey - 3.6}, ${rx} ${ey - 1.2} C${rx + 3.8} ${ey - 3.6}, ${rx + 4} ${ey + 0.4}, ${rx} ${ey + 3.2} Z`}
            fill="#E11D48"
          />
          <circle cx={lx - 1.2} cy={ey - 1.1} r="0.9" fill="#FFFFFF" />
          <circle cx={rx - 1.2} cy={ey - 1.1} r="0.9" fill="#FFFFFF" />
        </g>
      ) : emotion === 'curious' ? (
        /* Playful Wink + Bright Shimmer Eye */
        <g>
          <g className="wb-blink">
            <ellipse cx={lx} cy={ey} rx="3.2" ry="4" fill={eyeColor} />
            <circle cx={lx - 1} cy={ey - 1.4} r="1.3" fill="#FFFFFF" />
            <circle cx={lx + 1} cy={ey + 1.4} r="0.65" fill="#FDE68A" />
          </g>
          <path
            d={`M${rx - 3.1} ${ey + 0.5} Q${rx} ${ey - 3.2} ${rx + 3.1} ${ey + 0.5}`}
            fill="none"
            stroke={eyeColor}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      ) : (
        /* Natural Blinking Sparkling Eyes (Idle & Singing) */
        <g className="wb-blink">
          <ellipse cx={lx} cy={ey} rx="3.1" ry="3.9" fill={eyeColor} />
          <ellipse cx={rx} cy={ey} rx="3.1" ry="3.9" fill={eyeColor} />
          <circle cx={lx - 1} cy={ey - 1.3} r="1.25" fill="#FFFFFF" />
          <circle cx={rx - 1} cy={ey - 1.3} r="1.25" fill="#FFFFFF" />
          <circle cx={lx + 0.9} cy={ey + 1.3} r="0.65" fill="#FDE68A" />
          <circle cx={rx + 0.9} cy={ey + 1.3} r="0.65" fill="#FDE68A" />
        </g>
      )}

      {/* Mouth by Emotional State */}
      {emotion === 'singing' ? (
        <ellipse
          cx={mx}
          cy={my + 1}
          rx="2.6"
          ry="3.1"
          fill="#E11D48"
          stroke={eyeColor}
          strokeWidth="1.1"
          className="wb-sing-mouth"
        />
      ) : emotion === 'celebrate' ? (
        <path
          d={`M${mx - 3.8} ${my - 0.5} Q${mx} ${my + 4.8} ${mx + 3.8} ${my - 0.5} Z`}
          fill="#F43F5E"
          stroke={eyeColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      ) : emotion === 'love' ? (
        <path
          d={`M${mx - 3.4} ${my} Q${mx - 1.6} ${my + 2.5} ${mx} ${my + 0.6} Q${mx + 1.6} ${my + 2.5} ${mx + 3.4} ${my}`}
          fill="none"
          stroke={eyeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      ) : (
        <path
          d={`M${mx - 3} ${my} Q${mx} ${my + 3} ${mx + 3} ${my}`}
          fill="none"
          stroke={eyeColor}
          strokeWidth="1.45"
          strokeLinecap="round"
        />
      )}
    </g>
  );
};

const EmotionalParticleEffects: React.FC<{ emotion: AnimalEmotion; centerX?: number }> = ({
  emotion,
  centerX = 80,
}) => {
  const auraColor =
    emotion === 'celebrate'
      ? '#34D399'
      : emotion === 'love'
        ? '#F43F5E'
        : emotion === 'singing'
          ? '#F59E0B'
          : emotion === 'curious'
            ? '#FB7185'
            : '#D4B26C';

  return (
    <g>
      {/* Soft Emotional Glow Halo */}
      {emotion !== 'idle' && (
        <circle
          cx={centerX}
          cy="66"
          r="34"
          fill={auraColor}
          fillOpacity="0.16"
          className="wb-aura-pulse"
        />
      )}

      {/* Floating Hearts Effect (Love / Curious) */}
      {(emotion === 'love' || emotion === 'curious') && (
        <g>
          <path
            d={`M${centerX - 24} 32 C${centerX - 29} 27, ${centerX - 28} 21, ${centerX - 24} 24 C${centerX - 20} 21, ${centerX - 19} 27, ${centerX - 24} 32 Z`}
            fill="#F43F5E"
            className="wb-heart-float"
          />
          <path
            d={`M${centerX + 24} 28 C${centerX + 20} 24, ${centerX + 20.5} 19, ${centerX + 24} 21.5 C${centerX + 27.5} 19, ${centerX + 28} 24, ${centerX + 24} 28 Z`}
            fill="#FB7185"
            className="wb-heart-float-delay"
          />
        </g>
      )}

      {/* Floating Musical Notes + Sound Arcs (Singing / AI Reading) */}
      {emotion === 'singing' && (
        <g>
          <g className="wb-note-float" fill="#B42B1E">
            <circle cx={centerX - 28} cy="30" r="2.7" />
            <path
              d={`M${centerX - 25.5} 30 V19 L${centerX - 19.5} 17 V21 L${centerX - 24} 22.3`}
              stroke="#B42B1E"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
            />
          </g>
          <g className="wb-note-float-delay" fill="#D97706">
            <circle cx={centerX + 26} cy="27" r="2.5" />
            <path
              d={`M${centerX + 28.5} 27 V17 L${centerX + 33.5} 18.5`}
              stroke="#D97706"
              strokeWidth="1.6"
              fill="none"
              strokeLinecap="round"
            />
          </g>
          <path
            d={`M${centerX - 36} 52 Q${centerX - 42} 58 ${centerX - 36} 64`}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.7"
            strokeLinecap="round"
            className="wb-twinkle"
          />
          <path
            d={`M${centerX + 36} 52 Q${centerX + 42} 58 ${centerX + 36} 64`}
            fill="none"
            stroke="#F59E0B"
            strokeWidth="1.7"
            strokeLinecap="round"
            className="wb-twinkle"
          />
        </g>
      )}

      {/* Joyful Celebratory Sparkles & Blossom Effect (Celebrate / Mastered) */}
      {emotion === 'celebrate' && (
        <g>
          <path
            d={`M${centerX - 26} 22 L${centerX - 23.8} 26.8 L${centerX - 19} 29 L${centerX - 23.8} 31.2 L${centerX - 26} 36 L${centerX - 28.2} 31.2 L${centerX - 33} 29 L${centerX - 28.2} 26.8 Z`}
            fill="#10B981"
            className="wb-sparkle-pop"
          />
          <path
            d={`M${centerX + 27} 18 L${centerX + 28.8} 22 L${centerX + 32.8} 23.8 L${centerX + 28.8} 25.6 L${centerX + 27} 29.6 L${centerX + 25.2} 25.6 L${centerX + 21.2} 23.8 L${centerX + 25.2} 22 Z`}
            fill="#F59E0B"
            className="wb-sparkle-pop"
          />
          <circle cx={centerX} cy="16" r="2.6" fill="#F472B6" className="wb-heart-float" />
        </g>
      )}
    </g>
  );
};

/**
 * Animated Emotional Animal Companions + Cultural Objects backdrop for every word box (<article>).
 * Guarantees 8 distinct animals in sequence with live emotional reactions and GPU-composited animations.
 */
export const WordBoxBackdrop: React.FC<WordBoxBackdropProps> = React.memo(
  ({ seedKey, cardIndex, emotion = 'idle', burstKey = 0 }) => {
    const variant = getAnimalVariant(seedKey, cardIndex);
    const isActiveEmotion = emotion !== 'idle';
    const bodyMotionClass = emotion === 'singing' ? 'wb-sing-bob' : 'wb-bob';

    return (
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden z-0"
      >
        {/* Subtle Top-Start Floating Cultural Ornament */}
        <svg
          viewBox="0 0 60 60"
          className="wb-float-slow absolute -top-1 -start-1 w-14 h-14 text-bronze-500/20 dark:text-amber-300/15"
          fill="none"
        >
          {variant % 4 === 0 && (
            <g>
              <circle cx="20" cy="20" r="4" fill="#CE3B2B" fillOpacity="0.45" />
              <circle cx="15" cy="17" r="3.5" fill="#F4A7B9" fillOpacity="0.7" />
              <circle cx="25" cy="17" r="3.5" fill="#F4A7B9" fillOpacity="0.7" />
              <circle cx="17" cy="24" r="3.5" fill="#F4A7B9" fillOpacity="0.7" />
              <circle cx="23" cy="24" r="3.5" fill="#F4A7B9" fillOpacity="0.7" />
              <circle cx="20" cy="20" r="2" fill="#FDE68A" />
              <ellipse
                cx="42"
                cy="14"
                rx="4"
                ry="2"
                transform="rotate(-28 42 14)"
                fill="#F4A7B9"
                fillOpacity="0.65"
              />
            </g>
          )}
          {variant % 4 === 1 && (
            <g>
              <path
                d="M10 26 Q16 18 24 23 Q30 16 37 23 Q42 22 43 27 H10 Z"
                fill="currentColor"
                fillOpacity="0.65"
              />
              <path
                d="M46 12 L48 16 L52 18 L48 20 L46 24 L44 20 L40 18 L44 16 Z"
                fill="#D4B26C"
                fillOpacity="0.8"
              />
            </g>
          )}
          {variant % 4 === 2 && (
            <g>
              <ellipse
                cx="18"
                cy="18"
                rx="9"
                ry="2.8"
                transform="rotate(-24 18 18)"
                fill="#2A8B66"
                fillOpacity="0.55"
              />
              <ellipse
                cx="28"
                cy="26"
                rx="8"
                ry="2.5"
                transform="rotate(18 28 26)"
                fill="#2A8B66"
                fillOpacity="0.45"
              />
              <circle cx="42" cy="15" r="2.2" fill="#D4B26C" fillOpacity="0.78" />
            </g>
          )}
          {variant % 4 === 3 && (
            <g>
              <path
                d="M24 10 L26.5 16 L33 17 L28 21.5 L29.5 28 L24 24.5 L18.5 28 L20 21.5 L15 17 L21.5 16 Z"
                fill="#FDE68A"
                fillOpacity="0.7"
              />
              <circle cx="42" cy="22" r="2" fill="#F4A7B9" fillOpacity="0.7" />
            </g>
          )}
        </svg>

        {/* Bottom-End Animated Emotional Animal + Cultural Object */}
        <div
          className={`absolute -bottom-1 -end-1 w-32 h-28 sm:w-36 sm:h-30 transition-all duration-300 ${
            isActiveEmotion
              ? 'opacity-[0.54] dark:opacity-[0.46] scale-[1.03]'
              : 'opacity-[0.31] dark:opacity-[0.25] group-hover:opacity-[0.5] dark:group-hover:opacity-[0.42]'
          }`}
        >
          <div key={burstKey} className={burstKey > 0 ? 'wb-hop w-full h-full' : 'w-full h-full'}>
            {variant === 0 && (
              /* 0. Imperial Panda + Swaying Bamboo & Crescent Moon */
              <svg viewBox="0 0 140 120" className="w-full h-full overflow-visible">
                <EmotionalParticleEffects emotion={emotion} centerX={74} />

                <g className="wb-twinkle" style={{ transformOrigin: '26px 34px' }}>
                  <path
                    d="M30 20 A14 14 0 1 0 36 46 A11 11 0 1 1 30 20 Z"
                    fill="#FDE68A"
                    stroke="#C29644"
                    strokeWidth="1.3"
                  />
                  <circle cx="40" cy="24" r="2" fill="#FDE68A" />
                </g>

                <g className="wb-sway" style={{ transformOrigin: '118px 115px' }}>
                  <line
                    x1="118"
                    y1="115"
                    x2="122"
                    y2="20"
                    stroke="#2A8B66"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                  <path d="M116 86 H123 M117 62 H124 M118 38 H125" stroke="#195941" strokeWidth="1.6" />
                  <ellipse cx="109" cy="36" rx="10" ry="3.4" transform="rotate(-24 109 36)" fill="#34A87B" />
                  <ellipse cx="130" cy="48" rx="9" ry="3.2" transform="rotate(20 130 48)" fill="#2A8B66" />
                </g>

                <g className={bodyMotionClass}>
                  <ellipse cx="74" cy="94" rx="22" ry="18" fill="#FFFDF9" stroke="#2D241E" strokeWidth="1.6" />
                  <path d="M54 88 C62 80, 86 80, 94 88 C90 94, 58 94, 54 88 Z" fill="#231F20" />
                  <path d="M60 79 Q74 86 88 79 L85 84 Q74 89 63 84 Z" fill="#B42B1E" />
                  <circle cx="54" cy="41" r="8.5" fill="#231F20" />
                  <circle cx="94" cy="41" r="8.5" fill="#231F20" />
                  <ellipse cx="74" cy="60" rx="23" ry="19.5" fill="#FFFDF9" stroke="#2D241E" strokeWidth="1.6" />
                  <ellipse cx="64" cy="58" rx="6.5" ry="7.6" transform="rotate(-14 64 58)" fill="#231F20" />
                  <ellipse cx="84" cy="58" rx="6.5" ry="7.6" transform="rotate(14 84 58)" fill="#231F20" />
                  <ellipse cx="74" cy="64" rx="3.1" ry="2.1" fill="#231F20" />
                  <EmotionalFace
                    emotion={emotion}
                    lx={64}
                    rx={84}
                    ey={57}
                    mx={74}
                    my={68.5}
                    eyeColor="#FFFFFF"
                    blushDx={9}
                  />
                </g>
              </svg>
            )}

            {variant === 1 && (
              /* 1. Celestial Fox Spirit + Swinging Temple Bell */
              <svg viewBox="0 0 140 120" className="w-full h-full overflow-visible">
                <EmotionalParticleEffects emotion={emotion} centerX={80} />

                <g className="wb-sway" style={{ transformOrigin: '26px 14px' }}>
                  <line x1="26" y1="10" x2="26" y2="24" stroke="#875F20" strokeWidth="1.8" />
                  <path
                    d="M16 42 C16 28, 36 28, 36 42 L39 48 H13 Z"
                    fill="#D4B26C"
                    stroke="#875F20"
                    strokeWidth="1.4"
                  />
                  <circle cx="26" cy="50" r="3" fill="#CE3B2B" />
                </g>

                <g className={bodyMotionClass}>
                  <g className="wb-wag" style={{ transformOrigin: '94px 96px' }}>
                    <path
                      d="M94 98 C118 96, 130 74, 114 64 C102 58, 92 78, 94 98 Z"
                      fill="#E67E22"
                      stroke="#875F20"
                      strokeWidth="1.4"
                    />
                    <path d="M114 64 C118 66, 121 72, 116 76 C110 74, 108 68, 114 64 Z" fill="#FFFDF9" />
                  </g>
                  <ellipse cx="80" cy="94" rx="17" ry="18" fill="#FFFDF9" stroke="#875F20" strokeWidth="1.4" />
                  <path d="M68 82 Q80 88 92 82" fill="none" stroke="#CE3B2B" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="80" cy="86" r="3" fill="#FDE68A" stroke="#875F20" strokeWidth="1" />
                  <polygon points="62,48 56,22 74,38" fill="#E67E22" stroke="#875F20" strokeWidth="1.4" />
                  <polygon points="63,44 59,28 71,39" fill="#FFFDF9" />
                  <polygon points="98,48 104,22 86,38" fill="#E67E22" stroke="#875F20" strokeWidth="1.4" />
                  <polygon points="97,44 101,28 89,39" fill="#FFFDF9" />
                  <ellipse cx="80" cy="56" rx="20" ry="16" fill="#FFFDF9" stroke="#875F20" strokeWidth="1.5" />
                  <path
                    d="M60 54 Q70 42 80 45 Q90 42 100 54 Q90 49 80 51 Q70 49 60 54 Z"
                    fill="#E67E22"
                  />
                  <polygon points="80,60.5 78,63 82,63" fill="#231A14" />
                  <EmotionalFace emotion={emotion} lx={72} rx={88} ey={56} mx={80} my={65} />
                </g>
              </svg>
            )}

            {variant === 2 && (
              /* 2. Jade Moon Bunny + Porcelain Teapot & Golden Osmanthus */
              <svg viewBox="0 0 140 120" className="w-full h-full overflow-visible">
                <EmotionalParticleEffects emotion={emotion} centerX={82} />

                <g transform="translate(10, 74)" className="wb-float-slow">
                  <path d="M24 14 C32 10, 34 22, 26 24" fill="none" stroke="#1F7252" strokeWidth="2.2" />
                  <path d="M8 18 L2 12" stroke="#1F7252" strokeWidth="2.6" strokeLinecap="round" />
                  <ellipse cx="17" cy="20" rx="11" ry="9" fill="#FFFDF9" stroke="#1F7252" strokeWidth="1.4" />
                  <path d="M10 18 Q17 22 24 18" fill="none" stroke="#2A8B66" strokeWidth="1.5" />
                  <ellipse cx="17" cy="11" rx="5.5" ry="2.2" fill="#D7EFE2" stroke="#1F7252" strokeWidth="1.2" />
                  <circle cx="17" cy="8.5" r="2" fill="#D4B26C" />
                </g>

                <g className="wb-twinkle">
                  <circle cx="32" cy="34" r="3" fill="#D4B26C" />
                  <circle cx="38" cy="28" r="2.4" fill="#FDE68A" />
                  <circle cx="24" cy="28" r="2.2" fill="#E5CFA0" />
                </g>

                <g className={bodyMotionClass}>
                  <ellipse cx="82" cy="92" rx="18" ry="16" fill="#FFFDF9" stroke="#4B3412" strokeWidth="1.5" />
                  <path d="M68 81 Q82 87 96 81" fill="none" stroke="#CE3B2B" strokeWidth="3.5" strokeLinecap="round" />
                  <g className="wb-sway" style={{ transformOrigin: '74px 44px' }}>
                    <ellipse
                      cx="71"
                      cy="25"
                      rx="5.5"
                      ry="18"
                      transform="rotate(-12 71 25)"
                      fill="#FFFDF9"
                      stroke="#4B3412"
                      strokeWidth="1.4"
                    />
                    <ellipse
                      cx="71"
                      cy="25"
                      rx="2.7"
                      ry="12"
                      transform="rotate(-12 71 25)"
                      fill="#F4A7B9"
                      opacity="0.7"
                    />
                  </g>
                  <g className="wb-sway" style={{ transformOrigin: '90px 44px' }}>
                    <ellipse
                      cx="93"
                      cy="25"
                      rx="5.5"
                      ry="18"
                      transform="rotate(12 93 25)"
                      fill="#FFFDF9"
                      stroke="#4B3412"
                      strokeWidth="1.4"
                    />
                    <ellipse
                      cx="93"
                      cy="25"
                      rx="2.7"
                      ry="12"
                      transform="rotate(12 93 25)"
                      fill="#F4A7B9"
                      opacity="0.7"
                    />
                  </g>
                  <ellipse cx="82" cy="57" rx="19" ry="15.5" fill="#FFFDF9" stroke="#4B3412" strokeWidth="1.5" />
                  <polygon points="82,60 79.5,63 84.5,63" fill="#CE3B2B" />
                  <EmotionalFace emotion={emotion} lx={74} rx={90} ey={55.5} mx={82} my={65} eyeColor="#9F1239" />
                </g>
              </svg>
            )}

            {variant === 3 && (
              /* 3. Little Cloud Dragon + Glowing Dragon Pearl */
              <svg viewBox="0 0 140 120" className="w-full h-full overflow-visible">
                <EmotionalParticleEffects emotion={emotion} centerX={82} />

                {/* Floating Dragon Pearl */}
                <g className="wb-float-slow">
                  <circle cx="28" cy="48" r="10" fill="#FDE68A" fillOpacity="0.4" />
                  <circle cx="28" cy="48" r="6.5" fill="#FDE047" stroke="#A5782C" strokeWidth="1.4" />
                  <circle cx="26" cy="46" r="2" fill="#FFFDF9" />
                </g>

                <g className={bodyMotionClass}>
                  {/* Sweeping Dragon Tail */}
                  <g className="wb-wag" style={{ transformOrigin: '98px 94px' }}>
                    <path
                      d="M98 95 C120 96, 128 78, 120 66 C114 72, 110 82, 98 86 Z"
                      fill="#2A8B66"
                      stroke="#195941"
                      strokeWidth="1.4"
                    />
                    <path d="M120 66 L126 60 L124 70 Z" fill="#F59E0B" />
                  </g>
                  {/* Belly & Scaled Torso */}
                  <ellipse cx="82" cy="92" rx="18" ry="17" fill="#2A8B66" stroke="#195941" strokeWidth="1.5" />
                  <ellipse cx="82" cy="94" rx="11" ry="13" fill="#FEF3C7" />
                  {/* Golden Horns */}
                  <path d="M68 42 Q61 27 68 23 Q72 30 74 40" fill="#F59E0B" stroke="#875F20" strokeWidth="1.2" />
                  <path d="M96 42 Q103 27 96 23 Q92 30 90 40" fill="#F59E0B" stroke="#875F20" strokeWidth="1.2" />
                  {/* Jade Ears */}
                  <ellipse cx="59" cy="52" rx="7" ry="3.4" transform="rotate(-18 59 52)" fill="#34A87B" stroke="#195941" strokeWidth="1.2" />
                  <ellipse cx="105" cy="52" rx="7" ry="3.4" transform="rotate(18 105 52)" fill="#34A87B" stroke="#195941" strokeWidth="1.2" />
                  {/* Dragon Head */}
                  <ellipse cx="82" cy="56" rx="21" ry="17" fill="#34A87B" stroke="#195941" strokeWidth="1.5" />
                  <ellipse cx="82" cy="62" rx="14" ry="9" fill="#ECFDF5" />
                  {/* Whiskers */}
                  <path d="M64 62 Q54 60 51 66" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M100 62 Q110 60 113 66" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
                  <EmotionalFace emotion={emotion} lx={73} rx={91} ey={54} mx={82} my={64} />
                </g>
              </svg>
            )}

            {variant === 4 && (
              /* 4. Lucky Scholar Cat (Maneki-Neko) + Swaying Red Lantern */
              <svg viewBox="0 0 140 120" className="w-full h-full overflow-visible">
                <EmotionalParticleEffects emotion={emotion} centerX={82} />

                <g className="wb-sway" style={{ transformOrigin: '24px 10px' }}>
                  <line x1="24" y1="6" x2="24" y2="23" stroke="#875F20" strokeWidth="1.8" />
                  <ellipse cx="24" cy="36" rx="11" ry="13" fill="#CE3B2B" stroke="#875F20" strokeWidth="1.4" />
                  <ellipse cx="24" cy="36" rx="5.5" ry="13" fill="none" stroke="#FDE68A" strokeWidth="1" />
                  <line x1="24" y1="49" x2="24" y2="62" stroke="#B42B1E" strokeWidth="2" />
                </g>

                <g className={bodyMotionClass}>
                  {/* Tail */}
                  <path
                    d="M98 98 C118 94, 122 72, 112 68"
                    fill="none"
                    stroke="#E67E22"
                    strokeWidth="6"
                    strokeLinecap="round"
                    className="wb-wag"
                    style={{ transformOrigin: '98px 98px' }}
                  />
                  {/* Cat Body */}
                  <ellipse cx="82" cy="93" rx="18" ry="17" fill="#FFFDF9" stroke="#684818" strokeWidth="1.5" />
                  {/* Lucky Raised Paw */}
                  <g className="wb-sway" style={{ transformOrigin: '64px 86px' }}>
                    <ellipse cx="59" cy="76" rx="5.5" ry="9" transform="rotate(-14 59 76)" fill="#FFFDF9" stroke="#684818" strokeWidth="1.4" />
                    <circle cx="58" cy="73" r="2.2" fill="#F4A7B9" />
                  </g>
                  {/* Red Collar & Gold Bell */}
                  <path d="M68 80 Q82 86 96 80" fill="none" stroke="#CE3B2B" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="82" cy="84" r="3.4" fill="#FDE047" stroke="#875F20" strokeWidth="1.1" />
                  {/* Ears */}
                  <polygon points="64,47 61,25 77,39" fill="#FFFDF9" stroke="#684818" strokeWidth="1.4" />
                  <polygon points="66,43 64,30 74,39" fill="#F4A7B9" />
                  <polygon points="100,47 103,25 87,39" fill="#E67E22" stroke="#684818" strokeWidth="1.4" />
                  <polygon points="98,43 100,30 90,39" fill="#F4A7B9" />
                  {/* Face */}
                  <ellipse cx="82" cy="56" rx="20" ry="16" fill="#FFFDF9" stroke="#684818" strokeWidth="1.5" />
                  <path d="M84 41 Q97 41 101 53 Q91 50 84 41 Z" fill="#E67E22" />
                  {/* Whiskers */}
                  <path d="M58 56 H65 M59 60 H65 M99 56 H106 M99 60 H105" stroke="#875F20" strokeWidth="1.2" strokeLinecap="round" />
                  <polygon points="82,59 80,61.5 84,61.5" fill="#F472B6" />
                  <EmotionalFace emotion={emotion} lx={74} rx={90} ey={54.5} mx={82} my={64} />
                </g>
              </svg>
            )}

            {variant === 5 && (
              /* 5. Red-Crowned Crane + Blooming Lotus */
              <svg viewBox="0 0 140 120" className="w-full h-full overflow-visible">
                <EmotionalParticleEffects emotion={emotion} centerX={82} />

                <g transform="translate(10, 82)">
                  <ellipse cx="22" cy="22" rx="18" ry="6" fill="#2A8B66" fillOpacity="0.65" />
                  <path d="M22 4 Q14 14 22 22 Q30 14 22 4 Z" fill="#F4A7B9" stroke="#B42B1E" strokeWidth="1" />
                  <path d="M12 10 Q12 20 22 22 Q18 13 12 10 Z" fill="#F4C3BB" stroke="#B42B1E" strokeWidth="1" />
                  <path d="M32 10 Q32 20 22 22 Q26 13 32 10 Z" fill="#F4C3BB" stroke="#B42B1E" strokeWidth="1" />
                </g>

                <g className={bodyMotionClass}>
                  {/* Tail Feathers */}
                  <path d="M96 92 L120 82 L116 96 L124 102 L94 102 Z" fill="#231A14" />
                  {/* Wing */}
                  <g className="wb-sway" style={{ transformOrigin: '78px 82px' }}>
                    <ellipse cx="86" cy="88" rx="17" ry="12" transform="rotate(-12 86 88)" fill="#FFFDF9" stroke="#4B3412" strokeWidth="1.5" />
                    <path d="M74 90 Q88 94 102 86" fill="none" stroke="#CBD5E1" strokeWidth="1.4" />
                  </g>
                  {/* Graceful Crane Neck & Round Cute Head */}
                  <path d="M74 86 Q68 68 78 56" fill="none" stroke="#FFFDF9" strokeWidth="12" strokeLinecap="round" />
                  <path d="M74 86 Q68 68 78 56" fill="none" stroke="#231A14" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="82" cy="52" r="16" fill="#FFFDF9" stroke="#4B3412" strokeWidth="1.5" />
                  {/* Crimson Crown */}
                  <ellipse cx="82" cy="38" rx="7" ry="3.6" fill="#CE3B2B" />
                  {/* Cute Golden Beak */}
                  <polygon points="82,56 76,60 88,60" fill="#F59E0B" stroke="#875F20" strokeWidth="1.1" />
                  <EmotionalFace emotion={emotion} lx={75} rx={89} ey={51} mx={82} my={63} />
                </g>
              </svg>
            )}

            {variant === 6 && (
              /* 6. Playful Red Panda + Steaming Jade Teacup */
              <svg viewBox="0 0 140 120" className="w-full h-full overflow-visible">
                <EmotionalParticleEffects emotion={emotion} centerX={80} />

                <g transform="translate(14, 82)">
                  <path
                    d="M8 -2 C6 -7, 11 -10, 9 -15"
                    fill="none"
                    stroke="#A5782C"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    className="wb-steam"
                  />
                  <path
                    d="M16 -1 C14 -6, 19 -9, 17 -14"
                    fill="none"
                    stroke="#A5782C"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    className="wb-steam"
                  />
                  <path
                    d="M2 4 H24 L21 18 C20 21, 17 22, 13 22 C9 22, 6 21, 5 18 Z"
                    fill="#FFFDF9"
                    stroke="#2A8B66"
                    strokeWidth="1.5"
                  />
                  <ellipse cx="13" cy="4.5" rx="10.5" ry="2.4" fill="#D7EFE2" stroke="#2A8B66" strokeWidth="1" />
                </g>

                <g className={bodyMotionClass}>
                  {/* Striped Fluffy Ring Tail */}
                  <g className="wb-wag" style={{ transformOrigin: '94px 96px' }}>
                    <path
                      d="M94 98 C118 96, 128 76, 116 64 C106 58, 94 74, 94 98 Z"
                      fill="#C2410C"
                      stroke="#7C2D12"
                      strokeWidth="1.4"
                    />
                    <path d="M106 84 Q114 82 118 87 M110 73 Q118 71 121 76" stroke="#FDE68A" strokeWidth="3.2" strokeLinecap="round" />
                  </g>
                  <ellipse cx="80" cy="94" rx="18" ry="16" fill="#C2410C" stroke="#7C2D12" strokeWidth="1.5" />
                  <ellipse cx="80" cy="95" rx="11" ry="12" fill="#431407" />
                  {/* Round Fluffy Ears */}
                  <circle cx="62" cy="42" r="7.5" fill="#FFFDF9" stroke="#7C2D12" strokeWidth="1.4" />
                  <circle cx="98" cy="42" r="7.5" fill="#FFFDF9" stroke="#7C2D12" strokeWidth="1.4" />
                  {/* Head */}
                  <ellipse cx="80" cy="57" rx="20" ry="16.5" fill="#C2410C" stroke="#7C2D12" strokeWidth="1.5" />
                  {/* White Eyebrows & Muzzle */}
                  <ellipse cx="72" cy="49" rx="3.8" ry="1.8" fill="#FFFDF9" />
                  <ellipse cx="88" cy="49" rx="3.8" ry="1.8" fill="#FFFDF9" />
                  <ellipse cx="80" cy="63" rx="11" ry="7.5" fill="#FFFDF9" />
                  <polygon points="80,60 77.5,63 82.5,63" fill="#231A14" />
                  <EmotionalFace emotion={emotion} lx={72} rx={88} ey={56} mx={80} my={65.5} />
                </g>
              </svg>
            )}

            {variant === 7 && (
              /* 7. Sika Cloud Deer + Plum Blossom Branch */
              <svg viewBox="0 0 140 120" className="w-full h-full overflow-visible">
                <EmotionalParticleEffects emotion={emotion} centerX={82} />

                <g className="wb-sway" style={{ transformOrigin: '8px 46px' }}>
                  <path d="M6 48 Q24 38 42 42" fill="none" stroke="#684818" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="22" cy="39" r="4" fill="#F4A7B9" />
                  <circle cx="35" cy="37" r="3.4" fill="#F4C3BB" />
                  <circle cx="22" cy="39" r="1.4" fill="#FDE047" />
                </g>

                <g className={bodyMotionClass}>
                  {/* Antlers */}
                  <path d="M71 40 Q65 25 60 22 M66 32 L72 26" fill="none" stroke="#875F20" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M93 40 Q99 25 104 22 M98 32 L92 26" fill="none" stroke="#875F20" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Deer Body & Spots */}
                  <ellipse cx="82" cy="94" rx="18" ry="16" fill="#D97706" stroke="#78350F" strokeWidth="1.5" />
                  <circle cx="74" cy="90" r="2.2" fill="#FEF3C7" />
                  <circle cx="88" cy="92" r="2" fill="#FEF3C7" />
                  <circle cx="81" cy="98" r="2.4" fill="#FEF3C7" />
                  {/* Ears */}
                  <ellipse cx="60" cy="49" rx="7.5" ry="3.8" transform="rotate(-20 60 49)" fill="#D97706" stroke="#78350F" strokeWidth="1.3" />
                  <ellipse cx="104" cy="49" rx="7.5" ry="3.8" transform="rotate(20 104 49)" fill="#D97706" stroke="#78350F" strokeWidth="1.3" />
                  {/* Head */}
                  <ellipse cx="82" cy="56" rx="19" ry="16" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
                  <ellipse cx="82" cy="63" rx="10" ry="7" fill="#FEF3C7" />
                  <ellipse cx="82" cy="60.5" rx="2.8" ry="2" fill="#231A14" />
                  <EmotionalFace emotion={emotion} lx={74} rx={90} ey={54.5} mx={82} my={65} />
                </g>
              </svg>
            )}
          </div>
        </div>
      </div>
    );
  }
);

WordBoxBackdrop.displayName = 'WordBoxBackdrop';
