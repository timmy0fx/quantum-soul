'use client';

import React, { useEffect, useRef } from 'react';
import { useAudio } from '@/context/AudioContext';

interface TrackCardProps {
  title: string;
  audio_url: string;
  genre?: string;
  bpm?: number;
  number: string;
  artist?: string;
}

export default function TrackCard({ title, audio_url, genre, bpm, number, artist = 'Toêmaæz' }: TrackCardProps) {
  const { isPlaying, currentTrack, playTrack, togglePlay, analyserNode } = useAudio();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isCurrent = currentTrack?.audio_url === audio_url;
  const isActuallyPlaying = isCurrent && isPlaying;

  useEffect(() => {
    if (!canvasRef.current || !isActuallyPlaying || !analyserNode) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const draw = () => {
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);
      
      const freq = new Uint8Array(analyserNode.frequencyBinCount);
      analyserNode.getByteFrequencyData(freq);

      ctx.fillStyle = 'rgba(0, 255, 231, 0.3)';
      const barWidth = W / 30;
      for (let i = 0; i < 30; i++) {
        const v = (freq[i * 8] / 255) * H;
        ctx.fillRect(i * barWidth, H - v, barWidth - 1, v);
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [isActuallyPlaying, analyserNode]);

  return (
    <div className="track-card card p-0 overflow-hidden relative group">
      <div className="track-thumb-wrap relative w-full aspect-video overflow-hidden bg-black cursor-pointer" onClick={() => isCurrent ? togglePlay() : playTrack(audio_url, title)}>
        <canvas ref={canvasRef} className="track-thumb-canvas w-full h-full absolute inset-0"></canvas>
        <div className="track-thumb-overlay absolute inset-0 bg-gradient-to-b from-black/10 to-black/60 flex flex-col items-end justify-start p-2.5 z-[2]">
          <div className="track-bpm-badge bg-black/70 border border-border-custom p-[3px_8px] rounded-[3px] font-code text-[0.6rem] text-tq tracking-[0.1em]">{bpm || '--'} BPM</div>
        </div>
        <div className="track-thumb-play absolute bottom-2.5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full border-2 border-tq/70 bg-black/50 flex items-center justify-center text-tq opacity-0 transition-all duration-250 z-[3] group-hover:opacity-100 group-hover:shadow-[0_0_20px_var(--tq-glow)]">
          {isActuallyPlaying ? '⏸' : '▶'}
        </div>
        <div className="track-thumb-genre absolute bottom-2.5 left-2.5 bg-cv/25 border border-cv/40 p-[3px_8px] rounded-[3px] font-code text-[0.58rem] text-[#cc88ff] tracking-[0.1em] z-[3]">
          {genre || 'Transmission'}
        </div>
        <div className="track-thumb-number absolute top-2.5 left-2.5 font-display text-[0.75rem] font-black text-white/25 tracking-[0.05em] z-[3]">
          {number}
        </div>
      </div>
      
      <div className="track-body p-4 flex flex-col justify-between grow bg-bg-mid">
        <div>
          <div className="track-title font-display text-[0.95rem] font-bold text-white tracking-[0.05em] mb-1 truncate" title={title}>{title}</div>
          <div className="track-meta text-[0.75rem] text-text-dim flex justify-between items-center mb-4">
            <span className="truncate pr-2">{artist}</span>
            <span className="shrink-0 text-[0.65rem] uppercase tracking-wider bg-white/5 px-2 py-0.5 rounded">Digital</span>
          </div>
        </div>
        <div className="track-actions flex items-center justify-between">
          <button 
            className={`track-play-btn w-10 h-10 rounded-full border-[1.5px] cursor-pointer flex items-center justify-center text-[0.8rem] transition-all shrink-0 ${isActuallyPlaying ? 'bg-tq border-tq text-black animate-[playPulse_1.5s_ease-in-out_infinite]' : 'bg-transparent border-tq text-tq hover:bg-tq hover:text-black hover:shadow-[0_0_20px_var(--tq-glow)]'}`}
            onClick={() => isCurrent ? togglePlay() : playTrack(audio_url, title)}
          >
            {isActuallyPlaying ? '⏸' : '▶'}
          </button>
          <div className="track-platform-links flex gap-2">
            {['☁', '▶', '♫'].map((icon, i) => (
              <a key={i} href="#" className="plat-link w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-text-dim text-[0.7rem] transition-all hover:bg-tq/15 hover:border-tq hover:text-tq">
                {icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        @keyframes playPulse { 0%,100%{box-shadow:0 0 0 0 var(--tq-glow)}50%{box-shadow:0 0 0 8px transparent} }
      `}</style>
    </div>
  );
}
