'use client';

import React, { useState } from 'react';

interface VideoItem {
  title: string;
  video_url: string;
  description?: string;
  thumbnail_url?: string;
}

export default function VideoPlaylist({ items = [] }: { items?: VideoItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isVertical, setIsVertical] = useState(false);

  const displayVideos = items.length > 0 ? items : [
    { title: 'Quantum Soul — Official Music Video', video_url: '/assets/video/QUANTUM SOUL.mp4' },
    { title: 'Mandelbrot Mind (Sacred Geometry Edit)', video_url: '/assets/video/MANDELBROT MIND.mp4' },
  ];

  const activeVideo = displayVideos[activeIdx];

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    const video = e.target as HTMLVideoElement;
    setIsVertical(video.videoWidth < video.videoHeight);
  };

  // Reset ratio detection when video changes
  React.useEffect(() => {
    setIsVertical(false);
  }, [activeIdx]);

  return (
    <section id="videos" className="section-gap section-pad max-w-[1400px] mx-auto section-divider">
      <div className="section-header">
        <span className="section-tag">// Video Module</span>
        <h2 className="section-title">Video <span>Playlist</span></h2>
        <div className="section-line"></div>
      </div>
      <div className={`video-layout grid gap-8 transition-all duration-700 ${isVertical ? 'grid-cols-1 md:grid-cols-[minmax(300px,360px)_minmax(300px,340px)] justify-center mx-auto' : 'grid-cols-1 lg:grid-cols-[1fr_340px]'}`}>
        <div className={`video-main rounded-xl overflow-hidden bg-black relative border border-border-custom shadow-2xl flex items-center justify-center transition-all duration-700 w-full ${isVertical ? 'aspect-[9/16]' : 'aspect-video'}`}>
          <video 
            key={activeVideo.video_url}
            src={activeVideo.video_url} 
            className="w-full h-full object-contain"
            controls
            autoPlay
            muted
            onLoadedMetadata={handleLoadedMetadata}
          ></video>
          <div className="video-title-bar absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent font-display text-[0.8rem] font-semibold text-white tracking-[0.05em] z-10 pointer-events-none">
            {activeVideo.title}
          </div>
        </div>
        
        <div className={`video-queue flex flex-col gap-2.5 overflow-y-auto pr-1 transition-all duration-700 ${isVertical ? 'max-h-[640px]' : 'max-h-[500px]'}`}>
          {displayVideos.map((vid: VideoItem, i: number) => (
            <div 
              key={i} 
              onClick={() => setActiveIdx(i)}
              className={`queue-item flex gap-3 items-center p-2.5 rounded-lg cursor-pointer border transition-all ${activeIdx === i ? 'bg-tq/10 border-tq/35' : 'bg-white/5 border-transparent hover:bg-white/10 hover:border-border-custom'}`}
            >
              <div className="queue-thumb w-[60px] h-10 rounded bg-gradient-to-br from-[#0a0520] to-[#150a30] shrink-0 flex items-center justify-center text-[0.8rem] text-text-dim border border-border-custom">
                📹
              </div>
              <div className="queue-info min-w-0 flex-1 py-1 pr-2">
                <div className="queue-title text-[0.8rem] leading-tight font-semibold text-text truncate mb-1" title={vid.title}>{vid.title}</div>
                <div className="queue-dur font-code text-[0.6rem] text-text-dim">HD Video</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`
        .video-queue::-webkit-scrollbar { width: 3px; }
        .video-queue::-webkit-scrollbar-thumb { background: var(--tq-dim); }
      `}</style>
    </section>
  );
}
