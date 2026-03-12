'use client';

import React, { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAudio, type Track } from '@/context/AudioContext';
import Cosmos from "@/components/Cosmos";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import NewsTicker from "@/components/NewsTicker";
import Visualizer from "@/components/Visualizer";
import TrackCard from "@/components/TrackCard";
import VideoPlaylist from "@/components/VideoPlaylist";
import VideoLooper from "@/components/VideoLooper";
import GlobalPlayer from "@/components/GlobalPlayer";
import AdminGate from "@/components/AdminGate";
import AdminUploader from "@/components/AdminUploader";
import AdminSectionBuilder from "@/components/AdminSectionBuilder";
import AdminContentManager from "@/components/AdminContentManager";
import CosmicGuide from "@/components/CosmicGuide";
import TipJar from "@/components/TipJar";
import Shop from "@/components/Shop";
import MosaicLayout, { MosaicItem } from "@/components/MosaicLayout";
import { QuoteBlock, ImageGalleryBlock, AffiliateAdBlock, MiniPlayerBlock } from "@/components/MosaicBlocks";
import { SeedOfLife, Merkaba, MetatronsCube } from "@/components/SacredGeometry";

/* ── Hardcoded local tracks (always available, no DB needed) ── */
const LOCAL_TRACKS: Track[] = [
  { title: "Quantum Soul", audio_url: "/assets/audio/QUANTUM SOUL.mp3", genre: "Futuristic Bass", bpm: 128 },
  { title: "Mandelbrot Mind", audio_url: "/assets/audio/MANDELBROT MIND (2).mp3", genre: "Sacred Geometry EDM", bpm: 140 },
  { title: "Quantum Soul (Remix)", audio_url: "/assets/audio/QUANTUM SOUL (2).mp3", genre: "Quantum Trap", bpm: 150 },
  { title: "The Drive", audio_url: "/assets/audio/_The Drive (Proving 'Em Wrong)_ (1).mp3", genre: "Progressive Bass", bpm: 126 },
  { title: "Verse 1", audio_url: "/assets/audio/(Verse 1) (1).mp3", genre: "Deep Dub", bpm: 110 },
  { title: "Quantum Reality", audio_url: "/assets/audio/QUANTUM SOUL (2) (1).mp3", genre: "Experimental", bpm: 135 },
];

/* ── Mosaic Interlude Data ── */
const MOSAIC_ENTRY: MosaicItem[] = [
  { type: 'quote', size: 'medium', content: <QuoteBlock text="The universe is built on frequencies. Tune your mind." mood="cosmic" /> },
  { type: 'track', size: 'small', content: <MiniPlayerBlock trackName="Mandelbrot Mind" bpm="140" /> },
  { type: 'image', size: 'tall', content: <ImageGalleryBlock title="Sacred Geometry" images={['/assets/img/merch_hoodie.png']} /> },
  { type: 'quote', size: 'wide', content: <QuoteBlock text="To manifest the quantum soul is to dance on the edge of the void." mood="rave" /> },
];

const MOSAIC_MID: MosaicItem[] = [
  { type: 'ad', size: 'small', content: <AffiliateAdBlock title="Free VSTs" description="Download the Essential Bass plugin pack." url="#" badge="FREE" platform="splice" /> },
  { type: 'gallery', size: 'large', content: <ImageGalleryBlock title="Women of the Rave" images={['/assets/img/merch_hoodie.png']} /> },
  { type: 'quote', size: 'medium', content: <QuoteBlock text="Chaos is merely an order we don't yet understand." author="Timmy Solis" mood="stoic" /> },
  { type: 'track', size: 'wide', content: <MiniPlayerBlock trackName="The Drive (Unreleased)" bpm="126" /> },
];

export default function Home() {
  const { setPlaylist } = useAudio();
  const [tracks, setTracks] = useState<Track[]>(LOCAL_TRACKS);
  const [videos, setVideos] = useState<any[]>([]);
  const [activeSections] = useState<string[]>([
    'hero', 'visualizer', 'tracks', 'videos', 'shop', 'support', 'bio', 'contact'
  ]);

  /* ── Merge DB tracks on top of local fallback ── */
  useEffect(() => {
    async function fetchData() {
      try {
        const { data: dbTracks } = await supabase
          .from('tracks').select('*')
          .order('created_at', { ascending: false });

        if (dbTracks && dbTracks.length > 0) {
          // DB tracks first, then local fallbacks
          const merged = [...dbTracks, ...LOCAL_TRACKS];
          setTracks(merged);
          setPlaylist(merged);
        } else {
          setPlaylist(LOCAL_TRACKS);
        }

        const { data: dbVideos } = await supabase
          .from('videos').select('*')
          .order('created_at', { ascending: false });
        if (dbVideos) setVideos(dbVideos);
      } catch {
        // Supabase offline — just use local tracks
        setPlaylist(LOCAL_TRACKS);
      }
    }
    fetchData();
  }, [setPlaylist]);

  const show = (id: string) => activeSections.includes(id);

  return (
    <main className="relative min-h-screen">
      {/* ── Admin Panel (PIN-gated) ── */}
      <AdminGate>
        <div className="card p-6 bg-tq/10 border-tq/30 text-tq font-code text-xs mb-6 col-span-1 lg:col-span-3">
          <div className="flex items-center gap-3">
            <span className="animate-pulse">●</span>
            <span>QUANTUM TERMINAL V1.0 // CONNECTION: STABLE</span>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <AdminUploader />
          <AdminSectionBuilder />
          <AdminContentManager />
        </div>
      </AdminGate>

      {/* ── Cosmos background ── */}
      <Cosmos />
      <Navbar />

      <div className="relative z-10 overflow-hidden">
        
        {/* Sacred Geometry Background Elements */}
        <div className="absolute top-[15%] left-[-15%] w-[800px] h-[800px] text-tq opacity-10 pointer-events-none z-0 mix-blend-screen hidden md:block">
          <SeedOfLife />
        </div>
        <div className="absolute top-[45%] right-[-10%] w-[600px] h-[600px] text-mg opacity-[0.07] pointer-events-none z-0 mix-blend-screen hidden lg:block">
          <MetatronsCube />
        </div>
        <div className="absolute bottom-[20%] left-[-5%] w-[400px] h-[400px] text-tq opacity-10 pointer-events-none z-0 mix-blend-screen hidden md:block">
          <Merkaba />
        </div>

        {show('hero') && <Hero />}
        
        {/* First Mosaic Interlude */}
        <MosaicLayout items={MOSAIC_ENTRY} />

        <NewsTicker />
        {show('visualizer') && <Visualizer />}

        {/* ── Track Library ── */}
        {show('tracks') && (
          <section id="tracks" className="section-gap section-pad max-w-[1400px] mx-auto section-fade-in section-divider">
            <div className="section-header">
              <span className="section-tag">// Track Library</span>
              <h2 className="section-title">Featured <span>Tracks</span></h2>
              <div className="section-line"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tracks.map((track, i) => (
                <TrackCard
                  key={track.audio_url}
                  title={track.title}
                  audio_url={track.audio_url}
                  genre={track.genre}
                  bpm={track.bpm}
                  number={(i + 1).toString().padStart(2, '0')}
                />
              ))}
            </div>
          </section>
        )}

        {/* Second Mosaic Interlude */}
        <MosaicLayout items={MOSAIC_MID} />

        {/* ── Videos ── */}
        {show('videos') && (
          <>
            <VideoPlaylist items={videos} />
            <VideoLooper />
          </>
        )}

        {show('shop') && <Shop />}
        {show('support') && <TipJar />}

        {/* ── Bio ── */}
        {show('bio') && (
          <section id="bio" className="section-gap section-pad max-w-[1200px] mx-auto text-center section-divider px-6 md:px-12">
            <div className="section-header items-center">
              <span className="section-tag">// The Artist</span>
              <h2 className="section-title">About <span>Toêmaæz</span></h2>
              <div className="section-line mx-auto"></div>
            </div>
            
            <div className="group relative mt-8 text-left">
              <div className="absolute -inset-1 bg-gradient-to-r from-tq via-mg to-cv rounded-3xl blur-md opacity-15 group-hover:opacity-25 transition duration-1000"></div>
              
              {/* Unified Card */}
              <div className="relative bg-bg-deep/80 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 shadow-2xl">
                
                {/* Text Side (Left) */}
                <div className="lg:w-3/5 flex flex-col justify-center text-center lg:text-left">
                  <p className="font-display text-[1.1rem] md:text-[1.25rem] leading-relaxed text-white tracking-wide mb-6">
                    Thomas Solis, known professionally as <span className="text-transparent bg-clip-text bg-gradient-to-r from-tq to-white font-black drop-shadow-[0_0_12px_rgba(0,255,231,0.5)] uppercase tracking-widest text-xl">Toêmaæz</span>, is a visionary producer and visual artist exploring the intersection of sacred geometry, quantum physics, and heavy electronic music.
                  </p>
                  <p className="text-[0.95rem] leading-relaxed text-text-dim mb-10 font-light max-w-lg mx-auto lg:mx-0">
                    His &quot;Quantum Soul&quot; project is an immersive experience designed to bridge the gap between digital soundscapes and ancient symbolic wisdom, channeling raw frequencies into art.
                  </p>
                  <div className="flex justify-center lg:justify-start gap-8 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    <span className="text-3xl drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">⚡</span>
                    <span className="text-3xl drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">💠</span>
                    <span className="text-3xl drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">✨</span>
                    <span className="text-3xl drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">🌀</span>
                  </div>
                </div>

                {/* Image Side (Right) */}
                <div className="lg:w-2/5 w-full flex justify-center">
                  <div className="relative w-full max-w-[350px]">
                    {/* Inner Image Glow */}
                    <div className="absolute -inset-3 bg-gradient-to-tr from-tq via-transparent to-mg rounded-2xl blur-xl opacity-40 group-hover:opacity-70 transition duration-1000 mix-blend-screen"></div>
                    
                    {/* Image */}
                    <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-[0_0_30px_rgba(0,255,231,0.15)] group-hover:shadow-[0_0_50px_rgba(0,255,231,0.3)] group-hover:border-tq/50 transition-all duration-700 bg-black">
                      <img 
                        src="/assets/img/thomas_portrait.jpg" 
                        alt="Thomas Solis - Toêmaæz"
                        className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] saturate-[1.1] transition-all duration-700 aspect-[4/5]"
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
        )}

        {/* ── Contact ── */}
        {show('contact') && (
          <section id="contact" className="section-gap section-pad max-w-[800px] mx-auto text-center section-divider mb-24">
            <div className="section-header items-center">
              <span className="section-tag">// Transmission</span>
              <h2 className="section-title">Get in <span>Touch</span></h2>
              <div className="section-line mx-auto"></div>
            </div>
            <p className="text-text-dim text-[0.95rem] leading-relaxed mb-12 text-balance">
              For bookings, collaborations, or cosmic inquiries:<br />
              <span className="text-tq font-code mt-4 block text-lg">symmetry0fx@gmail.com</span>
            </p>
            <div className="flex justify-center gap-5 flex-wrap">
              <a href="mailto:symmetry0fx@gmail.com" className="btn-neon btn-neon-tq">Send Transmission</a>
              <a href="#" className="btn-neon btn-neon-mg">View Press Kit</a>
            </div>
          </section>
        )}

        <footer className="section-gap section-pad text-center border-t border-white/5 bg-black/20 mb-20">
          <div className="font-display text-[0.8rem] tracking-[0.3em] text-white/40 uppercase mb-5">
            © 2026 Toêmaæz — Quantum Soul Universe
          </div>
          <div className="flex justify-center gap-8 opacity-30">
            {['IG', 'TW', 'SC', 'YT', 'SP'].map(s => (
              <span key={s} className="font-code text-[0.65rem] hover:text-tq cursor-pointer transition-colors">{s}</span>
            ))}
          </div>
        </footer>
      </div>

      <GlobalPlayer />
      <CosmicGuide />
    </main>
  );
}
