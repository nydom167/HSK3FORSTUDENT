import React, { useMemo } from 'react';

interface HighlightedChineseTextProps {
  text: string;
  active: boolean;
  /** Playback progress from 0 to 1 */
  progress: number;
  className?: string;
  /** Use 'inverted' on dark card surfaces such as flashcard backs */
  tone?: 'default' | 'inverted';
}

const PUNCT_RE = /[，、；：,;:。？！.?!…“”‘’"'（）()《》〈〉—\-]/;

function getCharWeight(ch: string): number {
  if (/\s/.test(ch)) return 0.05;
  if (PUNCT_RE.test(ch)) return 0.2;
  return 1.0;
}

/**
 * Computes weighted character progress [0..1] for a given charIndex,
 * matching the exact segment weights used by HighlightedChineseText.
 */
export function getWeightedCharProgress(text: string, charIndex: number): number {
  const chars = Array.from(text);
  if (chars.length === 0) return 0;
  const weights = chars.map(getCharWeight);
  const totalWeight = weights.reduce((sum, w) => sum + w, 0) || 1;
  const clampedIdx = Math.max(0, Math.min(chars.length, charIndex));
  let acc = 0;
  for (let i = 0; i < clampedIdx; i += 1) {
    acc += weights[i];
  }
  return Math.max(0, Math.min(1, acc / totalWeight));
}

export const HighlightedChineseText: React.FC<HighlightedChineseTextProps> = ({
  text,
  active,
  progress,
  className,
  tone = 'default',
}) => {
  const segments = useMemo(() => {
    const chars = Array.from(text);
    const weights = chars.map(getCharWeight);
    const totalWeight = weights.reduce((sum, w) => sum + w, 0) || 1;

    let running = 0;
    return chars.map((ch, idx) => {
      const start = running / totalWeight;
      running += weights[idx];
      const end = running / totalWeight;
      const isWhitespace = /\s/.test(ch);
      const isPunct = !isWhitespace && PUNCT_RE.test(ch);
      return { ch, start, end, idx, isWhitespace, isPunct };
    });
  }, [text]);

  if (!active) {
    return <span className={className}>{text}</span>;
  }

  const clamped = Math.max(0, Math.min(1, progress));
  const started = clamped > 0.004;
  const finished = clamped >= 0.995;

  return (
    <span className={className} aria-label={text}>
      {segments.map(({ ch, start, end, idx, isWhitespace, isPunct }) => {
        if (isWhitespace) {
          return <span key={idx}>{ch}</span>;
        }

        const isRead = finished || (started && clamped >= end);
        const isCurrent = !finished && started && !isPunct && clamped >= start && clamped < end;

        let charClass =
          tone === 'inverted'
            ? 'text-slate-300/65 transition-colors duration-100'
            : 'opacity-65 transition-colors duration-100';

        if (isCurrent) {
          charClass =
            tone === 'inverted'
              ? 'hanzi-highlight-current-dark'
              : 'hanzi-highlight-current';
        } else if (isRead || (isPunct && started && clamped >= start)) {
          charClass =
            tone === 'inverted'
              ? 'hanzi-highlight-read-dark'
              : 'hanzi-highlight-read';
        }

        return (
          <span key={idx} className={charClass}>
            {ch}
          </span>
        );
      })}
    </span>
  );
};
