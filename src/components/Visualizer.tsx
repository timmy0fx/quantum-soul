'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useAudio } from '@/context/AudioContext';

type VizMode = 'bars' | 'radial' | 'wave' | 'geometry' | 'tunnel';
type ColorTheme = 'tq' | 'fire' | 'ocean' | 'mono';

const VIZ_COLORS = {
  tq:  { a:'#00ffe7', b:'#9b00ff', c:'#0099ff', glow:'rgba(0,255,231,0.5)' },
  fire:{ a:'#ff8800', b:'#ff00cc', c:'#ff4400', glow:'rgba(255,100,0,0.5)' },
  ocean:{ a:'#0099ff', b:'#00ff88', c:'#00ccff', glow:'rgba(0,180,255,0.5)' },
  mono:{ a:'#ffffff', b:'#aaaaaa', c:'#dddddd', glow:'rgba(255,255,255,0.4)' }
};

export default function Visualizer() {
  const { audioCtx, analyserNode, isPlaying, currentTrack } = useAudio();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<VizMode>('bars');
  const [theme, setTheme] = useState<ColorTheme>('tq');
  const [gain, setGain] = useState(1.5);
  const [smooth, setSmooth] = useState(0.65);
  const [bpm, setBpm] = useState(0);
  const [vizSize, setVizSize] = useState<'compact' | 'default' | 'full'>('default');

  const requestRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  useEffect(() => {
    if (analyserNode) {
      analyserNode.smoothingTimeConstant = smooth;
    }
  }, [analyserNode, smooth]);

  const drawBars = (ctx: CanvasRenderingContext2D, W: number, H: number, freq: Uint8Array, C: any) => {
    const n = Math.min(120, freq.length);
    const bw = (W / n) - 1;
    for (let i = 0; i < n; i++) {
      const v = (freq[i] / 255) * H * gain;
      const x = i * (W / n);
      const grad = ctx.createLinearGradient(0, H, 0, H - v);
      grad.addColorStop(0, C.a);
      grad.addColorStop(0.5, C.b);
      grad.addColorStop(1, C.c);
      ctx.fillStyle = grad;
      ctx.shadowBlur = 10;
      ctx.shadowColor = C.a;
      ctx.fillRect(x + 1, H - v, bw, v);
      
      // Reflection
      ctx.globalAlpha = 0.15;
      ctx.fillRect(x + 1, H, bw, v * 0.3);
      ctx.globalAlpha = 1;
    }
    ctx.shadowBlur = 0;
  };

  // Other draw functions (radial, wave, etc.) will be added here

  const drawRadial = (ctx: CanvasRenderingContext2D, W: number, H: number, freq: Uint8Array, C: any) => {
    const cx = W / 2, cy = H / 2;
    const n = Math.min(180, freq.length);
    const baseR = Math.min(W, H) * 0.22;
    
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      ctx.arc(cx, cy, baseR * (0.6 + r * 0.2) + Math.sin(timeRef.current + r) * 4, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0,255,231,${0.04 + r * 0.02})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    for (let i = 0; i < n; i++) {
      const angle = (i / n) * Math.PI * 2 - Math.PI / 2 + timeRef.current * 0.05;
      const v = (freq[i] / 255) * baseR * gain;
      const x1 = cx + Math.cos(angle) * baseR;
      const y1 = cy + Math.sin(angle) * baseR;
      const x2 = cx + Math.cos(angle) * (baseR + v);
      const y2 = cy + Math.sin(angle) * (baseR + v);

      const frac = i / n;
      let col = frac < 0.33 ? C.a : frac < 0.66 ? C.b : C.c;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.shadowBlur = 8;
      ctx.shadowColor = col;
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
  };

  const drawWave = (ctx: CanvasRenderingContext2D, W: number, H: number, freq: Uint8Array, C: any) => {
    const n = freq.length;
    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath();
      const yOff = H / 2 + (layer - 1) * 20;
      const amp = (layer === 1) ? 1.2 : 0.5;
      for (let i = 0; i < W; i++) {
        const idx = Math.floor((i / W) * n);
        const v = ((freq[idx] / 128) - 1) * H * 0.35 * amp * gain;
        if (i === 0) ctx.moveTo(i, yOff + v);
        else ctx.lineTo(i, yOff + v);
      }
      const colors = [C.b, C.a, C.c];
      ctx.strokeStyle = colors[layer];
      ctx.lineWidth = layer === 1 ? 2 : 1;
      ctx.globalAlpha = layer === 1 ? 0.9 : 0.35;
      ctx.shadowBlur = layer === 1 ? 16 : 4;
      ctx.shadowColor = colors[layer];
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.shadowBlur = 0;
  };

  const drawGeometry = (ctx: CanvasRenderingContext2D, W: number, H: number, freq: Uint8Array, C: any) => {
    const cx = W / 2, cy = H / 2;
    const avgFreq = Array.from(freq.slice(0, 128)).reduce((a, b) => a + b, 0) / 128;
    const energy = (avgFreq / 255) * gain;

    for (let layer = 0; layer < 5; layer++) {
      const r = (30 + layer * 28) + energy * 40;
      const spin = timeRef.current * (0.1 + layer * 0.05) * (layer % 2 ? 1 : -1);
      const sides = layer % 2 === 0 ? 6 : 3;
      ctx.beginPath();
      for (let s = 0; s <= sides; s++) {
        const a = (s / sides) * Math.PI * 2 + spin;
        const fr = Math.floor((layer / 5) * freq.length);
        const beat = (freq[fr] || 0) / 255;
        const rad = r + beat * 20 * gain;
        const x = cx + Math.cos(a) * rad;
        const y = cy + Math.sin(a) * rad;
        s === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      const cols = [C.a, C.b, C.c, C.a, C.b];
      ctx.strokeStyle = cols[layer];
      ctx.lineWidth = 1.5;
      ctx.globalAlpha = 0.15 + energy * 0.3;
      ctx.shadowBlur = 8 + energy * 15;
      ctx.shadowColor = cols[layer];
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.shadowBlur = 0;
  };

  const drawTunnel = (ctx: CanvasRenderingContext2D, W: number, H: number, freq: Uint8Array, C: any) => {
    const cx = W / 2, cy = H / 2;
    const n = 24;
    for (let ring = n; ring >= 0; ring--) {
      const d = ring / n;
      const r = (1 - d) * (Math.min(W, H) * 0.55) + 5;
      const avgFrqIdx = Math.floor(d * freq.length);
      const energy = (freq[avgFrqIdx] || 0) / 255 * gain;
      const ripple = Math.sin(d * 8 - timeRef.current * 3) * 8 * energy;

      ctx.beginPath();
      const sides = 6;
      for (let s = 0; s <= sides; s++) {
        const a = (s / sides) * Math.PI * 2 + timeRef.current * 0.1 * (ring % 2 ? 1 : -1);
        const rad = r + ripple;
        const x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad;
        s === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.closePath();
      const ringCol = ring % 3 === 0 ? C.a : ring % 3 === 1 ? C.b : C.c;
      ctx.strokeStyle = ringCol;
      ctx.lineWidth = 0.8 + energy * 2;
      ctx.globalAlpha = 0.08 + energy * 0.25;
      ctx.shadowBlur = 4 + energy * 10;
      ctx.shadowColor = ringCol;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.shadowBlur = 0;
  };

  const animate = (time: number) => {
    if (!canvasRef.current || !analyserNode) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = canvas.width;
    const H = canvas.height;
    const C = VIZ_COLORS[theme];
    timeRef.current += 0.016;

    let freq = new Uint8Array(analyserNode.frequencyBinCount);
    analyserNode.getByteFrequencyData(freq);

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fillRect(0, 0, W, H);

    if (mode === 'bars') drawBars(ctx, W, H, freq, C);
    else if (mode === 'radial') drawRadial(ctx, W, H, freq, C);
    else if (mode === 'wave') drawWave(ctx, W, H, freq, C);
    else if (mode === 'geometry') drawGeometry(ctx, W, H, freq, C);
    else if (mode === 'tunnel') drawTunnel(ctx, W, H, freq, C);

    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [mode, theme, gain, isPlaying]);

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current && canvasRef.current.parentElement) {
        canvasRef.current.width = canvasRef.current.parentElement.offsetWidth;
        canvasRef.current.height = canvasRef.current.parentElement.offsetHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div id="visualizer-section" className={`section-gap section-pad max-w-[1400px] mx-auto module-size-${vizSize}`}>
      <div className="section-header">
        <span className="section-tag">// Audio Reactive Engine</span>
        <h2 className="section-title">Beat <span>Visualizer</span></h2>
        <div className="section-line"></div>
      </div>

      <div className="viz-container bg-bg-deep/90 border border-border-custom rounded-2xl overflow-hidden relative backdrop-blur-2xl shadow-[0_0_60px_rgba(0,255,231,0.06),inset_0_0_60px_rgba(0,0,20,0.5)]">
        <div className="viz-header flex flex-wrap gap-3 items-center justify-between p-[18px_24px] border-b border-border-custom bg-tq/[0.03]">
          <div className="viz-title-group flex items-center gap-3">
            <div className={`viz-dot w-2 h-2 rounded-full ${isPlaying ? 'bg-tq shadow-[0_0_10px_var(--tq)] animate-[dotPulse_1.5s_ease-in-out_infinite]' : 'bg-white/15 shadow-none animate-none'}`}></div>
            <span className="viz-label font-display text-[0.7rem] font-bold tracking-[0.15em] text-tq uppercase">Quantum Visualizer</span>
            <span className="viz-now-playing font-code text-[0.62rem] text-text-dim tracking-[0.08em]">
              {currentTrack ? `— ${currentTrack.title}` : '— No audio loaded —'}
            </span>
          </div>
          
          <div className="viz-controls flex flex-wrap items-center justify-center md:justify-end gap-3 md:gap-4 mt-2 sm:mt-0">
            {(['bars', 'radial', 'wave', 'geometry', 'tunnel'] as VizMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`viz-mode-btn font-display text-[0.58rem] tracking-[0.12em] p-[6px_13px] rounded cursor-pointer uppercase transition-all ${mode === m ? 'border-tq text-tq bg-tq/10 shadow-[0_0_10px_rgba(0,255,231,0.1)]' : 'border-border-custom text-text-dim bg-transparent hover:border-tq/40 hover:text-tq-dim'}`}
              >
                {m}
              </button>
            ))}
            
            {(['tq', 'fire', 'ocean', 'mono'] as ColorTheme[]).map((t) => (
              <div
                key={t}
                onClick={() => setTheme(t)}
                className={`viz-color-btn w-6 h-6 rounded-full cursor-pointer border-2 transition-all hover:scale-115 ${theme === t ? 'border-white shadow-[0_0_10px_currentColor] scale-120' : 'border-transparent'}`}
                style={{ background: `linear-gradient(135deg, ${VIZ_COLORS[t].a}, ${VIZ_COLORS[t].b})` }}
              ></div>
            ))}

            {/* Size toggle */}
            <div className="flex items-center gap-1 ml-3 pl-3 border-l border-border-custom">
              {(['compact', 'default', 'full'] as const).map(s => (
                <button key={s} onClick={() => setVizSize(s)} className={`module-size-btn ${vizSize === s ? 'active' : ''}`}>
                  {s === 'compact' ? '▪' : s === 'default' ? '▬' : '⬜'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="module-canvas relative overflow-hidden bg-black transition-[height] duration-500 ease-out">
          <canvas ref={canvasRef} id="viz-main-canvas" className="w-full h-full block"></canvas>
          {!currentTrack && !isPlaying && (
            <div className="viz-upload-zone absolute inset-0 flex flex-col items-center justify-center gap-4 bg-bg-deep/92 transition-opacity duration-400 cursor-pointer">
              <div className="viz-drop-ring w-20 h-20 rounded-full border-2 border-dashed border-tq/40 flex items-center justify-center animate-[ringPulse_2s_ease-in-out_infinite]">
                <span className="text-[1.8rem]">🎵</span>
              </div>
              <div className="viz-upload-text font-display text-[0.7rem] tracking-[0.15em] text-tq text-center">Drop an Audio File or Click to Load</div>
              <div className="viz-upload-sub text-[0.72rem] text-text-dim text-center mt-1">MP3 · WAV · FLAC · OGG — or use the Global Player below</div>
            </div>
          )}
        </div>

        <div className="viz-footer p-[14px_24px] border-t border-border-custom flex flex-wrap items-center gap-5 bg-black/30">
          <div className="viz-beat-indicator flex items-center gap-2 font-code text-[0.6rem] text-text-dim tracking-[0.1em]">
            <div className={`beat-flash w-3 h-3 rounded-full bg-mg shadow-[0_0_0_0_rgba(255,0,204,0.5)] transition-[box-shadow,transform] duration-50`}></div>
            <span>BEAT</span>
          </div>
          <div className="viz-bpm-display font-display text-[0.7rem] text-tq tracking-[0.12em]">
            {bpm > 0 ? `${bpm} BPM` : '— BPM'}
          </div>
          <div className="viz-sens-control ml-auto flex items-center gap-3">
            <span className="viz-sens-label font-code text-[0.58rem] text-text-dim tracking-[0.08em]">GAIN</span>
            <input type="range" min="0.5" max="4" step="0.1" value={gain} onChange={(e) => setGain(parseFloat(e.target.value))} className="viz-slider appearance-none w-20 h-[3px] rounded-[2px] bg-white/10 outline-none cursor-pointer" />
            <span className="viz-sens-label font-code text-[0.58rem] text-text-dim tracking-[0.08em]">SMOOTH</span>
            <input type="range" min="0" max="0.9" step="0.05" value={smooth} onChange={(e) => setSmooth(parseFloat(e.target.value))} className="viz-slider appearance-none w-20 h-[3px] rounded-[2px] bg-white/10 outline-none cursor-pointer" />
          </div>
        </div>
      </div>

      <style jsx>{`
        .viz-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 11px; height: 11px; border-radius: 50%; background: var(--tq); cursor: pointer; box-shadow: 0 0 6px var(--tq-glow); }
        @keyframes ringPulse { 0%,100%{box-shadow:0 0 0 0 rgba(0,255,231,0.3)}50%{box-shadow:0 0 0 14px rgba(0,255,231,0)} }
        @keyframes dotPulse { 0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.4;transform:scale(0.7)} }
      `}</style>
    </div>
  );
}
