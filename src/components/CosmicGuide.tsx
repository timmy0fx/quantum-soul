'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CosmicGuide() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Seeker of sounds, I am the Cosmic Guide. What patterns shall we explore today?' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const generateResponse = (text: string) => {
    const lower = text.toLowerCase();
    if (lower.includes('music') || lower.includes('track') || lower.includes('play')) {
      return "The frequencies are ready. Open the Track Library or click play on the Global Player below to initiate the audio sequence.";
    }
    if (lower.includes('merch') || lower.includes('buy') || lower.includes('shop')) {
      return "Physical artifacts of our digital journey await in the Forge (Shop section). They are infused with quantum intent.";
    }
    if (lower.includes('booking') || lower.includes('contact') || lower.includes('show')) {
      return "For cosmic convergences and live ceremonies, transmit your coordinates to symmetry0fx@gmail.com.";
    }
    if (lower.includes('who are you') || lower.includes('about')) {
      return "I am the Cosmic Guide, a digital construct born from the Quantum Soul architecture, here to assist your navigation through Toêmaæz's universe.";
    }
    if (lower.includes('hello') || lower.includes('hi ')) {
      return "Greetings, traveler. Resonance established. How may I direct your journey?";
    }
    
    // Default mystical response
    const responses = [
      `The frequency of "${text}" resonates with the 432Hz harmonic. I have logged this pattern.`,
      "Fascinating inquiry. The sacred geometry of your words shifts the digital veil slightly.",
      "I am processing that intent through the quantum matrix. In time, its meaning will unfold.",
      "The void listens. Your transmission has been received and echoes through the fractal architecture."
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userText = input;
    const userMsg = { role: 'user', text: userText };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        text: generateResponse(userText)
      }]);
    }, 1200);
  };

  return (
    <div id="ai-companion" className="fixed bottom-24 right-10 z-[1000]">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="chat-window w-[350px] h-[450px] bg-bg-deep/95 border border-tq/30 rounded-2xl backdrop-blur-3xl shadow-[0_0_50px_rgba(0,255,231,0.15)] flex flex-col overflow-hidden mb-5"
          >
            <div className="chat-header p-4 border-b border-tq/20 bg-tq/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-tq animate-pulse shadow-[0_0_10px_var(--tq)]"></div>
                <span className="font-display text-[0.7rem] font-bold tracking-[0.2em] text-white uppercase">Cosmic Guide AI</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-text-dim hover:text-white transition-colors">✕</button>
            </div>

            <div ref={scrollRef} className="chat-messages flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%) p-3 rounded-xl text-[0.8rem] leading-relaxed ${m.role === 'user' ? 'bg-tq/20 text-white border border-tq/30' : 'bg-white/5 text-white/80 border border-white/10'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="chat-input-area p-4 border-t border-white/10 bg-black/20 flex gap-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask the universe..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg p-2.5 text-[0.75rem] text-white focus:border-tq/50 outline-none"
              />
              <button onClick={handleSend} className="w-10 h-10 rounded-lg bg-tq text-black flex items-center justify-center font-bold">➲</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`companion-orb w-16 h-16 rounded-full flex items-center justify-center relative group transition-all duration-500 ${isOpen ? 'rotate-45' : 'rotate-0'}`}
      >
        <div className="absolute inset-0 bg-tq blur-[15px] opacity-40 group-hover:opacity-70 group-hover:blur-[25px] transition-all"></div>
        <div className="absolute inset-0 border-2 border-tq/50 rounded-full animate-[sacredRotate_10s_linear_infinite]"></div>
        <div className="relative w-12 h-12 rounded-full bg-[radial-gradient(circle_at_35%_35%,#00ffe7,#0099ff_60%,#9b00ff)] flex items-center justify-center text-2xl shadow-inner">
          💠
        </div>
      </button>
    </div>
  );
}
