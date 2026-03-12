'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useAudio } from '@/context/AudioContext';

export default function VideoLooper() {
  const { isPlaying, analyserNode } = useAudio();
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [isLooping, setIsLooping] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [opacity, setOpacity] = useState(1);
  const [showViz, setShowViz] = useState(true);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoUrl(URL.createObjectURL(file));
      setIsLooping(true);
    }
  };

  useEffect(() => {
    if (!canvasRef.current || !showViz || !isPlaying || !analyserNode) return;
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

      const energy = Array.from(freq.slice(0, 10)).reduce((a, b) => a + b, 0) / 10 / 255;
      
      ctx.strokeStyle = `rgba(255, 0, 204, ${0.3 + energy * 0.7})`;
      ctx.lineWidth = 2 + energy * 5;
      
      // Draw some reactive shapes over video
      ctx.beginPath();
      ctx.arc(W / 2, H / 2, (Math.min(W, H) * 0.3) * (1 + energy * 0.5), 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      const sides = 6;
      for (let s = 0; s <= sides; s++) {
        const a = (s / sides) * Math.PI * 2 + Date.now() * 0.001;
        const r = (Math.min(W, H) * 0.4) * (1 + energy * 0.3);
        const x = W/2 + Math.cos(a) * r;
        const y = H/2 + Math.sin(a) * r;
        s === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, analyserNode, showViz]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed]);

  return (
    <div id="looper-section" className="py-20 px-10 max-w-[1400px] mx-auto">
      <div className="section-header mb-7">
        <span className="section-tag">// Visual Loop Engine</span>
        <h2 className="section-title">Video Clip <span>Auto-Looper</span></h2>
        <div className="section-line"></div>
      </div>

      <div className="looper-wrap bg-bg-deep/90 border border-mg/20 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(255,0,204,0.05)]">
        <div className="looper-header p-[18px_24px] border-b border-mg/15 bg-mg/[0.03] flex items-center justify-between flex-wrap gap-3">
          <span className="looper-title font-display text-[0.7rem] font-bold tracking-[0.15em] text-mg uppercase">⟳ Clip Loop Station</span>
          <div className="flex items-center gap-[10px]">
            <span className="font-code text-[0.62rem] text-text-dim uppercase tracking-wider">{videoUrl ? 'Clip Loaded' : 'No clip loaded'}</span>
            <div className={`looper-badge px-2.5 py-1 rounded-[3px] border font-code text-[0.58rem] tracking-[0.1em] ${isLooping ? 'border-mg/40 bg-mg/10 text-mg animate-pulse' : 'border-border-custom text-text-dim opacity-40'}`}>
              ● LOOPING
            </div>
          </div>
        </div>

        <div className="looper-body grid grid-cols-1 lg:grid-cols-[1fr_320px]">
          <div className="looper-preview relative bg-black min-h-[280px] flex items-center justify-center overflow-hidden border-r border-mg/10">
            {videoUrl ? (
              <video 
                ref={videoRef}
                src={videoUrl} 
                className="w-full h-full object-cover" 
                loop 
                autoPlay 
                muted 
                playsInline
                style={{ opacity }}
              ></video>
            ) : (
              <div className="loop-upload-prompt flex flex-col items-center gap-3.5 cursor-pointer p-[30px] z-[2] text-center" onClick={() => (document.getElementById('loop-file') as HTMLInputElement).click()}>
                <div className="loop-dropzone-ring w-[90px] h-[90px] rounded-full border-2 border-dashed border-mg/50 flex items-center justify-center animate-[loopRingPulse_2s_ease-in-out_infinite]">
                  <span className="text-5xl">📹</span>
                </div>
                <div className="lup-title font-display text-[0.72rem] tracking-[0.15em] text-mg uppercase">Upload Video Clip</div>
                <div className="lup-sub text-[0.75rem] text-text-dim">MP4 · WebM · MOV — loops automatically</div>
                <input type="file" id="loop-file" accept="video/*" className="hidden" onChange={handleFileUpload} />
              </div>
            )}
            
            <div id="loop-viz-overlay" className="absolute inset-0 pointer-events-none z-[3]">
              <canvas ref={canvasRef} width={800} height={450} className="w-full h-full block mix-blend-screen opacity-70"></canvas>
            </div>
          </div>

          <div className="looper-controls p-6 flex flex-col gap-4 bg-black/30">
            <div>
              <div className="lc-label font-code text-[0.62rem] text-text-dim tracking-[0.12em] uppercase mb-1.5">Playback</div>
              <button 
                className="loop-btn w-full p-2.5 rounded-md cursor-pointer font-display text-[0.65rem] font-bold tracking-[0.15em] uppercase transition-all border-1.5 border-mg text-mg bg-mg/7 hover:bg-mg hover:text-white hover:shadow-[0_0_20px_rgba(255,0,204,0.4)]"
                onClick={() => setIsLooping(!isLooping)}
              >
                {isLooping ? '⏸ Pause Loop' : '▶ Play Loop'}
              </button>
              <button 
                className="w-full mt-1.5 p-2.5 rounded-md cursor-pointer font-display text-[0.65rem] font-bold tracking-[0.15em] uppercase transition-all border-1.5 border-border-custom text-text-dim bg-transparent hover:border-white/30 hover:text-text"
                onClick={() => (document.getElementById('loop-file') as HTMLInputElement).click()}
              >
                ↑ Upload New Clip
              </button>
            </div>

            <div>
              <div className="lc-label font-code text-[0.62rem] text-text-dim tracking-[0.12em] uppercase mb-1.5">Speed</div>
              <div className="loop-speed-grid grid grid-cols-3 gap-1.5">
                {[0.5, 1, 1.5, 2, 3].map(s => (
                  <button 
                    key={s} 
                    onClick={() => setSpeed(s)}
                    className={`speed-btn p-2 rounded bg-white/5 border text-[0.65rem] font-code transition-all ${speed === s ? 'border-mg text-mg bg-mg/10' : 'border-border-custom text-text-dim hover:border-mg/30 hover:text-mg'}`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="lc-label font-code text-[0.62rem] text-text-dim tracking-[0.12em] uppercase mb-1.5">Opacity</div>
              <input 
                type="range" min="0" max="1" step="0.1" value={opacity} 
                onChange={(e) => setOpacity(parseFloat(e.target.value))}
                className="w-full h-[3px] bg-white/10 rounded-[2px] appearance-none outline-none cursor-pointer accent-mg" 
              />
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-md bg-white/5 border border-border-custom">
              <span className="text-[0.78rem] text-text">Viz Overlay</span>
              <button 
                onClick={() => setShowViz(!showViz)}
                className={`w-10 h-[22px] rounded-[11px] relative transition-all border ${showViz ? 'bg-tq/30 border-tq' : 'bg-white/10 border-border-custom'}`}
              >
                <div className={`absolute top-[2px] w-4 h-4 rounded-full transition-all ${showViz ? 'right-[2px] bg-tq shadow-[0_0_8px_var(--tq-glow)]' : 'left-[2px] bg-text-dim'}`}></div>
              </button>
            </div>
          </div>
        </div>

        <div className="looper-footer p-[12px_24px] border-t border-mg/10 flex items-center gap-3 bg-black/40">
          <div className="loop-timeline flex-1 h-1 bg-white/10 rounded-[2px] overflow-hidden cursor-pointer">
            <div className="h-full bg-gradient-to-r from-mg to-cv w-[30%]"></div>
          </div>
          <span className="loop-time font-code text-[0.62rem] text-text-dim whitespace-nowrap">0:15 / 0:45</span>
        </div>
      </div>
      <style jsx>{`
        @keyframes loopRingPulse { 0%,100%{box-shadow:0_0_0_0_rgba(255,0,204,0.3)}50%{box-shadow:0_0_0_16px_rgba(255,0,204,0)} }
      `}</style>
    </div>
  );
}
