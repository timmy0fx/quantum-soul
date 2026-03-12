'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useAudio } from '@/context/AudioContext';

const fmt = (s: number) => {
  if (!s || !isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};

export default function GlobalPlayer() {
  const {
    analyserNode,
    isPlaying,
    togglePlay,
    currentTrack,
    volume,
    setVolume,
    currentTime,
    duration,
    seek,
    playNext,
    playPrev
  } = useAudio();

  const [expanded, setExpanded] = useState(true);
  const vizRef = useRef<HTMLCanvasElement>(null);

  /* ── Mini visualizer in the player bar ── */
  useEffect(() => {
    if (!vizRef.current) return;
    const canvas = vizRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      if (analyserNode && isPlaying) {
        const freq = new Uint8Array(analyserNode.frequencyBinCount);
        analyserNode.getByteFrequencyData(freq);
        const bars = 40;
        const bw = W / bars;
        for (let i = 0; i < bars; i++) {
          const v = (freq[i * 4] / 255) * H;
          const g = ctx.createLinearGradient(0, H, 0, H - v);
          g.addColorStop(0, '#00ffe7');
          g.addColorStop(1, '#9b00ff');
          ctx.fillStyle = g;
          ctx.fillRect(i * bw, H - v, bw - 1, v);
        }
      } else {
        ctx.strokeStyle = 'rgba(0,255,231,0.15)';
        ctx.beginPath();
        for (let i = 0; i < canvas.width; i++) {
          ctx.lineTo(i, H / 2 + Math.sin(i * 0.05 + Date.now() * 0.003) * 4);
        }
        ctx.stroke();
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [analyserNode, isPlaying]);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    seek(((e.clientX - r.left) / r.width) * duration);
  };

  if (!currentTrack) return null;

  const pct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      id="global-player"
      className={`fixed bottom-0 left-0 right-0 z-[900] bg-bg-deep/97 backdrop-blur-3xl border-t border-border-custom p-[12px_30px] flex items-center gap-5 transition-transform duration-300 ${!expanded ? 'translate-y-[calc(100%-40px)]' : 'translate-y-0'}`}
    >
      <button
        className="player-toggle absolute top-[-18px] right-5 bg-bg-mid border border-border-custom border-b-0 p-[4px_12px] rounded-t font-code text-[0.55rem] tracking-[0.1em] text-tq cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? '▾ PLAYER' : '▴ PLAYER'}
      </button>

      {/* Art placeholder */}
      <div className="w-12 h-12 rounded-md flex items-center justify-center shrink-0 border border-border-custom bg-black/40 overflow-hidden">
        <span className="text-xl">{isPlaying ? '🎵' : '💿'}</span>
      </div>

      {/* Track info */}
      <div className="flex-[0_0_180px] min-w-0">
        <div className="font-display text-[0.7rem] font-semibold text-white tracking-[0.05em] truncate">
          {currentTrack.title}
        </div>
        <div className="text-[0.7rem] text-text-dim truncate">Toêmaæz</div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button onClick={playPrev} className="bg-none border-none text-text-dim cursor-pointer text-lg transition-all hover:text-tq hover:scale-110 p-1.5" title="Previous">⏮</button>
        <button
          className="w-10 h-10 rounded-full border-[1.5px] border-tq text-tq text-xl flex items-center justify-center transition-all hover:bg-tq/10 hover:shadow-[0_0_20px_var(--tq-glow)] p-1.5"
          onClick={togglePlay}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button onClick={playNext} className="bg-none border-none text-text-dim cursor-pointer text-lg transition-all hover:text-tq hover:scale-110 p-1.5" title="Next">⏭</button>
      </div>

      {/* Timeline */}
      <div className="flex-1 min-w-[100px]">
        <div className="w-full h-1 bg-white/10 rounded-[2px] cursor-pointer relative" onClick={handleSeek}>
          <div
            className="h-full bg-gradient-to-r from-tq to-mg rounded-[2px] shadow-[0_0_8px_var(--tq-glow)] transition-[width] duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between font-code text-[0.58rem] text-text-dim mt-1">
          <span>{fmt(currentTime)}</span>
          <span>{fmt(duration)}</span>
        </div>
      </div>

      {/* Mini viz */}
      <canvas ref={vizRef} width={140} height={36} className="shrink-0 hidden md:block" />

      {/* Volume */}
      <div className="hidden md:flex items-center gap-2 text-[0.85rem] text-text-dim">
        <span>{volume === 0 ? '🔇' : '🔊'}</span>
        <input
          type="range" min="0" max="1" step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="vol-slider appearance-none w-[70px] h-[3px] rounded-[2px] bg-white/15 outline-none cursor-pointer"
        />
      </div>

      <style jsx>{`
        .vol-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 10px; height: 10px; border-radius: 50%; background: var(--tq); cursor: pointer; box-shadow: 0 0 6px var(--tq-glow); }
      `}</style>
    </div>
  );
}
