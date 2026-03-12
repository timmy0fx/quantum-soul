'use client';

import React, { useState, useEffect } from 'react';

export default function AdminGate({ children }: { children: React.ReactNode }) {
  const [pin, setPin] = useState('');
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [error, setError] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  // Default PIN as per implementation plan
  const CORRECT_PIN = '852456';

  useEffect(() => {
    const onOpen = () => setIsOpen(true);
    window.addEventListener('open-admin', onOpen);
    return () => window.removeEventListener('open-admin', onOpen);
  }, []);

  const checkPin = () => {
    if (pin === CORRECT_PIN) {
      setIsAuthorized(true);
      setError('');
    } else {
      setError('INVALID ACCESS KEY');
      setPin('');
    }
  };

  if (!isOpen) {
    // Hidden until triggered
    return <div className="hidden">Admin Ready</div>;
  }

  if (!isAuthorized) {
    return (
      <div className="fixed inset-0 z-[2000] bg-bg-deep/95 backdrop-blur-3xl flex items-center justify-center p-6">
        <div className="admin-lock-card bg-black/40 border border-tq/30 p-10 rounded-2xl max-w-sm w-full text-center shadow-[0_0_80px_rgba(0,255,231,0.1)]">
          <div className="w-16 h-16 rounded-full border border-tq/50 flex items-center justify-center mx-auto mb-6 text-2xl animate-pulse">⬡</div>
          <h2 className="font-display text-[1.2rem] font-bold tracking-[0.2em] text-white uppercase mb-2">ACCESS RESTRICTED</h2>
          <p className="text-[0.65rem] font-code text-text-dim tracking-widest mb-8 uppercase">Quantum Soul Terminal Logic</p>
          
          <div className="relative mb-6">
            <input 
              type="password" 
              maxLength={6}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="ENTER PIN"
              className="w-full bg-white/5 border border-white/10 p-3 rounded font-code text-center text-xl tracking-[0.5em] text-tq focus:border-tq/60 outline-none transition-all"
            />
            {error && <div className="text-mg text-[0.6rem] font-code mt-2 tracking-widest">{error}</div>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={checkPin}
              className="btn-neon btn-neon-tq text-[0.8rem] py-3 uppercase tracking-widest col-span-2"
            >
              Authorize
            </button>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-[0.6rem] font-code text-text-dim uppercase tracking-widest hover:text-white transition-colors"
            >
              [ CANCEL ]
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[2000] bg-bg-deep overflow-y-auto px-6 py-12 md:px-16 lg:px-32">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-8">
          <div>
            <h1 className="font-display text-2xl font-black text-white tracking-[0.1em] uppercase">Admin <span className="text-tq">Terminal</span></h1>
            <p className="text-text-dim text-xs font-code mt-1 tracking-widest opacity-60">LOGGED IN AS TIMMY0FX@GMAIL.COM</p>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="btn-neon btn-neon-mg text-[0.7rem] py-2 px-6 uppercase tracking-widest"
          >
             Exit Console
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
           {children}
        </div>
      </div>
    </div>
  );
}
