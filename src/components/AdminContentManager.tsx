'use client';

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminContentManager() {
  const [tracks, setTracks] = useState<any[]>([]);
  const [videos, setVideos] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'tracks'|'videos'>('tracks');
  const [isLoading, setIsLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState<string|null>(null);

  useEffect(() => {
    fetchContent();
  }, [activeTab]);

  const fetchContent = async () => {
    setIsLoading(true);
    const { data } = await supabase
      .from(activeTab)
      .select('*')
      .order('created_at', { ascending: false });
    
    if (activeTab === 'tracks') setTracks(data || []);
    else setVideos(data || []);
    
    setIsLoading(false);
  };

  const handleDelete = async (id: string, url: string) => {
    // 1. Delete from storage if it's a Supabase storage URL
    if (url.includes('supabase.co/storage/v1/object/public/assets/')) {
      const fileName = url.split('/').pop();
      if (fileName) {
        await supabase.storage.from('assets').remove([fileName]);
      }
    }

    // 2. Delete from DB
    await supabase.from(activeTab).delete().eq('id', id);
    setDeleteConfirm(null);
    fetchContent();
  };

  const renderList = (items: any[]) => {
    if (isLoading) return <div className="p-4 text-center text-tq animate-pulse text-xs">Loading data...</div>;
    if (items.length === 0) return <div className="p-4 text-center text-text-dim text-xs">No entries found.</div>;

    return (
      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
        {items.map(item => (
          <div key={item.id} className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded hover:bg-white/10 transition-colors">
            <div className="min-w-0 flex-1">
              <div className="text-sm font-display text-white truncate">{item.title}</div>
              <div className="text-[0.6rem] text-text-dim font-code truncate mt-1">{item.audio_url || item.video_url}</div>
            </div>
            {deleteConfirm === item.id ? (
              <div className="flex gap-2 ml-4">
                <button onClick={() => handleDelete(item.id, item.audio_url || item.video_url)} className="text-[0.6rem] bg-mg/20 text-mg px-2 py-1 rounded hover:bg-mg hover:text-white transition-colors">Confirm</button>
                <button onClick={() => setDeleteConfirm(null)} className="text-[0.6rem] bg-white/10 text-text-dim px-2 py-1 rounded hover:bg-white/20 transition-colors">Cancel</button>
              </div>
            ) : (
              <button 
                onClick={() => setDeleteConfirm(item.id)}
                className="ml-4 text-[0.8rem] text-white/30 hover:text-mg transition-colors"
                title="Delete"
              >
                🗑
              </button>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="card p-6 bg-black/40 border border-tq/20 rounded-xl flex flex-col h-[450px]">
      <div className="flex justify-between items-start mb-6 shrink-0">
        <div>
          <h3 className="text-white font-bold text-sm tracking-widest uppercase">Content Manager</h3>
          <p className="text-[0.6rem] text-text-dim uppercase mt-1">Live Database CRUD</p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => setActiveTab('tracks')} className={`text-[0.6rem] px-3 py-1 rounded border transition-all ${activeTab === 'tracks' ? 'bg-tq/20 border-tq text-tq' : 'bg-white/5 border-white/10 text-text-dim'}`}>TRACKS</button>
           <button onClick={() => setActiveTab('videos')} className={`text-[0.6rem] px-3 py-1 rounded border transition-all ${activeTab === 'videos' ? 'bg-mg/20 border-mg text-mg' : 'bg-white/5 border-white/10 text-text-dim'}`}>VIDEOS</button>
        </div>
      </div>

      <div className="grow overflow-hidden flex flex-col">
        {renderList(activeTab === 'tracks' ? tracks : videos)}
      </div>
      
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: var(--tq-dim); border-radius: 4px; }
      `}</style>
    </div>
  );
}
