'use client';

import React from 'react';

const tickerItems = [
  { text: 'Tomorrowland 2026 Lineup Revealed — 500 Artists Announced', url: '#' },
  { text: 'Hardwell Returns with New Album "Rebels Never Die II"', url: '#' },
  { text: 'Ultra Music Festival Sets Attendance Record at 200K', url: '#' },
  { text: 'Martin Garrix Drops Surprise Collab with Toêmaæz — "Quantum Drift"', url: '#' },
  { text: 'New AI Music Tech Reshaping the Festival Production Scene', url: '#' },
  { text: 'Ibiza 2026 Season Kicks Off with Record Club Bookings', url: '#' },
  { text: 'Beatport Launches New EDM Discovery Algorithm', url: '#' },
];

export default function NewsTicker() {
  return (
    <div id="news-ticker" className="bg-emerald-950/60 border-t border-b border-border-custom overflow-hidden relative py-[14px] max-w-full">
      <div className="ticker-label absolute left-0 top-0 bottom-0 bg-tq flex items-center justify-center px-5 font-display text-[0.6rem] font-bold tracking-[0.15em] text-black z-[2] whitespace-nowrap after:content-[''] after:absolute after:right-[-12px] after:top-0 after:bottom-0 after:w-6 after:bg-gradient-to-r after:from-tq after:to-transparent after:[clip-path:polygon(0_0,60%_0,100%_50%,60%_100%,0_100%)]">
        EDM LIVE
      </div>
      <div className="ticker-scroll flex animate-[tickerScroll_35s_linear_infinite] pl-[130px]">
        {[...tickerItems, ...tickerItems].map((item, i) => (
          <span key={i} className="ticker-item whitespace-nowrap px-10 font-body text-[0.82rem] text-text flex items-center gap-2 before:content-['◆'] before:text-tq before:text-[0.5rem]">
            <a href={item.url} className="text-tq no-underline hover:underline">{item.text}</a>
          </span>
        ))}
      </div>
      <style jsx>{`
        @keyframes tickerScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
