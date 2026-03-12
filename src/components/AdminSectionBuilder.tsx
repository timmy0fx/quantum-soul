'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

const SECTIONS = [
  { id: 'hero', label: 'Hero / Branding', icon: '✨' },
  { id: 'visualizer', label: 'Audio Engine', icon: '📊' },
  { id: 'tracks', label: 'Track Library', icon: '🎵' },
  { id: 'videos', label: 'Video Showcase', icon: '📹' },
  { id: 'shop', label: 'Physical Artifacts', icon: '📦' },
  { id: 'bio', label: 'Artist Bio', icon: '👤' },
  { id: 'contact', label: 'Contact Module', icon: '✉️' },
];

export default function AdminSectionBuilder() {
  const [activeSections, setActiveSections] = useState<string[]>(SECTIONS.map(s => s.id));
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function fetchLayout() {
      const { data, error } = await supabase
        .from('settings')
        .select('value')
        .eq('key', 'layout')
        .single();
      
      if (data?.value?.active) {
        setActiveSections(data.value.active);
      }
    }
    fetchLayout();
  }, []);

  const toggleSection = (id: string) => {
    setActiveSections(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const saveLayout = async () => {
    setIsSaving(true);
    try {
      const { error } = await supabase
        .from('settings')
        .upsert({ key: 'layout', value: { active: activeSections } });
      
      if (error) throw error;
      alert('Layout transmission successful.');
    } catch (err: any) {
      alert(`Sync Error: ${err.message}`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="card p-6 bg-black/40 border border-tq/20 rounded-xl h-full">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-white font-bold text-sm tracking-widest uppercase">Dynamic Layout</h3>
          <p className="text-[0.6rem] text-text-dim uppercase mt-1">Manage Site Sections & Visibility</p>
        </div>
        <div className="text-[1.5rem] opacity-30">🔳</div>
      </div>

      <div className="space-y-2">
        {SECTIONS.map((sec) => (
          <div 
            key={sec.id} 
            className={`flex items-center justify-between p-3 rounded border transition-all ${activeSections.includes(sec.id) ? 'bg-tq/5 border-tq/30 text-white' : 'bg-white/5 border-white/5 text-text-dim opacity-50'}`}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm">{sec.icon}</span>
              <span className="font-display text-[0.7rem] uppercase tracking-wider">{sec.label}</span>
            </div>
            <button 
              onClick={() => toggleSection(sec.id)}
              className={`w-10 h-5 rounded-full relative transition-all ${activeSections.includes(sec.id) ? 'bg-tq/40' : 'bg-white/10'}`}
            >
              <div className={`absolute top-1 w-3 h-3 rounded-full transition-all ${activeSections.includes(sec.id) ? 'right-1 bg-tq shadow-[0_0_8px_var(--tq-glow)]' : 'left-1 bg-text-dim'}`}></div>
            </button>
          </div>
        ))}
      </div>

      <button 
        onClick={saveLayout}
        disabled={isSaving}
        className="w-full mt-6 py-3 bg-white/10 border border-white/10 rounded font-code text-[0.6rem] tracking-[0.2em] text-white uppercase hover:bg-tq hover:text-black hover:border-tq transition-all disabled:opacity-50"
      >
        {isSaving ? 'SYNCING...' : 'Save Layout State'}
      </button>
    </div>
  );
}
