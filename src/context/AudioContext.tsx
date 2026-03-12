'use client';

import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

/* ──── Types ──── */
export interface Track {
  title: string;
  audio_url: string;
  artist?: string;
  genre?: string;
  bpm?: number;
}

interface AudioContextType {
  audioCtx: AudioContext | null;
  analyserNode: AnalyserNode | null;
  isPlaying: boolean;
  togglePlay: () => void;
  playTrack: (audio_url: string, title: string) => void;
  currentTrack: Track | null;
  volume: number;
  setVolume: (v: number) => void;
  currentTime: number;
  duration: number;
  seek: (time: number) => void;
  playlist: Track[];
  setPlaylist: (t: Track[]) => void;
  playNext: () => void;
  playPrev: () => void;
}

const Ctx = createContext<AudioContextType | null>(null);

export const useAudio = () => {
  const context = useContext(Ctx);
  if (!context) throw new Error('useAudio must be used within AudioProvider');
  return context;
};

/* ──── Provider ──── */
export const AudioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  /* --- Refs (persist across renders, never cause re-render) --- */
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<MediaElementAudioSourceNode | null>(null);

  /* --- State (causes re-render when changed) --- */
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playlist, setPlaylist] = useState<Track[]>([]);

  // Expose refs as state only for consumers that need to read them
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const [analyserNode, setAnalyserNode] = useState<AnalyserNode | null>(null);

  /* --- Create the <audio> element once --- */
  useEffect(() => {
    const audio = new Audio();
    audio.crossOrigin = 'anonymous';
    audio.preload = 'auto';
    audioElRef.current = audio;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => setDuration(audio.duration);
    const onEnd = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('ended', onEnd);

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('ended', onEnd);
    };
  }, []);

  /* --- Synchronous init (returns ctx + analyser immediately) --- */
  const ensureAudioCtx = useCallback(() => {
    if (ctxRef.current && analyserRef.current) {
      // Resume if suspended (autoplay policy)
      if (ctxRef.current.state === 'suspended') ctxRef.current.resume();
      return { ctx: ctxRef.current, analyser: analyserRef.current };
    }

    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.65;

    // Wire: audio element → analyser → destination
    if (audioElRef.current && !sourceRef.current) {
      const source = ctx.createMediaElementSource(audioElRef.current);
      source.connect(analyser);
      analyser.connect(ctx.destination);
      sourceRef.current = source;
    }

    // Store in refs (synchronous, available immediately)
    ctxRef.current = ctx;
    analyserRef.current = analyser;

    // Also push to state so consuming components re-render
    setAudioCtx(ctx);
    setAnalyserNode(analyser);

    return { ctx, analyser };
  }, []);

  /* ─── Playback controls ─── */
  const togglePlay = useCallback(() => {
    const audio = audioElRef.current;
    if (!audio) return;

    ensureAudioCtx();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(console.error);
    }
  }, [isPlaying, ensureAudioCtx]);

  const playTrack = useCallback((audio_url: string, title: string) => {
    const audio = audioElRef.current;
    if (!audio) return;

    ensureAudioCtx();

    audio.src = audio_url;
    audio.play().then(() => {
      setIsPlaying(true);
      setCurrentTrack({ title, audio_url });
    }).catch(console.error);
  }, [ensureAudioCtx]);

  const seek = useCallback((time: number) => {
    if (audioElRef.current) audioElRef.current.currentTime = time;
  }, []);

  /* ─── Next / Prev ─── */
  const playNext = useCallback(() => {
    if (playlist.length === 0 || !currentTrack) return;
    const idx = playlist.findIndex(t => t.audio_url === currentTrack.audio_url);
    const next = playlist[(idx + 1) % playlist.length];
    playTrack(next.audio_url, next.title);
  }, [playlist, currentTrack, playTrack]);

  const playPrev = useCallback(() => {
    if (playlist.length === 0 || !currentTrack) return;
    const idx = playlist.findIndex(t => t.audio_url === currentTrack.audio_url);
    const prev = playlist[(idx - 1 + playlist.length) % playlist.length];
    playTrack(prev.audio_url, prev.title);
  }, [playlist, currentTrack, playTrack]);

  /* --- Volume sync --- */
  useEffect(() => {
    if (audioElRef.current) audioElRef.current.volume = volume;
  }, [volume]);

  return (
    <Ctx.Provider value={{
      audioCtx,
      analyserNode,
      isPlaying,
      togglePlay,
      playTrack,
      currentTrack,
      volume,
      setVolume,
      currentTime,
      duration,
      seek,
      playlist,
      setPlaylist,
      playNext,
      playPrev
    }}>
      {children}
    </Ctx.Provider>
  );
};
