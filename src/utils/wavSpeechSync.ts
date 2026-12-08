export interface WavSpeechProfile {
  /** Normalized cumulative speech progress curve (128 samples over [0, dataDurationSec]) */
  lut: Float32Array;
  /** True PCM audio duration in seconds from the RIFF data chunk */
  dataDurationSec: number;
}

const LUT_SIZE = 128;

/**
 * Inspects a PCM WAV Blob returned by Gemini TTS to build a cumulative
 * voiced-energy progress lookup table. This aligns character highlighting
 * precisely with when speech actually starts, pauses at commas, and finishes,
 * ignoring leading/trailing silence and trailing C2PA/IPTC metadata chunks.
 */
export async function analyzeWavSpeechProfile(blob: Blob): Promise<WavSpeechProfile | null> {
  try {
    const buffer = await blob.arrayBuffer();
    if (buffer.byteLength < 44) return null;

    const view = new DataView(buffer);
    const riff = String.fromCharCode(
      view.getUint8(0),
      view.getUint8(1),
      view.getUint8(2),
      view.getUint8(3)
    );
    const wave = String.fromCharCode(
      view.getUint8(8),
      view.getUint8(9),
      view.getUint8(10),
      view.getUint8(11)
    );
    if (riff !== 'RIFF' || wave !== 'WAVE') return null;

    let offset = 12;
    let audioFormat = 1;
    let channels = 1;
    let sampleRate = 24000;
    let bitsPerSample = 16;
    let dataOffset = -1;
    let dataSize = 0;

    while (offset + 8 <= buffer.byteLength) {
      const id = String.fromCharCode(
        view.getUint8(offset),
        view.getUint8(offset + 1),
        view.getUint8(offset + 2),
        view.getUint8(offset + 3)
      );
      const chunkSize = view.getUint32(offset + 4, true);
      const chunkBody = offset + 8;

      if (id === 'fmt ' && chunkBody + 16 <= buffer.byteLength) {
        audioFormat = view.getUint16(chunkBody, true);
        channels = view.getUint16(chunkBody + 2, true);
        sampleRate = view.getUint32(chunkBody + 4, true);
        bitsPerSample = view.getUint16(chunkBody + 14, true);
      } else if (id === 'data') {
        dataOffset = chunkBody;
        dataSize = Math.min(chunkSize, Math.max(0, buffer.byteLength - chunkBody));
        break;
      }

      offset = chunkBody + chunkSize + (chunkSize % 2);
    }

    if (
      dataOffset < 0 ||
      dataSize < 64 ||
      audioFormat !== 1 ||
      bitsPerSample !== 16 ||
      channels < 1 ||
      sampleRate <= 0
    ) {
      return null;
    }

    const bytesPerSampleFrame = 2 * channels;
    const totalSampleFrames = Math.floor(dataSize / bytesPerSampleFrame);
    const dataDurationSec = totalSampleFrames / sampleRate;
    if (!Number.isFinite(dataDurationSec) || dataDurationSec <= 0.05) return null;

    // Measure RMS energy across ~20ms windows
    const winFrames = Math.max(120, Math.floor(sampleRate * 0.02));
    const numWindows = Math.max(1, Math.ceil(totalSampleFrames / winFrames));
    const rmsArr = new Float32Array(numWindows);
    let peakRms = 0;

    for (let w = 0; w < numWindows; w += 1) {
      const startFrame = w * winFrames;
      const endFrame = Math.min(totalSampleFrames, startFrame + winFrames);
      const count = endFrame - startFrame;
      if (count <= 0) continue;

      let sumSq = 0;
      for (let f = startFrame; f < endFrame; f += 1) {
        const bytePos = dataOffset + f * bytesPerSampleFrame;
        const sample = view.getInt16(bytePos, true) / 32768;
        sumSq += sample * sample;
      }
      const rms = Math.sqrt(sumSq / count);
      rmsArr[w] = rms;
      if (rms > peakRms) peakRms = rms;
    }

    if (peakRms < 0.008) return null;

    const threshold = Math.max(0.01, peakRms * 0.085);
    let firstActive = -1;
    let lastActive = -1;
    let activeWeightSum = 0;
    let activeCount = 0;

    for (let w = 0; w < numWindows; w += 1) {
      if (rmsArr[w] > threshold) {
        if (firstActive === -1) firstActive = w;
        lastActive = w;
        activeWeightSum += Math.pow(rmsArr[w], 0.45);
        activeCount += 1;
      }
    }

    if (firstActive === -1 || lastActive === -1 || activeCount === 0) return null;

    // Slight padding so onset/release feel natural
    firstActive = Math.max(0, firstActive - 1);
    lastActive = Math.min(numWindows - 1, lastActive + 1);

    const avgActiveWeight = activeWeightSum / activeCount;
    const pauseFloor = avgActiveWeight * 0.05;

    const cumWeights = new Float32Array(numWindows);
    let acc = 0;
    for (let w = 0; w < numWindows; w += 1) {
      if (w < firstActive || w > lastActive) {
        cumWeights[w] = acc;
        continue;
      }
      const weight = rmsArr[w] > threshold ? Math.pow(rmsArr[w], 0.45) : pauseFloor;
      acc += weight;
      cumWeights[w] = acc;
    }

    const totalAcc = acc || 1;
    const lut = new Float32Array(LUT_SIZE);
    for (let i = 0; i < LUT_SIZE; i += 1) {
      const ratio = i / (LUT_SIZE - 1);
      const exactWin = ratio * (numWindows - 1);
      const lo = Math.floor(exactWin);
      const hi = Math.min(numWindows - 1, lo + 1);
      const frac = exactWin - lo;
      const val = cumWeights[lo] * (1 - frac) + cumWeights[hi] * frac;
      lut[i] = Math.max(0, Math.min(1, val / totalAcc));
    }

    return { lut, dataDurationSec };
  } catch {
    return null;
  }
}

export function sampleWavSpeechProgress(
  profile: WavSpeechProfile | undefined,
  currentTimeSec: number,
  fallbackDurationSec: number
): number {
  const duration = profile?.dataDurationSec || fallbackDurationSec;
  if (!Number.isFinite(duration) || duration <= 0) return 0;

  const rawRatio = Math.max(0, Math.min(1, currentTimeSec / duration));
  if (!profile) {
    return Math.min(1, rawRatio / 0.94);
  }

  const pos = rawRatio * (LUT_SIZE - 1);
  const lo = Math.floor(pos);
  const hi = Math.min(LUT_SIZE - 1, lo + 1);
  const frac = pos - lo;
  return profile.lut[lo] * (1 - frac) + profile.lut[hi] * frac;
}

/**
 * Picks the most natural-sounding Mandarin voice available in the user's browser
 * when server-side Gemini TTS is unavailable (e.g. static GitHub Pages build).
 */
export function pickBestZhBrowserVoice(
  voices: SpeechSynthesisVoice[],
  preferMale = false
): SpeechSynthesisVoice | undefined {
  const zhVoices = voices.filter((v) => {
    const lang = v.lang.toLowerCase();
    return lang.includes('zh-cn') || lang.includes('cmn') || lang.startsWith('zh');
  });
  if (zhVoices.length === 0) return undefined;

  const scoreVoice = (v: SpeechSynthesisVoice): number => {
    const name = v.name.toLowerCase();
    const lang = v.lang.toLowerCase();
    let score = 0;
    if (lang.includes('zh-cn') || lang.includes('cmn')) score += 20;
    if (name.includes('natural') || name.includes('online')) score += 60;
    if (name.includes('google') && (name.includes('普通话') || name.includes('zh-cn'))) score += 50;
    if (name.includes('xiaoxiao') || name.includes('yunxi') || name.includes('xiaoyi')) score += 45;
    if (name.includes('tingting') || name.includes('ting-ting') || name.includes('meijia')) score += 35;
    if (name.includes('espeak')) score -= 40;
    if (preferMale && (name.includes('yunxi') || name.includes('yunjian') || name.includes('kangkang'))) {
      score += 25;
    }
    if (!preferMale && (name.includes('xiaoxiao') || name.includes('xiaoyi') || name.includes('ting'))) {
      score += 15;
    }
    return score;
  };

  return [...zhVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0];
}
