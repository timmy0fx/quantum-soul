'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openAdmin = () => {
    // Custom event to open admin panel
    window.dispatchEvent(new CustomEvent('open-admin'));
  };

  return (
    <nav id="nav" className={`fixed top-0 left-0 right-0 z-[1000] px-10 flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16 bg-bg-deep/75 backdrop-blur-lg border-b border-border-custom' : 'h-20 bg-transparent'}`}>
      <Link href="#hero" className="nav-logo font-display text-[1.1rem] font-black tracking-[0.12em] text-tq text-shadow-[0_0_20px_var(--tq-glow)] no-underline">
        Toêmaæz
      </Link>
      
      <ul className="nav-links hidden md:flex gap-7 list-none">
        <li><Link href="#visualizer-section" className="font-display text-[0.65rem] tracking-[0.15em] text-text-dim no-underline uppercase transition-all hover:text-tq hover:text-shadow-[0_0_14px_var(--tq-glow)]">Visualizer</Link></li>
        <li><Link href="#tracks" className="font-display text-[0.65rem] tracking-[0.15em] text-text-dim no-underline uppercase transition-all hover:text-tq hover:text-shadow-[0_0_14px_var(--tq-glow)]">Tracks</Link></li>
        <li><Link href="#looper-section" className="font-display text-[0.65rem] tracking-[0.15em] text-text-dim no-underline uppercase transition-all hover:text-tq hover:text-shadow-[0_0_14px_var(--tq-glow)]">Looper</Link></li>
        <li><Link href="#videos" className="font-display text-[0.65rem] tracking-[0.15em] text-text-dim no-underline uppercase transition-all hover:text-tq hover:text-shadow-[0_0_14px_var(--tq-glow)]">Videos</Link></li>
        <li><Link href="#shop" className="font-display text-[0.65rem] tracking-[0.15em] text-text-dim no-underline uppercase transition-all hover:text-tq hover:text-shadow-[0_0_14px_var(--tq-glow)]">Shop</Link></li>
        <li><Link href="#support" className="font-display text-[0.65rem] tracking-[0.15em] text-text-dim no-underline uppercase transition-all hover:text-tq hover:text-shadow-[0_0_14px_var(--tq-glow)]">Support</Link></li>
        <li><Link href="#bio" className="font-display text-[0.65rem] tracking-[0.15em] text-text-dim no-underline uppercase transition-all hover:text-tq hover:text-shadow-[0_0_14px_var(--tq-glow)]">Bio</Link></li>
        <li><Link href="#contact" className="font-display text-[0.65rem] tracking-[0.15em] text-text-dim no-underline uppercase transition-all hover:text-tq hover:text-shadow-[0_0_14px_var(--tq-glow)]">Contact</Link></li>
      </ul>

      <button onClick={openAdmin} className="nav-admin-btn bg-transparent border border-tq-dim text-tq font-display text-[0.6rem] tracking-[0.15em] px-[14px] py-[7px] rounded-[3px] cursor-pointer transition-all hover:bg-tq/10 hover:shadow-[0_0_18px_var(--tq-glow)]">
        ⬡ Admin
      </button>
    </nav>
  );
}
