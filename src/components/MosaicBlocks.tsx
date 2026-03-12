'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

export function QuoteBlock({ text, author, mood = 'stoic' }: { text: string, author?: string, mood?: 'stoic' | 'rave' | 'cosmic' }) {
  const moodStyles = {
    stoic: 'font-display font-light text-white tracking-widest uppercase border-l-4 border-white/20 pl-6',
    rave: 'font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-tq via-white to-mg text-shadow-[0_0_20px_rgba(0,255,231,0.5)] leading-none',
    cosmic: 'font-code text-tq tracking-[0.3em] text-[0.85rem] leading-loose mix-blend-screen drop-shadow-[0_0_10px_var(--tq-glow)]'
  };

  return (
    <div className="flex flex-col justify-center h-full w-full">
      <blockquote className={`text-2xl md:text-3xl mb-4 ${moodStyles[mood]}`}>
        "{text}"
      </blockquote>
      {author && <cite className="font-code text-[0.6rem] text-text-dim tracking-[0.2em] uppercase mt-2 block">— {author}</cite>}
    </div>
  );
}

export function ImageGalleryBlock({ images, title }: { images: string[], title: string }) {
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => setCurrent(prev => (prev + 1) % images.length), 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden group">
      {images.map((src, i) => (
        <motion.div
          key={src}
          className="absolute inset-0 w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: i === current ? 1 : 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <Image src={src} alt={`${title} ${i}`} fill className="object-cover saturate-150 contrast-125" />
        </motion.div>
      ))}
      {/* Glitch Overlay on Hover */}
      <div className="absolute inset-0 bg-tq/10 mix-blend-color-dodge opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent">
        <h4 className="font-display font-bold text-white tracking-widest text-sm uppercase">{title}</h4>
      </div>
    </div>
  );
}

export function AffiliateAdBlock({ title, description, url, badge, platform = 'general' }: { title: string, description: string, url: string, badge: string, platform?: 'splice' | 'sweetwater' | 'printful' | 'general' }) {
  const platformColors = {
    splice: 'from-[#0055FF] to-[#0099FF]',
    sweetwater: 'from-[#FF6600] to-[#FF9900]',
    printful: 'from-[#FF0055] to-[#FF0099]',
    general: 'from-tq to-mg'
  };

  return (
    <div className="flex flex-col h-full justify-between relative z-10 p-2">
      <div className="flex justify-between items-start mb-4">
        <span className={`px-2 py-1 text-[0.55rem] font-bold tracking-widest uppercase rounded bg-gradient-to-r ${platformColors[platform]} text-white shadow-lg`}>
          {badge}
        </span>
        <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-md">
          <span className="text-[0.6rem]">↗</span>
        </div>
      </div>
      <div>
        <h3 className="font-display font-black text-xl text-white mb-2 leading-tight">{title}</h3>
        <p className="font-code text-[0.7rem] text-text-dim leading-relaxed mb-6">{description}</p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="inline-block px-5 py-2.5 rounded border border-white/20 hover:border-white hover:bg-white hover:text-black transition-all duration-300 font-display font-bold text-[0.7rem] tracking-widest uppercase">
          Claim Offer
        </a>
      </div>
    </div>
  );
}

export function MiniPlayerBlock({ trackName, bpm, coverArt }: { trackName: string, bpm: string, coverArt?: string }) {
  const [isPlaying, setIsPlaying] = React.useState(false);

  return (
    <div className="flex items-center gap-4 h-full relative z-10 bg-black/40 backdrop-blur-xl p-4 rounded-xl border border-white/10 group overflow-hidden">
      {coverArt && (
        <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none z-0">
           <Image src={coverArt} alt="cover" fill className="object-cover blur-md" />
        </div>
      )}
      
      <button 
        onClick={() => setIsPlaying(!isPlaying)}
        className={`w-14 h-14 shrink-0 rounded-full flex items-center justify-center transition-all duration-500 z-10 shadow-[0_0_20px_rgba(0,0,0,0.5)] ${isPlaying ? 'bg-tq text-black scale-95 shadow-[0_0_30px_var(--tq-glow)]' : 'bg-white/10 text-white hover:bg-white hover:text-black border border-white/20'}`}
      >
        <span className={isPlaying ? 'text-lg font-black' : 'text-lg ml-1'}>{isPlaying ? '||' : '▶'}</span>
      </button>

      <div className="flex-1 min-w-0 z-10">
        <h4 className="font-display font-bold text-white text-sm truncate mb-1 pr-2">{trackName}</h4>
        <div className="flex items-center gap-2">
          <span className="font-code text-[0.55rem] text-tq tracking-widest uppercase border border-tq/30 px-1.5 py-0.5 rounded backdrop-blur-md bg-tq/10">{bpm} BPM</span>
          <span className="font-code text-[0.55rem] text-text-dim tracking-widest uppercase">WAV</span>
        </div>
      </div>

      {/* Mini Visualizer (Simulated) */}
      <div className="absolute right-4 bottom-4 flex gap-[2px] h-6 items-end z-10 opacity-60">
        {[20, 60, 40, 80, 50, 90, 30].map((h, i) => (
          <motion.div 
            key={i}
            animate={{ height: isPlaying ? [`${h}%`, `${h/2}%`, `${h*1.2}%`, `${h}%`] : '10%' }}
            transition={{ duration: 0.5 + (i * 0.1), repeat: Infinity, ease: 'linear' }}
            className={`w-[2px] bg-gradient-to-t ${isPlaying ? 'from-tq to-white shadow-[0_0_10px_var(--tq-glow)]' : 'from-white/20 to-white/20'} rounded-t`}
          ></motion.div>
        ))}
      </div>
    </div>
  );
}
