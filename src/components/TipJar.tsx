'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TIPS = [
  { amount: 5, label: '⚡ Energy Boost', icon: '🔋' },
  { amount: 10, label: '🌀 Quantum Void', icon: '🕳️' },
  { amount: 25, label: '✨ Astral Plane', icon: '🌌' },
  { amount: 50, label: '💠 Sacred Geometry', icon: '📐' },
];

export default function TipJar() {
  const [selected, setSelected] = useState<number | null>(null);

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCheckout = () => {
    if (!selected) return;
    setIsProcessing(true);
    
    // Simulate Stripe Checkout Redirect
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
      setSelected(null);
    }, 2000);
  };

  return (
    <section id="support" className="section-gap section-pad max-w-[1200px] mx-auto text-center section-divider">
      <div className="section-header items-center">
        <span className="section-tag">// Support the Work</span>
        <h2 className="section-title">Quantum <span>Tip Jar</span></h2>
        <div className="section-line mx-auto"></div>
      </div>
      
      <p className="text-text-dim max-w-[600px] mx-auto text-[0.95rem] leading-relaxed mb-14 text-balance">
        Fuel the frequencies. Your support directly funds the creation of new immersive audio-visual experiences.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {TIPS.map((tip) => (
          <motion.div 
            key={tip.amount}
            whileHover={{ scale: 1.05, y: -5 }}
            onClick={() => { if (!isProcessing && !isSuccess) setSelected(tip.amount); }}
            className={`cursor-pointer p-8 rounded-2xl border transition-all duration-500 relative group overflow-hidden ${selected === tip.amount ? 'bg-tq/10 border-tq shadow-[0_0_30px_rgba(0,255,231,0.2)]' : 'bg-white/5 border-white/10 hover:border-white/30'} ${(isProcessing || isSuccess) ? 'opacity-50 pointer-events-none' : ''}`}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tq via-mg to-cv opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all">{tip.icon}</div>
            <div className="text-2xl font-display font-black text-white mb-1">${tip.amount}</div>
            <div className="text-[0.6rem] font-code text-text-dim tracking-widest uppercase">{tip.label}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center min-h-[120px]">
        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="px-12 py-4 border border-tq bg-tq/20 text-tq rounded text-sm font-bold tracking-[0.2em] uppercase"
          >
            Transmission Received. Thank you. 💠
          </motion.div>
        ) : (
          <button 
            onClick={handleCheckout}
            className={`btn-neon px-12 py-4 text-sm font-bold tracking-[0.3em] uppercase transition-all ${selected && !isProcessing ? 'btn-neon-tq scale-110' : 'opacity-30 cursor-not-allowed border border-white/20 text-white/20'}`}
            disabled={!selected || isProcessing}
          >
            {isProcessing ? 'INITIATING...' : (selected ? `Send $${selected} Transmission` : 'Select an Amount')}
          </button>
        )}
        <p className="mt-6 text-[0.6rem] font-code text-text-dim/50 tracking-widest uppercase">Secured by Stripe Terminal ⬡</p>
      </div>
    </section>
  );
}
