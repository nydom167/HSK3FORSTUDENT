import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

type AllowedVoice = 'Kore' | 'Zephyr' | 'Puck' | 'Charon' | 'Fenrir';

const ALLOWED_VOICES = new Set<AllowedVoice>(['Kore', 'Zephyr', 'Puck', 'Charon', 'Fenrir']);
const MAX_CACHE_ENTRIES = 500;
const ttsCache = new Map<string, Buffer>();
const inFlightTts = new Map<string, Promise<Buffer | null>>();
const modelCooldownUntil = new Map<string, number>();

const apiKey = process.env.GEMINI_API_KEY?.trim();

// speechMetadata and speechConfig require v1beta on SDK >= 3.0.0
const ttsAi = apiKey
  ? new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

function sanitizeVoice(voice?: unknown): AllowedVoice {
  if (typeof voice === 'string' && ALLOWED_VOICES.has(voice as AllowedVoice)) {
    return voice as AllowedVoice;
  }
  return 'Kore';
}

function getCachedAudio(key: string): Buffer | null {
  const existing = ttsCache.get(key);
  if (!existing) return null;
  // Refresh LRU recency
  ttsCache.delete(key);
  ttsCache.set(key, existing);
  return existing;
}

function setCachedAudio(key: string, buffer: Buffer): void {
  if (ttsCache.has(key)) {
    ttsCache.delete(key);
  } else if (ttsCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = ttsCache.keys().next().value;
    if (oldestKey !== undefined) {
      ttsCache.delete(oldestKey);
    }
  }
  ttsCache.set(key, buffer);
}

interface RateLimitInfo {
  isRateLimited: boolean;
  retryAfterSeconds: number;
}

function extractRateLimitInfo(err: unknown): RateLimitInfo {
  const errObj = err as { status?: number; code?: number; message?: string } | null;
  const rawMessage =
    typeof errObj?.message === 'string'
      ? errObj.message
      : err instanceof Error
      ? err.message
      : String(err ?? '');

  const isRateLimited =
    errObj?.status === 429 ||
    errObj?.code === 429 ||
    /\b429\b|RESOURCE_EXHAUSTED|quota exceeded|rate.?limit/i.test(rawMessage);

  if (!isRateLimited) {
    return { isRateLimited: false, retryAfterSeconds: 0 };
  }

  let parsedSeconds = 30;
  const retryInMatch = rawMessage.match(/retry in\s+(\d+(?:\.\d+)?)s/i);
  const retryDelayMatch = rawMessage.match(/"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"/i);
  const rawSec = retryInMatch?.[1] ?? retryDelayMatch?.[1];
  if (rawSec) {
    const num = Number(rawSec);
    if (Number.isFinite(num) && num > 0) {
      parsedSeconds = num;
    }
  }

  return {
    isRateLimited: true,
    retryAfterSeconds: Math.min(120, Math.max(5, Math.ceil(parsedSeconds))),
  };
}

function getRemainingCooldownSeconds(model: string): number {
  const until = modelCooldownUntil.get(model) ?? 0;
  const remainingMs = until - Date.now();
  if (remainingMs <= 0) {
    if (until > 0) modelCooldownUntil.delete(model);
    return 0;
  }
  return Math.max(1, Math.ceil(remainingMs / 1000));
}

function isNonRetryableClientError(err: unknown): boolean {
  if (extractRateLimitInfo(err).isRateLimited) return true;
  const errObj = err as { status?: number; code?: number; message?: string } | null;
  const status = errObj?.status ?? errObj?.code;
  if (typeof status === 'number' && status >= 400 && status < 500) {
    return true;
  }
  const msg = typeof errObj?.message === 'string' ? errObj.message : '';
  return /\b(400|401|403|404)\b|PERMISSION_DENIED|API_KEY_INVALID|INVALID_ARGUMENT/i.test(msg);
}

interface DialogueLineInput {
  speaker?: 'female' | 'male';
  cn?: string;
}

async function generateWithRetry<T>(task: () => Promise<T>, maxAttempts = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    try {
      return await task();
    } catch (err) {
      lastError = err;
      // Never immediately retry 429 quota limits or 4xx client errors
      if (isNonRetryableClientError(err) || attempt >= maxAttempts) {
        break;
      }
      await new Promise((resolve) => setTimeout(resolve, 250 * attempt));
    }
  }
  throw lastError;
}

function extractAudioBase64(response: {
  candidates?: Array<{
    content?: {
      parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }>;
    };
  }>;
}): string | undefined {
  const parts = response.candidates?.[0]?.content?.parts ?? [];
  for (const part of parts) {
    if (part.inlineData?.data) {
      return part.inlineData.data;
    }
  }
  return undefined;
}

async function runDeduplicatedTts(
  cacheKey: string,
  fetcher: () => Promise<Buffer | null>
): Promise<Buffer | null> {
  const existing = inFlightTts.get(cacheKey);
  if (existing) return existing;

  const task = fetcher().finally(() => {
    inFlightTts.delete(cacheKey);
  });
  inFlightTts.set(cacheKey, task);
  return task;
}

async function startServer(): Promise<void> {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '256kb' }));

  app.get('/api/tts/status', (_req, res) => {
    res.json({
      available: Boolean(ttsAi),
      model: 'gemini-3.8-flash-lite-tts',
      dialogueModel: 'gemini-3.8-flash-tts',
      cooldownSeconds: getRemainingCooldownSeconds('gemini-3.8-flash-lite-tts'),
    });
  });

  app.post('/api/tts', async (req, res) => {
    if (!ttsAi) {
      res.status(503).json({
        error: 'GEMINI_API_KEY_MISSING',
        message: 'Gemini TTS requires GEMINI_API_KEY on the server.',
      });
      return;
    }

    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    if (!rawText) {
      res.status(400).json({ error: 'TEXT_REQUIRED', message: 'Text is required.' });
      return;
    }
    if (rawText.length > 1500) {
      res.status(400).json({ error: 'TEXT_TOO_LONG', message: 'Text exceeds 1500 characters.' });
      return;
    }

    const voiceName = sanitizeVoice(req.body?.voiceName);
    const style =
      typeof req.body?.style === 'string' && req.body.style.trim().length > 0
        ? req.body.style.trim().slice(0, 200)
        : 'Warm, expressive native Mandarin Chinese (zh-CN) speaker. Read the exact Chinese text naturally with crisp tones and human cadence.';

    const cacheKey = `single:${voiceName}:${style}:${rawText}`;
    const cached = getCachedAudio(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(cached);
      return;
    }

    const targetModel = 'gemini-3.8-flash-lite-tts';
    const cooldownSeconds = getRemainingCooldownSeconds(targetModel);
    if (cooldownSeconds > 0) {
      res.setHeader('Retry-After', String(cooldownSeconds));
      res.status(429).json({
        error: 'RATE_LIMITED',
        retryAfterSeconds: cooldownSeconds,
        message: `Gemini TTS free-tier rate limit active. Retrying in ${cooldownSeconds}s.`,
      });
      return;
    }

    try {
      const wavBuffer = await runDeduplicatedTts(cacheKey, async () => {
        const response = await generateWithRetry(() =>
          ttsAi.models.generateContent({
            model: targetModel,
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: rawText,
                    speechMetadata: {
                      style,
                    },
                  },
                ],
              },
            ],
            config: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName },
                },
              },
            },
          })
        );

        const base64Audio = extractAudioBase64(response);
        if (!base64Audio) return null;

        const buf = Buffer.from(base64Audio, 'base64');
        setCachedAudio(cacheKey, buf);
        return buf;
      });

      if (!wavBuffer) {
        res.status(502).json({
          error: 'EMPTY_AUDIO',
          message: 'Gemini TTS returned no audio payload.',
        });
        return;
      }

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(wavBuffer);
    } catch (error) {
      const rateInfo = extractRateLimitInfo(error);
      if (rateInfo.isRateLimited) {
        modelCooldownUntil.set(targetModel, Date.now() + rateInfo.retryAfterSeconds * 1000);
        console.warn(`[TTS Rate Limit] ${targetModel} cooldown ${rateInfo.retryAfterSeconds}s`);
        res.setHeader('Retry-After', String(rateInfo.retryAfterSeconds));
        res.status(429).json({
          error: 'RATE_LIMITED',
          retryAfterSeconds: rateInfo.retryAfterSeconds,
          message: `Gemini TTS free-tier rate limit reached. Retrying in ${rateInfo.retryAfterSeconds}s.`,
        });
        return;
      }

      const message = error instanceof Error ? error.message : 'TTS generation failed';
      console.warn('[TTS Warning]', message);
      res.status(502).json({ error: 'TTS_FAILED', message });
    }
  });

  app.post('/api/tts/dialogue', async (req, res) => {
    if (!ttsAi) {
      res.status(503).json({
        error: 'GEMINI_API_KEY_MISSING',
        message: 'Gemini TTS requires GEMINI_API_KEY on the server.',
      });
      return;
    }

    const rawLines = Array.isArray(req.body?.lines) ? (req.body.lines as DialogueLineInput[]) : [];
    const lines = rawLines
      .map((line) => ({
        speaker: line.speaker === 'male' ? 'male' : 'female',
        cn: typeof line.cn === 'string' ? line.cn.trim() : '',
      }))
      .filter((line) => line.cn.length > 0);

    if (lines.length === 0) {
      res.status(400).json({ error: 'LINES_REQUIRED', message: 'Dialogue lines are required.' });
      return;
    }

    const femaleVoice = sanitizeVoice(req.body?.femaleVoice ?? 'Kore');
    const maleVoice = sanitizeVoice(req.body?.maleVoice ?? 'Puck');
    const styleHint =
      typeof req.body?.style === 'string' && req.body.style.trim().length > 0
        ? req.body.style.trim().slice(0, 180)
        : 'Natural, clear Mandarin conversation with standard tones.';

    const uniqueSpeakers = new Set(lines.map((l) => l.speaker));
    const targetModel =
      uniqueSpeakers.size <= 1 ? 'gemini-3.8-flash-lite-tts' : 'gemini-3.8-flash-tts';

    const cacheKey = `dlg:${femaleVoice}:${maleVoice}:${styleHint}:${lines
      .map((l) => `${l.speaker}:${l.cn}`)
      .join('|')}`;
    const cached = getCachedAudio(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(cached);
      return;
    }

    const cooldownSeconds = getRemainingCooldownSeconds(targetModel);
    if (cooldownSeconds > 0) {
      res.setHeader('Retry-After', String(cooldownSeconds));
      res.status(429).json({
        error: 'RATE_LIMITED',
        retryAfterSeconds: cooldownSeconds,
        message: `Gemini TTS free-tier rate limit active. Retrying in ${cooldownSeconds}s.`,
      });
      return;
    }

    try {
      const wavBuffer = await runDeduplicatedTts(cacheKey, async () => {
        let response;
        if (uniqueSpeakers.size <= 1) {
          const onlySpeaker = lines[0].speaker;
          const combinedText = lines.map((l) => l.cn).join(' ');
          response = await generateWithRetry(() =>
            ttsAi.models.generateContent({
              model: targetModel,
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: combinedText,
                      speechMetadata: {
                        style: styleHint,
                      },
                    },
                  ],
                },
              ],
              config: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: {
                      voiceName: onlySpeaker === 'male' ? maleVoice : femaleVoice,
                    },
                  },
                },
              },
            })
          );
        } else {
          const parts = lines.map((line) => {
            const speakerLabel = line.speaker === 'male' ? 'Chen' : 'Lin';
            return {
              text: `${speakerLabel}: ${line.cn}`,
              speechMetadata: {
                speaker: speakerLabel,
                style:
                  line.speaker === 'male'
                    ? `Warm, articulate male Mandarin Chinese speaker. ${styleHint}`
                    : `Warm, clear female Mandarin Chinese speaker. ${styleHint}`,
              },
            };
          });

          response = await generateWithRetry(() =>
            ttsAi.models.generateContent({
              model: targetModel,
              contents: [{ role: 'user', parts }],
              config: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  multiSpeakerVoiceConfig: {
                    speakerVoiceConfigs: [
                      {
                        speaker: 'Lin',
                        voiceConfig: {
                          prebuiltVoiceConfig: { voiceName: femaleVoice },
                        },
                      },
                      {
                        speaker: 'Chen',
                        voiceConfig: {
                          prebuiltVoiceConfig: { voiceName: maleVoice },
                        },
                      },
                    ],
                  },
                },
              },
            })
          );
        }

        const base64Audio = extractAudioBase64(response);
        if (!base64Audio) return null;

        const buf = Buffer.from(base64Audio, 'base64');
        setCachedAudio(cacheKey, buf);
        return buf;
      });

      if (!wavBuffer) {
        res.status(502).json({
          error: 'EMPTY_AUDIO',
          message: 'Gemini TTS returned no dialogue audio payload.',
        });
        return;
      }

      res.setHeader('Content-Type', 'audio/wav');
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(wavBuffer);
    } catch (error) {
      const rateInfo = extractRateLimitInfo(error);
      if (rateInfo.isRateLimited) {
        modelCooldownUntil.set(targetModel, Date.now() + rateInfo.retryAfterSeconds * 1000);
        console.warn(`[Dialogue TTS Rate Limit] ${targetModel} cooldown ${rateInfo.retryAfterSeconds}s`);
        res.setHeader('Retry-After', String(rateInfo.retryAfterSeconds));
        res.status(429).json({
          error: 'RATE_LIMITED',
          retryAfterSeconds: rateInfo.retryAfterSeconds,
          message: `Gemini TTS free-tier rate limit reached. Retrying in ${rateInfo.retryAfterSeconds}s.`,
        });
        return;
      }

      const message = error instanceof Error ? error.message : 'Dialogue TTS generation failed';
      console.warn('[Dialogue TTS Warning]', message);
      res.status(502).json({ error: 'TTS_FAILED', message });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Study Hub server running at http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
