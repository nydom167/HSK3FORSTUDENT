import { useCallback, useEffect, useRef, useState } from 'react';
import { getWeightedCharProgress } from '../components/HighlightedChineseText';
import {
  analyzeWavSpeechProfile,
  pickBestZhBrowserVoice,
  sampleWavSpeechProgress,
  type WavSpeechProfile,
} from '../utils/wavSpeechSync';

export type SpeechSpeed = 0.6 | 0.75 | 0.9 | 1.0 | 1.15;
export type AiVoiceName = 'Kore' | 'Zephyr' | 'Puck' | 'Charon';

export const SPEECH_SPEED_OPTIONS: readonly SpeechSpeed[] = [0.6, 0.75, 0.9, 1.0, 1.15];
export const AI_VOICE_OPTIONS: readonly { id: AiVoiceName; label: string }[] = [
  { id: 'Kore', label: 'Kore' },
  { id: 'Zephyr', label: 'Zephyr' },
  { id: 'Puck', label: 'Puck' },
  { id: 'Charon', label: 'Charon' },
];

const RATE_STORAGE_KEY = 'hsk_speech_rate_v1';
const VOICE_STORAGE_KEY = 'hsk_ai_voice_v1';

export interface SpeechSequenceItem {
  text: string;
  key: string;
  voiceOverride?: AiVoiceName;
}

export type TtsUnavailableReason = 'static_host' | 'missing_key' | 'rate_limited' | null;

interface CachedAudioEntry {
  url: string;
  wavProfile?: WavSpeechProfile;
}

interface UseSpeechOptions {
  onUnsupported?: () => void;
  onAiUnavailable?: () => void;
}

function loadSavedRate(): SpeechSpeed {
  try {
    const raw = Number(localStorage.getItem(RATE_STORAGE_KEY));
    if (SPEECH_SPEED_OPTIONS.includes(raw as SpeechSpeed)) {
      return raw as SpeechSpeed;
    }
  } catch {
    // Ignore storage errors
  }
  return 0.9;
}

function loadSavedVoice(): AiVoiceName {
  try {
    const raw = localStorage.getItem(VOICE_STORAGE_KEY);
    if (AI_VOICE_OPTIONS.some((v) => v.id === raw)) {
      return raw as AiVoiceName;
    }
  } catch {
    // Ignore storage errors
  }
  return 'Kore';
}

function estimateDurationMs(text: string, rate: number): number {
  const chars = Array.from(text.trim());
  let spokenUnits = 0;
  for (const ch of chars) {
    if (/\s/.test(ch)) continue;
    if (/[，、；：,;:。？！.?!…]/.test(ch)) {
      spokenUnits += 0.35;
    } else {
      spokenUnits += 1;
    }
  }
  // Natural Mandarin ~245ms per syllable at 1.0x
  const baseMs = Math.max(420, spokenUnits * 245 + 140);
  return baseMs / Math.max(0.5, rate);
}

export function useSpeech(options?: UseSpeechOptions) {
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [speakingGroupKey, setSpeakingGroupKey] = useState<string | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [speechProgress, setSpeechProgress] = useState<number>(0);
  const [speechRate, setSpeechRateState] = useState<SpeechSpeed>(() => loadSavedRate());
  const [voiceName, setVoiceNameState] = useState<AiVoiceName>(() => loadSavedVoice());
  const [ttsEngine, setTtsEngine] = useState<'gemini' | 'browser'>('gemini');
  const [ttsUnavailableReason, setTtsUnavailableReason] = useState<TtsUnavailableReason>(null);

  const unsupportedCallbackRef = useRef(options?.onUnsupported);
  unsupportedCallbackRef.current = options?.onUnsupported;
  const aiUnavailableCallbackRef = useRef(options?.onAiUnavailable);
  aiUnavailableCallbackRef.current = options?.onAiUnavailable;

  const speechRateRef = useRef<SpeechSpeed>(speechRate);
  speechRateRef.current = speechRate;
  const voiceNameRef = useRef<AiVoiceName>(voiceName);
  voiceNameRef.current = voiceName;

  const sessionRef = useRef(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const audioCacheRef = useRef<Map<string, CachedAudioEntry>>(new Map());
  const pendingFetchRef = useRef<Map<string, Promise<CachedAudioEntry | null>>>(new Map());
  const isKnownStaticHost =
    typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io');
  // Only set staticHostRef=true when backend route literally doesn't exist (e.g. GitHub Pages static build)
  const staticHostRef = useRef<boolean>(isKnownStaticHost);
  const missingKeyRef = useRef<boolean>(false);
  const rateLimitedUntilRef = useRef<number>(0);
  const notifiedFallbackRef = useRef<boolean>(false);

  const clearTimersAndAudio = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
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

  const stop = useCallback(() => {
    sessionRef.current += 1;
    clearTimersAndAudio();
    setSpeakingKey(null);
    setSpeakingGroupKey(null);
    setLoadingKey(null);
    setSpeechProgress(0);
  }, [clearTimersAndAudio]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }

    if (isKnownStaticHost) {
      staticHostRef.current = true;
      setTtsEngine('browser');
      setTtsUnavailableReason('static_host');
    } else {
      fetch('/api/tts/status')
        .then(async (res) => {
          if (res.status === 404) {
            return { staticHost: true };
          }
          if (!res.ok) return null;
          const ct = res.headers.get('content-type') || '';
          if (!ct.includes('application/json')) {
            return { staticHost: true };
          }
          return res.json();
        })
        .then((data) => {
          if (!data) return;
          if ('staticHost' in data && data.staticHost) {
            staticHostRef.current = true;
            setTtsEngine('browser');
            setTtsUnavailableReason('static_host');
            return;
          }
          if (typeof data.available === 'boolean') {
            if (data.available) {
              staticHostRef.current = false;
              missingKeyRef.current = false;
              if (typeof data.cooldownSeconds === 'number' && data.cooldownSeconds > 0) {
                rateLimitedUntilRef.current = Date.now() + data.cooldownSeconds * 1000;
                setTtsEngine('browser');
                setTtsUnavailableReason('rate_limited');
              } else {
                setTtsEngine('gemini');
                setTtsUnavailableReason(null);
              }
            } else {
              missingKeyRef.current = true;
              setTtsEngine('browser');
              setTtsUnavailableReason('missing_key');
            }
          }
        })
        .catch(() => {
          // Keep optimistic so transient network blip on mount never locks out AI voice
        });
    }

    const cachedEntries = audioCacheRef.current;
    return () => {
      sessionRef.current += 1;
      clearTimersAndAudio();
      cachedEntries.forEach((entry) => URL.revokeObjectURL(entry.url));
      cachedEntries.clear();
    };
  }, [clearTimersAndAudio, isKnownStaticHost]);

  const setSpeechRate = useCallback((nextRate: SpeechSpeed) => {
    setSpeechRateState(nextRate);
    speechRateRef.current = nextRate;
    try {
      localStorage.setItem(RATE_STORAGE_KEY, String(nextRate));
    } catch {
      // Ignore storage errors
    }
    if (audioRef.current) {
      audioRef.current.preservesPitch = true;
      audioRef.current.playbackRate = nextRate;
    }
  }, []);

  const setVoiceName = useCallback((nextVoice: AiVoiceName) => {
    setVoiceNameState(nextVoice);
    voiceNameRef.current = nextVoice;
    try {
      localStorage.setItem(VOICE_STORAGE_KEY, nextVoice);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const fetchOrGetAudioEntry = useCallback(
    async (
      text: string,
      voice: AiVoiceName,
      signal?: AbortSignal
    ): Promise<CachedAudioEntry | null> => {
      const trimmed = text.trim();
      if (!trimmed) return null;
      if (staticHostRef.current || missingKeyRef.current) return null;

      const cacheKey = `${voice}:${trimmed}`;
      const existing = audioCacheRef.current.get(cacheKey);
      if (existing) return existing;

      // During a rate-limit cooldown, use cached audio if present, otherwise skip upstream call
      if (Date.now() < rateLimitedUntilRef.current) {
        return null;
      }

      const inFlight = pendingFetchRef.current.get(cacheKey);
      if (inFlight) return inFlight;

      const promise = (async (): Promise<CachedAudioEntry | null> => {
        const requestOnce = async () =>
          fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: trimmed, voiceName: voice }),
            signal,
          });

        try {
          let res = await requestOnce();

          // Only retry once on 5xx server errors; never immediately retry 429 rate limits
          if (res.status >= 500 && res.status !== 503) {
            await new Promise<void>((r) => window.setTimeout(r, 260));
            if (signal?.aborted) return null;
            res = await requestOnce();
          }

          if (!res.ok) {
            if (res.status === 404) {
              staticHostRef.current = true;
              setTtsEngine('browser');
              setTtsUnavailableReason('static_host');
            } else if (res.status === 503) {
              missingKeyRef.current = true;
              setTtsEngine('browser');
              setTtsUnavailableReason('missing_key');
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
              setTtsEngine('browser');
              setTtsUnavailableReason('rate_limited');
            }
            return null;
          }

          const ct = res.headers.get('content-type') || '';
          if (!ct.startsWith('audio/')) {
            staticHostRef.current = true;
            setTtsEngine('browser');
            setTtsUnavailableReason('static_host');
            return null;
          }

          const blob = await res.blob();
          if (!blob || blob.size < 100) return null;

          const [url, wavProfile] = await Promise.all([
            Promise.resolve(URL.createObjectURL(blob)),
            analyzeWavSpeechProfile(blob),
          ]);

          const entry: CachedAudioEntry = {
            url,
            wavProfile: wavProfile ?? undefined,
          };

          if (audioCacheRef.current.size > 160) {
            const oldest = audioCacheRef.current.entries().next().value;
            if (oldest) {
              URL.revokeObjectURL(oldest[1].url);
              audioCacheRef.current.delete(oldest[0]);
            }
          }
          audioCacheRef.current.set(cacheKey, entry);
          setTtsEngine('gemini');
          setTtsUnavailableReason(null);
          return entry;
        } catch {
          return null;
        } finally {
          pendingFetchRef.current.delete(cacheKey);
        }
      })();

      pendingFetchRef.current.set(cacheKey, promise);
      return promise;
    },
    []
  );

  const playBrowserFallback = useCallback(
    (text: string, key: string, token: number): Promise<boolean> => {
      return new Promise((resolve) => {
        if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
          unsupportedCallbackRef.current?.();
          resolve(false);
          return;
        }

        if (!notifiedFallbackRef.current) {
          notifiedFallbackRef.current = true;
          aiUnavailableCallbackRef.current?.();
        }

        try {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = 'zh-CN';
          utterance.rate = speechRateRef.current;

          const voices = window.speechSynthesis.getVoices();
          const bestVoice = pickBestZhBrowserVoice(voices);
          if (bestVoice) {
            utterance.voice = bestVoice;
          }

          setSpeakingKey(key);
          setLoadingKey(null);
          setSpeechProgress(0);

          let startTime: number | null = null;
          let hasBoundary = false;
          const estMs = estimateDurationMs(text, speechRateRef.current);

          const tick = () => {
            if (sessionRef.current !== token) return;
            if (startTime !== null && !hasBoundary) {
              const elapsed = performance.now() - startTime;
              const linear = Math.min(0.95, elapsed / estMs);
              setSpeechProgress((prev) => Math.max(prev, linear));
            }
            rafRef.current = requestAnimationFrame(tick);
          };

          utterance.onstart = () => {
            if (sessionRef.current !== token) return;
            startTime = performance.now();
            setSpeechProgress(0.02);
            if (rafRef.current === null) {
              rafRef.current = requestAnimationFrame(tick);
            }
          };

          utterance.onboundary = (ev) => {
            if (sessionRef.current !== token) return;
            if (typeof ev.charIndex === 'number') {
              hasBoundary = true;
              const charRatio = getWeightedCharProgress(text, ev.charIndex + 1);
              setSpeechProgress((prev) => Math.max(prev, Math.min(0.98, charRatio)));
            }
          };

          utterance.onend = () => {
            if (sessionRef.current !== token) {
              resolve(false);
              return;
            }
            if (rafRef.current !== null) {
              cancelAnimationFrame(rafRef.current);
              rafRef.current = null;
            }
            setSpeechProgress(1);
            holdTimerRef.current = window.setTimeout(() => {
              resolve(true);
            }, 160);
          };

          utterance.onerror = () => {
            if (rafRef.current !== null) {
              cancelAnimationFrame(rafRef.current);
              rafRef.current = null;
            }
            resolve(false);
          };

          window.speechSynthesis.speak(utterance);
        } catch {
          unsupportedCallbackRef.current?.();
          resolve(false);
        }
      });
    },
    []
  );

  const playSingleItem = useCallback(
    async (text: string, key: string, token: number, voiceOverride?: AiVoiceName): Promise<boolean> => {
      if (sessionRef.current !== token) return false;
      const trimmed = text.trim();
      if (!trimmed) return true;

      const voice = voiceOverride ?? voiceNameRef.current;
      const cacheKey = `${voice}:${trimmed}`;
      const isCached = audioCacheRef.current.has(cacheKey);

      if (
        !isCached &&
        !staticHostRef.current &&
        !missingKeyRef.current &&
        Date.now() >= rateLimitedUntilRef.current
      ) {
        setLoadingKey(key);
      }

      const controller = new AbortController();
      abortRef.current = controller;
      const entry = await fetchOrGetAudioEntry(trimmed, voice, controller.signal);

      if (sessionRef.current !== token) return false;

      if (!entry) {
        return playBrowserFallback(trimmed, key, token);
      }

      return new Promise((resolve) => {
        const audio = new Audio(entry.url);
        audio.preservesPitch = true;
        audio.playbackRate = speechRateRef.current;
        audioRef.current = audio;

        setLoadingKey(null);
        setSpeakingKey(key);
        setSpeechProgress(0);

        const tick = () => {
          if (sessionRef.current !== token || audioRef.current !== audio) return;
          const fallbackDuration =
            audio.duration && Number.isFinite(audio.duration) && audio.duration > 0
              ? audio.duration
              : 0;
          const ratio = sampleWavSpeechProgress(
            entry.wavProfile,
            audio.currentTime,
            fallbackDuration
          );
          setSpeechProgress(ratio);
          if (!audio.paused && !audio.ended) {
            rafRef.current = requestAnimationFrame(tick);
          }
        };

        audio.onplay = () => {
          if (sessionRef.current !== token) return;
          rafRef.current = requestAnimationFrame(tick);
        };

        audio.onended = () => {
          if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
          }
          if (sessionRef.current !== token) {
            resolve(false);
            return;
          }
          setSpeechProgress(1);
          holdTimerRef.current = window.setTimeout(() => {
            resolve(true);
          }, 160);
        };

        audio.onerror = () => {
          if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
          }
          if (sessionRef.current !== token) {
            resolve(false);
            return;
          }
          void playBrowserFallback(trimmed, key, token).then(resolve);
        };

        audio.play().catch(() => {
          if (sessionRef.current !== token) {
            resolve(false);
            return;
          }
          void playBrowserFallback(trimmed, key, token).then(resolve);
        });
      });
    },
    [fetchOrGetAudioEntry, playBrowserFallback]
  );

  const speak = useCallback(
    async (text: string, key?: string) => {
      const activeKey = key ?? text;
      if (speakingKey === activeKey || loadingKey === activeKey) {
        stop();
        return;
      }

      sessionRef.current += 1;
      const token = sessionRef.current;
      clearTimersAndAudio();
      setSpeakingGroupKey(null);
      setSpeechProgress(0);

      const completed = await playSingleItem(text, activeKey, token);
      if (sessionRef.current === token && completed !== undefined) {
        setSpeakingKey(null);
        setLoadingKey(null);
        setSpeechProgress(0);
      }
    },
    [clearTimersAndAudio, loadingKey, playSingleItem, speakingKey, stop]
  );

  const speakSequence = useCallback(
    async (items: SpeechSequenceItem[], groupKey: string) => {
      if (speakingGroupKey === groupKey) {
        stop();
        return;
      }

      const validItems = items.filter((item) => item.text.trim().length > 0);
      if (validItems.length === 0) return;

      sessionRef.current += 1;
      const token = sessionRef.current;
      clearTimersAndAudio();
      setSpeakingGroupKey(groupKey);
      setSpeechProgress(0);

      for (let i = 0; i < validItems.length; i += 1) {
        if (sessionRef.current !== token) return;
        const current = validItems[i];

        const ok = await playSingleItem(current.text, current.key, token, current.voiceOverride);
        if (!ok || sessionRef.current !== token) break;

        if (i < validItems.length - 1) {
          await new Promise<void>((res) => {
            holdTimerRef.current = window.setTimeout(res, 140);
          });
        }
      }

      if (sessionRef.current === token) {
        setSpeakingKey(null);
        setSpeakingGroupKey(null);
        setLoadingKey(null);
        setSpeechProgress(0);
      }
    },
    [clearTimersAndAudio, playSingleItem, speakingGroupKey, stop]
  );

  return {
    speakingKey,
    speakingGroupKey,
    loadingKey,
    speechProgress,
    speechRate,
    setSpeechRate,
    voiceName,
    setVoiceName,
    ttsEngine,
    ttsUnavailableReason,
    speak,
    speakSequence,
    stop,
  };
}
