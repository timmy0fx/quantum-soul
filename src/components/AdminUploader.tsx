'use client';

import React, { useState, useRef } from 'react';
import { supabase } from '@/lib/supabase';

export default function AdminUploader() {
  const [isUploading, setIsUploading] = useState(false);
  const [status, setStatus] = useState('');
  const [type, setType] = useState<'tracks' | 'videos'>('tracks');
  const [title, setTitle] = useState('');
  const [linkMode, setLinkMode] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const processUpload = async (fileOrUrl: File | string, customTitle: string) => {
    try {
      let publicUrl = '';
      if (typeof fileOrUrl === 'string') {
        publicUrl = fileOrUrl; // It's a direct URL
      } else {
        const file = fileOrUrl;
        const fileName = `${Date.now()}_${file.name}`;
        const { error: storageError } = await supabase.storage
          .from('assets')
          .upload(fileName, file);

        if (storageError) throw storageError;

        const { data } = supabase.storage
          .from('assets')
          .getPublicUrl(fileName);
        
        publicUrl = data.publicUrl;
      }

      const dbPayload = type === 'tracks' 
        ? { title: customTitle, audio_url: publicUrl, artist: 'Toêmaæz' }
        : { title: customTitle, video_url: publicUrl };

      const { error: dbError } = await supabase
        .from(type)
        .insert([dbPayload]);

      if (dbError) throw dbError;
      return true;
    } catch (err: any) {
      console.error(err);
      throw new Error(err.message || 'Upload failed');
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement> | React.DragEvent) => {
    let file: File | null = null;
    
    if ('dataTransfer' in e) {
       file = e.dataTransfer.files?.[0];
    } else {
       file = (e.target as HTMLInputElement).files?.[0] || null;
    }
    
    if (!file || !title) {
       setStatus('Please provide a title first.');
       return;
    }

    setIsUploading(true);
    setStatus(`Uploading ${file.name}...`);

    try {
      await processUpload(file, title);
      setStatus(`Successfully deployed ${title}!`);
      setTitle('');
    } catch (err: any) {
      setStatus(`Error: ${err.message}`);
    } finally {
      setIsUploading(false);
      setIsDragging(false);
    }
  };

  const handleLinkSubmit = async () => {
    if (!urlInput || !title) {
       setStatus('Please provide a title and URL.');
       return;
    }
    setIsUploading(true);
    setStatus('Linking URL to database...');
    
    try {
      await processUpload(urlInput, title);
      setStatus(`Successfully linked ${title}!`);
      setTitle('');
      setUrlInput('');
    } catch (err: any) {
      setStatus(`Error: ${err.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="card p-6 bg-black/40 border border-tq/20 rounded-xl flex flex-col h-[450px]">
      <div className="flex justify-between items-start mb-6 shrink-0">
        <div>
          <h3 className="text-white font-bold text-sm tracking-widest uppercase">Multi Uploader</h3>
          <p className="text-[0.6rem] text-text-dim uppercase mt-1">Files &amp; External Links</p>
        </div>
        <div className="flex flex-col gap-2 items-end">
          <div className="flex gap-2">
             <button onClick={() => setType('tracks')} className={`text-[0.6rem] px-3 py-1 rounded border transition-all ${type === 'tracks' ? 'bg-tq/20 border-tq text-tq' : 'bg-white/5 border-white/10 text-text-dim'}`}>TRACK</button>
             <button onClick={() => setType('videos')} className={`text-[0.6rem] px-3 py-1 rounded border transition-all ${type === 'videos' ? 'bg-mg/20 border-mg text-mg' : 'bg-white/5 border-white/10 text-text-dim'}`}>VIDEO</button>
          </div>
          <button 
             onClick={() => setLinkMode(!linkMode)} 
             className="text-[0.55rem] tracking-widest uppercase text-text-dim hover:text-white"
          >
            Switch to {linkMode ? 'File Upload' : 'URL Link'}
          </button>
        </div>
      </div>

      <div className="grow flex flex-col justify-center">
        <input 
          type="text" 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="ENTER MEDIA TITLE"
          className="w-full bg-white/5 border border-white/10 p-2.5 rounded font-code text-[0.7rem] text-white focus:border-tq/50 outline-none mb-4"
        />

        {linkMode ? (
          <div className="flex flex-col gap-3">
            <input 
              type="text" 
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="PASTE EXTERNAL URL (e.g. YouTube, Soundcloud)"
              className="w-full bg-white/5 border border-white/10 p-2.5 rounded font-code text-[0.7rem] text-white focus:border-tq/50 outline-none"
            />
            <button 
              onClick={handleLinkSubmit}
              disabled={isUploading || !title || !urlInput}
              className="w-full py-2 bg-tq/10 border border-tq/50 text-tq rounded font-code text-[0.7rem] uppercase hover:bg-tq hover:text-black transition-all disabled:opacity-50"
            >
              {isUploading ? 'LINKING...' : 'SAVE LINK'}
            </button>
          </div>
        ) : (
          <div 
            className={`relative group p-8 border-2 border-dashed rounded-lg text-center transition-all cursor-pointer grow flex flex-col items-center justify-center
              ${isDragging ? 'bg-tq/10 border-tq' : 'border-white/10 hover:bg-white/5 hover:border-tq/40'}`}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleFileUpload(e); }}
          >
            <input 
              type="file" 
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" 
              onChange={handleFileUpload}
              disabled={isUploading || !title}
            />
            <div className="mb-2 text-3xl group-hover:scale-110 transition-transform">
              {isUploading ? '⏳' : (isDragging ? '🛸' : '📥')}
            </div>
            <div className="text-[0.65rem] font-code text-text-dim uppercase tracking-wider">
              {isUploading ? 'TRANSMITTING...' : (title ? 'Drag & Drop or Click' : 'Title Required First')}
            </div>
          </div>
        )}

        {status && <div className="mt-4 p-2 bg-white/5 rounded text-[0.65rem] font-code text-tq truncate border border-tq/10 text-center">{status}</div>}
      </div>
    </div>
  );
}
