'use client';

import React from 'react';
import { motion } from 'framer-motion';

export interface MosaicItem {
  type: 'quote' | 'image' | 'ad' | 'track' | 'gallery';
  size?: 'small' | 'medium' | 'large' | 'wide' | 'tall';
  content: React.ReactNode;
}

export default function MosaicLayout({ items }: { items: MosaicItem[] }) {
  const getSizeClasses = (size: MosaicItem['size']) => {
    switch (size) {
      case 'large': return 'md:col-span-2 md:row-span-2 min-h-[400px]';
      case 'wide': return 'md:col-span-2 min-h-[250px]';
      case 'tall': return 'md:row-span-2 min-h-[450px]';
      case 'medium': return 'min-h-[300px]';
      case 'small':
      default: return 'min-h-[200px]';
    }
  };

  return (
    <section className="mosaic-container max-w-[1600px] w-full mx-auto px-6 sm:px-12 md:px-20 lg:px-28 py-24 relative">
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('/assets/img/noise.png')] mix-blend-overlay"></div>
      
      {/* Dynamic Masonry-style Grid Engine */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 lg:gap-10 xl:gap-12 auto-rows-[220px] grid-flow-dense relative z-10">
        {items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.8, delay: (idx % 4) * 0.1, ease: 'easeOut' }}
            className={`mosaic-block relative group rounded-2xl overflow-hidden backdrop-blur-md border border-white/5 bg-white/[0.02] shadow-2xl transition-all duration-700 hover:border-tq/40 hover:shadow-[0_0_30px_rgba(0,255,231,0.15)] flex flex-col justify-center ${getSizeClasses(item.size)}`}
          >
            {/* Hover Glow Edge */}
            <div className="absolute inset-0 bg-gradient-to-br from-tq/0 via-transparent to-mg/0 group-hover:from-tq/10 group-hover:to-mg/5 transition-all duration-700 pointer-events-none z-0"></div>
            
            <div className="relative z-10 w-full h-full p-6 flex flex-col">
              {item.content}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
