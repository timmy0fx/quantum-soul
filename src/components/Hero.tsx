'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const HERO_VIDEOS = [
  '/assets/video/QUANTUM SOUL.mp4',
  '/assets/video/MANDELBROT MIND.mp4',
  '/assets/video/(Verse 1).mp4',
];

export default function Hero() {
  const [currentVideo, setCurrentVideo] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 12000); // Crossfade every 12 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center flex-col text-center relative px-8 md:px-16 lg:px-24 xl:px-32 pt-32 pb-24 overflow-hidden border-b border-tq/10">
      
      {/* Dynamic Looping Video Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <AnimatePresence initial={false}>
          <motion.video
            key={currentVideo}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.6, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2, ease: "easeInOut" }}
            src={HERO_VIDEOS[currentVideo]}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover mix-blend-screen"
          />
        </AnimatePresence>
        
        {/* Core Vignette & Color Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#030610_100%)]"></div>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-bg-deep to-transparent"></div>
      </div>

      <div className="z-10 relative flex flex-col items-center">
        <svg className="sacred-emblem w-[min(380px,75vw)] h-[min(380px,75vw)] mb-9 animate-[sacredRotate_30s_linear_infinite] drop-shadow-[0_0_20px_var(--tq-glow)] drop-shadow-[0_0_50px_rgba(0,255,231,0.15)] opacity-80 mix-blend-screen" viewBox="0 0 400 400" fill="none">
          <defs>
            <radialGradient id="cglow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#00ffe7" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#00ffe7" stopOpacity="0" />
            </radialGradient>
            <filter id="bloom">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle cx="200" cy="200" r="185" fill="url(#cglow)" />
          <g className="ring-outer origin-[200px_200px] animate-[sacredRotate_25s_linear_infinite_reverse]">
            <circle cx="200" cy="200" r="180" stroke="rgba(0,255,231,0.12)" strokeWidth="1" />
            <circle cx="200" cy="200" r="170" stroke="rgba(0,255,231,0.08)" strokeWidth="0.5" strokeDasharray="6 4" />
            <circle cx="200" cy="22" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="290" cy="53" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="356" cy="128" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="378" cy="218" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="347" cy="308" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="273" cy="369" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="183" cy="378" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="97" cy="350" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="36" cy="281" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="18" cy="192" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="47" cy="103" r="3" fill="#00ffe7" opacity="0.6" />
            <circle cx="120" cy="42" r="3" fill="#00ffe7" opacity="0.6" />
            <polygon points="200,42 343,121 343,279 200,358 57,279 57,121" stroke="rgba(0,255,231,0.18)" strokeWidth="1" fill="none" />
            <line x1="200" y1="22" x2="200" y2="378" stroke="rgba(0,255,231,0.06)" strokeWidth="0.5" />
            <line x1="22" y1="200" x2="378" y2="200" stroke="rgba(0,255,231,0.06)" strokeWidth="0.5" />
            <line x1="47" y1="53" x2="353" y2="347" stroke="rgba(0,255,231,0.06)" strokeWidth="0.5" />
            <line x1="353" y1="53" x2="47" y2="347" stroke="rgba(0,255,231,0.06)" strokeWidth="0.5" />
          </g>
          <g className="ring-mid origin-[200px_200px] animate-[sacredRotate_18s_linear_infinite]">
            <circle cx="200" cy="200" r="130" stroke="rgba(155,0,255,0.2)" strokeWidth="1" />
            <polygon points="200,78 307,262 93,262" stroke="rgba(0,255,231,0.3)" strokeWidth="1.5" fill="rgba(0,255,231,0.03)" />
            <polygon points="200,322 93,138 307,138" stroke="rgba(255,0,204,0.3)" strokeWidth="1.5" fill="rgba(255,0,204,0.03)" />
            <circle cx="200" cy="200" r="100" stroke="rgba(0,153,255,0.15)" strokeWidth="1" strokeDasharray="3 6" />
          </g>
          <circle cx="200" cy="200" r="45" fill="rgba(0,255,231,0.04)" stroke="rgba(0,255,231,0.3)" strokeWidth="1.5" />
          <g className="infinity-pulse origin-[200px_200px] animate-[infPulse_3s_ease-in-out_infinite]" filter="url(#bloom)">
            <path d="M200,200 C200,180 220,165 240,165 C270,165 280,200 280,200 C280,200 270,235 240,235 C220,235 200,220 200,200 Z" stroke="#00ffe7" strokeWidth="2.5" fill="none" />
            <path d="M200,200 C200,220 180,235 160,235 C130,235 120,200 120,200 C120,200 130,165 160,165 C180,165 200,180 200,200 Z" stroke="#00ffe7" strokeWidth="2.5" fill="none" />
            <circle cx="200" cy="200" r="5" fill="#00ffe7" opacity="0.8" />
            <path d="M200,200 C200,180 220,165 240,165 C270,165 280,200 280,200 C280,200 270,235 240,235 C220,235 200,220 200,200 Z" stroke="rgba(0,255,231,0.3)" strokeWidth="6" fill="none" />
            <path d="M200,200 C200,220 180,235 160,235 C130,235 120,200 120,200 C120,200 130,165 160,165 C180,165 200,180 200,200 Z" stroke="rgba(0,255,231,0.3)" strokeWidth="6" fill="none" />
          </g>
        </svg>

        <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.2, duration:0.8}}>
          <span className="hero-subtitle-tag font-code text-[0.7rem] tracking-[0.4em] text-tq uppercase mb-6 text-shadow-[0_0_12px_var(--tq-glow)]">∿ Sacred Geometry EDM ∿</span>
        </motion.div>
        
        <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.4, duration:0.8}} className="hero-name font-display text-[clamp(2.5rem,7vw,5.5rem)] font-black tracking-[0.05em] leading-tight text-white drop-shadow-2xl mb-4 mix-blend-plus-lighter">
          Toê<span className="accent text-tq text-shadow-[0_0_30px_var(--tq-glow),0_0_80px_var(--tq-glow)]">maæz</span>
        </motion.h1>
        
        <motion.p initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{delay:0.6, duration:0.8}} className="hero-brand font-display text-[clamp(1rem,2.5vw,1.4rem)] font-normal tracking-[0.4em] text-transparent [-webkit-text-stroke:1px_rgba(0,255,231,0.7)] uppercase mb-16">Quantum Soul</motion.p>
        
        <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{delay:0.8, duration:0.8}} className="hero-cta flex gap-5 justify-center flex-wrap">
          <Link href="#tracks" className="btn-neon btn-neon-tq bg-bg-deep/50 backdrop-blur-md">▶ Listen Now</Link>
          <Link href="#mosaic" className="btn-neon btn-neon-mg bg-bg-deep/50 backdrop-blur-md">◈ Enter Mosaic</Link>
        </motion.div>

        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2, duration:1}} className="platforms-row flex gap-[14px] justify-center flex-wrap mt-9">
          <Link href="#" className="platform-chip flex items-center gap-2 px-[18px] py-[9px] rounded-[30px] border border-border-custom bg-black/40 backdrop-blur-md text-text-dim text-[0.78rem] transition-all hover:border-tq hover:text-tq hover:bg-tq/20 shadow-lg">☁ SoundCloud</Link>
          <Link href="#" className="platform-chip flex items-center gap-2 px-[18px] py-[9px] rounded-[30px] border border-border-custom bg-black/40 backdrop-blur-md text-text-dim text-[0.78rem] transition-all hover:border-tq hover:text-tq hover:bg-tq/20 shadow-lg">▶ YouTube</Link>
          <Link href="#" className="platform-chip flex items-center gap-2 px-[18px] py-[9px] rounded-[30px] border border-border-custom bg-black/40 backdrop-blur-md text-text-dim text-[0.78rem] transition-all hover:border-tq hover:text-tq hover:bg-tq/20 shadow-lg">♫ Spotify</Link>
          <Link href="#" className="platform-chip flex items-center gap-2 px-[18px] py-[9px] rounded-[30px] border border-border-custom bg-black/40 backdrop-blur-md text-text-dim text-[0.78rem] transition-all hover:border-tq hover:text-tq hover:bg-tq/20 shadow-lg">⊙ Suno</Link>
          <Link href="#" className="platform-chip flex items-center gap-2 px-[18px] py-[9px] rounded-[30px] border border-border-custom bg-black/40 backdrop-blur-md text-text-dim text-[0.78rem] transition-all hover:border-mg hover:text-mg hover:bg-mg/20 shadow-lg">⬡ Buy Merch</Link>
        </motion.div>
      </div>

      <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-code text-[0.55rem] tracking-[0.25em] text-text-dim uppercase z-10">
        <div className="scroll-line w-[1px] h-[50px] bg-gradient-to-b from-tq to-transparent animate-[scrollAnim_2s_ease-in-out_infinite]"></div>
        <span className="bg-black/50 px-3 py-1 rounded backdrop-blur border border-white/5">Scroll</span>
      </div>
    </section>
  );
}
