-- Database Schema for Quantum Soul Artist Universe
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tracks Information
CREATE TABLE tracks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  artist TEXT DEFAULT 'Toêmaæz',
  genre TEXT,
  bpm INTEGER,
  audio_url TEXT NOT NULL,
  artwork_url TEXT,
  is_featured BOOLEAN DEFAULT false,
  release_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Videos & Clips
CREATE TABLE videos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  video_url TEXT NOT NULL,
  thumbnail_url TEXT,
  category TEXT DEFAULT 'music-video',
  is_loopable BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Blog/News Posts
CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  tags TEXT[],
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Gallery Assets
CREATE TABLE gallery (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT,
  image_url TEXT NOT NULL,
  type TEXT DEFAULT 'image', -- 'image' or 'video'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Site Settings
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS (Row Level Security)
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Read Access for everyone
CREATE POLICY "Allow public read-only access" ON tracks FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access" ON videos FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access" ON posts FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access" ON gallery FOR SELECT USING (true);
CREATE POLICY "Allow public read-only access" ON settings FOR SELECT USING (true);
