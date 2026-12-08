import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Local "Blue and White Porcelain (青花瓷)" Instrumental Background Music Player
 * with real-time Web Audio API acoustic mastering for a soft, warm, non-fatiguing
 * study atmosphere and smooth automatic ducking during Mandarin speech.
 */

const BGM_TRACK_SRC = `${import.meta.env.BASE_URL}assets/aistudio/blue-and-white-porcelain-instrumental-128-ytshorts.savetube.me_6c944363.mp3`;

const MASTER_TARGET_GAIN = 0.36;
const DUCKED_GAIN = 0.06;

interface AudioChainRefs {
  ctx: AudioContext;
  source: MediaElementAudioSourceNode;
  master: GainNode;
}

export function useChineseBgm(isVoiceDucking = false) {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const chainRef = useRef<AudioChainRefs | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const isPlayingRef = useRef<boolean>(false);
  const duckingRef = useRef<boolean>(isVoiceDucking);
  duckingRef.current = isVoiceDucking;

  const clearPauseTimer = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }, []);

  const ensureAudioElement = useCallback((): HTMLAudioElement | null => {
    if (typeof window === 'undefined') return null;
    if (!audioRef.current) {
      const audio = new Audio(BGM_TRACK_SRC);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 1;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const ensureMasteringChain = useCallback((): AudioChainRefs | null => {
    const audio = ensureAudioElement();
    if (!audio || typeof window === 'undefined') return null;

    if (chainRef.current) {
      return chainRef.current;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(audio);

      // 1. Sub-bass clean-up so low end stays light and uncluttered
      const subClean = ctx.createBiquadFilter();
      subClean.type = 'highpass';
      subClean.frequency.setValueAtTime(55, ctx.currentTime);
      subClean.Q.setValueAtTime(0.7, ctx.currentTime);

      // 2. Warm low-shelf body for guzheng, piano & strings
      const warmth = ctx.createBiquadFilter();
      warmth.type = 'lowshelf';
      warmth.frequency.setValueAtTime(210, ctx.currentTime);
      warmth.gain.setValueAtTime(2.8, ctx.currentTime);

      // 3. Soften upper-mid presence / snare snap so ears stay relaxed
      const silkMidDip = ctx.createBiquadFilter();
      silkMidDip.type = 'peaking';
      silkMidDip.frequency.setValueAtTime(2900, ctx.currentTime);
      silkMidDip.Q.setValueAtTime(1.0, ctx.currentTime);
      silkMidDip.gain.setValueAtTime(-4.0, ctx.currentTime);

      // 4. Gentle high-shelf air roll-off to tame bright cymbals & MP3 sizzle
      const velvetHighShelf = ctx.createBiquadFilter();
      velvetHighShelf.type = 'highshelf';
      velvetHighShelf.frequency.setValueAtTime(5800, ctx.currentTime);
      velvetHighShelf.gain.setValueAtTime(-5.5, ctx.currentTime);

      // 5. Smooth analog-style low-pass for silky, soothing tone
      const warmLowpass = ctx.createBiquadFilter();
      warmLowpass.type = 'lowpass';
      warmLowpass.frequency.setValueAtTime(9500, ctx.currentTime);
      warmLowpass.Q.setValueAtTime(0.65, ctx.currentTime);

      // 6. Gentle glue compressor to balance quiet intro & fuller chorus swells
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-22, ctx.currentTime);
      compressor.knee.setValueAtTime(26, ctx.currentTime);
      compressor.ratio.setValueAtTime(2.6, ctx.currentTime);
      compressor.attack.setValueAtTime(0.025, ctx.currentTime);
      compressor.release.setValueAtTime(0.38, ctx.currentTime);

      // 7. Dry path + subtle warm courtyard stereo micro-ambience
      const dryGain = ctx.createGain();
      dryGain.gain.setValueAtTime(0.94, ctx.currentTime);

      const ambienceLpf = ctx.createBiquadFilter();
      ambienceLpf.type = 'lowpass';
      ambienceLpf.frequency.setValueAtTime(1400, ctx.currentTime);

      const delayL = ctx.createDelay(0.5);
      delayL.delayTime.setValueAtTime(0.038, ctx.currentTime);
      const delayR = ctx.createDelay(0.5);
      delayR.delayTime.setValueAtTime(0.061, ctx.currentTime);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.11, ctx.currentTime);

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);

      source.connect(subClean);
      subClean.connect(warmth);
      warmth.connect(silkMidDip);
      silkMidDip.connect(velvetHighShelf);
      velvetHighShelf.connect(warmLowpass);
      warmLowpass.connect(compressor);

      compressor.connect(dryGain);
      dryGain.connect(master);

      compressor.connect(ambienceLpf);
      ambienceLpf.connect(delayL);
      ambienceLpf.connect(delayR);
      delayL.connect(wetGain);
      delayR.connect(wetGain);
      wetGain.connect(master);

      master.connect(ctx.destination);

      chainRef.current = { ctx, source, master };
      return chainRef.current;
    } catch {
      return null;
    }
  }, [ensureAudioElement]);

  const startBgm = useCallback(async () => {
    const audio = ensureAudioElement();
    if (!audio) return;

    clearPauseTimer();
    const chain = ensureMasteringChain();

    if (chain) {
      if (chain.ctx.state === 'suspended') {
        await chain.ctx.resume();
      }
      const now = chain.ctx.currentTime;
      const target = duckingRef.current ? DUCKED_GAIN : MASTER_TARGET_GAIN;
      chain.master.gain.cancelScheduledValues(now);
      chain.master.gain.setValueAtTime(Math.max(0.0001, chain.master.gain.value), now);
      chain.master.gain.linearRampToValueAtTime(target, now + 0.85);
    } else {
      audio.volume = duckingRef.current ? DUCKED_GAIN : MASTER_TARGET_GAIN;
    }

    isPlayingRef.current = true;
    setIsPlaying(true);

    try {
      await audio.play();
    } catch {
      isPlayingRef.current = false;
      setIsPlaying(false);
    }
  }, [clearPauseTimer, ensureAudioElement, ensureMasteringChain]);

  const stopBgm = useCallback(() => {
    clearPauseTimer();
    isPlayingRef.current = false;
    setIsPlaying(false);

    const audio = audioRef.current;
    const chain = chainRef.current;

    if (chain) {
      const now = chain.ctx.currentTime;
      chain.master.gain.cancelScheduledValues(now);
      chain.master.gain.setValueAtTime(Math.max(0.0001, chain.master.gain.value), now);
      chain.master.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      pauseTimerRef.current = window.setTimeout(() => {
        if (!isPlayingRef.current && audio) {
          audio.pause();
        }
      }, 460);
    } else if (audio) {
      audio.pause();
    }
  }, [clearPauseTimer]);

  const toggleBgm = useCallback(() => {
    if (isPlayingRef.current) {
      stopBgm();
    } else {
      void startBgm();
    }
  }, [startBgm, stopBgm]);

  // Smoothly duck BGM volume whenever Mandarin TTS or Mock AI voice plays
  useEffect(() => {
    if (!isPlayingRef.current) return;
    const chain = chainRef.current;
    const target = isVoiceDucking ? DUCKED_GAIN : MASTER_TARGET_GAIN;

    if (chain) {
      const now = chain.ctx.currentTime;
      chain.master.gain.cancelScheduledValues(now);
      chain.master.gain.setValueAtTime(Math.max(0.0001, chain.master.gain.value), now);
      chain.master.gain.linearRampToValueAtTime(target, now + 0.3);
    } else if (audioRef.current) {
      audioRef.current.volume = target;
    }
  }, [isVoiceDucking]);

  useEffect(() => {
    return () => {
      clearPauseTimer();
      isPlayingRef.current = false;
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
      if (chainRef.current) {
        void chainRef.current.ctx.close();
        chainRef.current = null;
      }
    };
  }, [clearPauseTimer]);

  return {
    isPlaying,
    toggleBgm,
    startBgm,
    stopBgm,
  };
}
