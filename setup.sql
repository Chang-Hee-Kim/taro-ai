-- Supabase Setup for Taro (Tarot Service)

-- 1. Create tarot_cards table
CREATE TABLE public.tarot_cards (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    suit TEXT, -- e.g., 'Major Arcana', 'Wands', 'Cups', 'Swords', 'Pentacles'
    number INTEGER, -- 0-21 for Major, 1-14 for Minor
    image_url TEXT,
    meaning_up TEXT NOT NULL,
    meaning_rev TEXT NOT NULL,
    description TEXT
);

-- 2. Create readings table
CREATE TABLE public.readings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL, -- Optional, for logged-in users
    question TEXT,
    drawn_cards JSONB NOT NULL, -- Array of card IDs and their orientation (upright/reversed)
    reading_result TEXT NOT NULL, -- The AI-generated reading
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Set up Row Level Security (RLS)
ALTER TABLE public.tarot_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.readings ENABLE ROW LEVEL SECURITY;

-- Allow public read access to tarot_cards
CREATE POLICY "Public profiles are viewable by everyone."
ON public.tarot_cards FOR SELECT
USING (true);

-- Allow public to insert readings (if you want anonymous users to get readings)
CREATE POLICY "Anyone can insert a reading"
ON public.readings FOR INSERT
WITH CHECK (true);

-- Allow users to view only their own readings (or public readings if user_id is null, depending on your auth strategy)
CREATE POLICY "Users can view their own readings"
ON public.readings FOR SELECT
USING (auth.uid() = user_id OR user_id IS NULL);

-- 4. Initial Seed Data (Example - Major Arcana 0-3)
INSERT INTO public.tarot_cards (name, suit, number, meaning_up, meaning_rev, description) VALUES
('The Fool', 'Major Arcana', 0, 'New beginnings, innocence, spontaneity, a free spirit.', 'Holding back, recklessness, risk-taking.', 'A young man stands on the edge of a cliff, looking up at the sky...'),
('The Magician', 'Major Arcana', 1, 'Manifestation, resourcefulness, power, inspired action.', 'Manipulation, poor planning, untapped talents.', 'The Magician points one hand to the sky and the other to the ground...'),
('The High Priestess', 'Major Arcana', 2, 'Intuition, sacred knowledge, divine feminine, the subconscious mind.', 'Secrets, disconnected from intuition, withdrawal and silence.', 'The High Priestess sits between the pillars of Solomon’s temple...'),
('The Empress', 'Major Arcana', 3, 'Femininity, beauty, nature, nurturing, abundance.', 'Creative block, dependence on others.', 'The Empress is a beautiful, full-figured woman with blonde hair...');
