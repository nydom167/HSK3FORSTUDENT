import { useCallback, useEffect, useRef, useState } from 'react';
import type { MockAudioScript } from '../types/hsk';
import type { SpeechSpeed } from './useSpeech';
import {
  analyzeWavSpeechProfile,
  pickBestZhBrowserVoice,
  sampleWavSpeechProgress,
  type WavSpeechProfile,
} from '../utils/wavSpeechSync';

export interface UseMockAudioReturn {
  activeAudioKey: string | null;
  loadingAudioKey: string | null;
  errorAudioKey: string | null;
  errorMessage: string | null;
  progressPct: number;
  playCountMap: Record<string, number>;
  playScript: (
    key: string,
    script: MockAudioScript,
    maxPlays?: number
  ) => Promise<void>;
  stopAudio: () => void;
  resetPlayCounts: () => void;
}

interface CachedDialogueEntry {
  url: string;
  wavProfile?: WavSpeechProfile;
}

/**
 * Mandarin AI audio playback hook for HSK Mock Tests.
 * Uses Gemini 3.8 TTS (/api/tts/dialogue) with waveform-synced progress & browser fallback.
 */
export function useMockAudio(speechRate: SpeechSpeed = 0.9): UseMockAudioReturn {
  const [activeAudioKey, setActiveAudioKey] = useState<string | null>(null);
  const [loadingAudioKey, setLoadingAudioKey] = useState<string | null>(null);
  const [errorAudioKey, setErrorAudioKey] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [progressPct, setProgressPct] = useState<number>(0);
  const [playCountMap, setPlayCountMap] = useState<Record<string, number>>({});

  const activeKeyRef = useRef<string | null>(null);
  const sessionTokenRef = useRef<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const blobCacheRef = useRef<Map<string, CachedDialogueEntry>>(new Map());
  const staticHostRef = useRef<boolean>(
    typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io')
  );
  const rateLimitedUntilRef = useRef<number>(0);
  const rateRef = useRef<SpeechSpeed>(speechRate);
  rateRef.current = speechRate;

  // Apply speed changes immediately if an audio clip is currently playing
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.preservesPitch = true;
      audioRef.current.playbackRate = speechRate;
    }
  }, [speechRate]);

  const clearPlayback = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const stopAudio = useCallback(() => {
    sessionTokenRef.current += 1;
    clearPlayback();
    activeKeyRef.current = null;
    setActiveAudioKey(null);
    setLoadingAudioKey(null);
    setProgressPct(0);
  }, [clearPlayback]);

  const resetPlayCounts = useCallback(() => {
    setPlayCountMap({});
    setErrorAudioKey(null);
    setErrorMessage(null);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
    const cache = blobCacheRef.current;
    return () => {
      sessionTokenRef.current += 1;
      clearPlayback();
      cache.forEach((entry) => URL.revokeObjectURL(entry.url));
      cache.clear();
    };
  }, [clearPlayback]);

  const playWithBrowserFallback = useCallback(
    (key: string, script: MockAudioScript, token: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        activeKeyRef.current = null;
        setActiveAudioKey(null);
        setLoadingAudioKey(null);
        setErrorAudioKey(key);
        setErrorMessage('Speech synthesis is not supported in this browser.');
        return;
      }

      const lines = script.lines.filter((l) => l.cn.trim().length > 0);
      const voices = window.speechSynthesis.getVoices();
      const femaleVoice = pickBestZhBrowserVoice(voices, false);
      const maleVoice = pickBestZhBrowserVoice(voices, true);

      setLoadingAudioKey(null);
      setActiveAudioKey(key);

      const speakLine = (index: number) => {
        if (sessionTokenRef.current !== token) return;

        if (index >= lines.length) {
          activeKeyRef.current = null;
          setActiveAudioKey(null);
          setProgressPct(100);
          window.setTimeout(() => {
            if (sessionTokenRef.current === token) {
              setProgressPct(0);
            }
          }, 220);
          return;
        }

        const line = lines[index];
        const utterance = new SpeechSynthesisUtterance(line.cn);
        utterance.lang = 'zh-CN';
        utterance.rate = rateRef.current;

        if (line.speaker === 'male') {
          if (maleVoice) utterance.voice = maleVoice;
          utterance.pitch = 0.92;
        } else {
          if (femaleVoice) utterance.voice = femaleVoice;
          utterance.pitch = 1.04;
        }

        utterance.onstart = () => {
          if (sessionTokenRef.current !== token) return;
          setProgressPct(Math.round(((index + 0.15) / lines.length) * 100));
        };

        utterance.onboundary = (ev) => {
          if (sessionTokenRef.current !== token) return;
          if (typeof ev.charIndex === 'number' && line.cn.length > 0) {
            const lineFrac = Math.min(1, (ev.charIndex + 1) / line.cn.length);
            setProgressPct(Math.round(((index + lineFrac) / lines.length) * 100));
          }
        };

        utterance.onend = () => {
          if (sessionTokenRef.current !== token) return;
          setProgressPct(Math.round(((index + 1) / lines.length) * 100));
          window.setTimeout(() => speakLine(index + 1), 220);
        };

        utterance.onerror = (event) => {
          if (sessionTokenRef.current !== token) return;
          if (event.error === 'interrupted' || event.error === 'canceled') return;
          activeKeyRef.current = null;
          setActiveAudioKey(null);
          setErrorAudioKey(key);
          setErrorMessage('Mandarin voice playback failed.');
          setProgressPct(0);
        };

        try {
          window.speechSynthesis.speak(utterance);
        } catch {
          if (sessionTokenRef.current !== token) return;
          activeKeyRef.current = null;
          setActiveAudioKey(null);
          setErrorAudioKey(key);
          setErrorMessage('Mandarin voice playback is unavailable.');
          setProgressPct(0);
        }
      };

      speakLine(0);
    },
    []
  );

  const playScript = useCallback(
    async (key: string, script: MockAudioScript, maxPlays = 2) => {
      if (activeKeyRef.current === key) {
        return;
      }

      const currentPlays = playCountMap[key] ?? 0;
      if (maxPlays > 0 && currentPlays >= maxPlays) {
        return;
      }

      stopAudio();
      setErrorAudioKey(null);
      setErrorMessage(null);

      const lines = script.lines.filter((l) => l.cn.trim().length > 0);
      if (lines.length === 0) return;

      const token = sessionTokenRef.current + 1;
      sessionTokenRef.current = token;
      activeKeyRef.current = key;
      setLoadingAudioKey(key);
      setProgressPct(0);

      if (maxPlays > 0) {
        setPlayCountMap((prev) => ({
          ...prev,
          [key]: (prev[key] ?? 0) + 1,
        }));
      }

      const cacheKey = `${script.style ?? ''}:${lines.map((l) => `${l.speaker}:${l.cn}`).join('|')}`;
      let entry = blobCacheRef.current.get(cacheKey) ?? null;

      if (!entry && !staticHostRef.current && Date.now() >= rateLimitedUntilRef.current) {
        const controller = new AbortController();
        abortRef.current = controller;
        const requestOnce = () =>
          fetch('/api/tts/dialogue', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              lines: lines.map((l) => ({ speaker: l.speaker, cn: l.cn })),
              style: script.style,
            }),
            signal: controller.signal,
          });

        try {
          let res = await requestOnce();
          // Only retry once on 5xx errors; never retry 429 rate limits immediately
          if (res.status >= 500 && res.status !== 503) {
            await new Promise<void>((r) => window.setTimeout(r, 280));
            if (!controller.signal.aborted) {
              res = await requestOnce();
            }
          }
          const ct = res.headers.get('content-type') || '';
          if (res.ok && ct.startsWith('audio/')) {
            const blob = await res.blob();
            if (blob && blob.size > 100) {
              const [url, wavProfile] = await Promise.all([
                Promise.resolve(URL.createObjectURL(blob)),
                analyzeWavSpeechProfile(blob),
              ]);
              entry = { url, wavProfile: wavProfile ?? undefined };
              blobCacheRef.current.set(cacheKey, entry);
            }
          } else if (res.status === 429) {
            let retryAfter = Number(res.headers.get('retry-after')) || 30;
            try {
              const body = (await res.json()) as { retryAfterSeconds?: number };
              if (typeof body?.retryAfterSeconds === 'number' && body.retryAfterSeconds > 0) {
                retryAfter = body.retryAfterSeconds;
              }
            } catch {
              // Ignore JSON parse error
            }
            const clampedSeconds = Math.min(120, Math.max(5, Math.ceil(retryAfter)));
            rateLimitedUntilRef.current = Date.now() + clampedSeconds * 1000;
          } else if (res.status === 404 || !ct.startsWith('audio/')) {
            if (res.status === 404 || !ct.includes('application/json')) {
              staticHostRef.current = true;
            }
          }
        } catch {
          entry = null;
        }
      }

      if (sessionTokenRef.current !== token) return;

      if (!entry) {
        playWithBrowserFallback(key, script, token);
        return;
      }

      const audio = new Audio(entry.url);
      audio.preservesPitch = true;
      audio.playbackRate = rateRef.current;
      audioRef.current = audio;

      setLoadingAudioKey(null);
      setActiveAudioKey(key);

      const tick = () => {
        if (sessionTokenRef.current !== token || audioRef.current !== audio) return;
        const fallbackDuration =
          audio.duration && Number.isFinite(audio.duration) && audio.duration > 0
            ? audio.duration
            : 0;
        const ratio = sampleWavSpeechProgress(
          entry?.wavProfile,
          audio.currentTime,
          fallbackDuration
        );
        setProgressPct(Math.min(100, Math.round(ratio * 100)));
        if (!audio.paused && !audio.ended) {
          rafRef.current = requestAnimationFrame(tick);
        }
      };

      audio.onplay = () => {
        if (sessionTokenRef.current !== token) return;
        rafRef.current = requestAnimationFrame(tick);
      };

      audio.onended = () => {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        if (sessionTokenRef.current !== token) return;
        activeKeyRef.current = null;
        setActiveAudioKey(null);
        setProgressPct(100);
        window.setTimeout(() => {
          if (sessionTokenRef.current === token) {
            setProgressPct(0);
          }
        }, 220);
      };

      audio.onerror = () => {
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        if (sessionTokenRef.current !== token) return;
        playWithBrowserFallback(key, script, token);
      };

      audio.play().catch(() => {
        if (sessionTokenRef.current !== token) return;
        playWithBrowserFallback(key, script, token);
      });
    },
    [playCountMap, playWithBrowserFallback, stopAudio]
  );

  return {
    activeAudioKey,
    loadingAudioKey,
    errorAudioKey,
    errorMessage,
    progressPct,
    playCountMap,
    playScript,
    stopAudio,
    resetPlayCounts,
  };
}
