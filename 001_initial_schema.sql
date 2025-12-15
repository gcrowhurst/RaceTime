-- Circuit Challenge Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  role TEXT CHECK (role IN ('teacher', 'student')) NOT NULL,
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  school_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Questions table
CREATE TABLE IF NOT EXISTS questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_text TEXT NOT NULL,
  image_url TEXT,
  options JSONB NOT NULL CHECK (jsonb_array_length(options) = 4),
  correct_answer INTEGER CHECK (correct_answer >= 0 AND correct_answer <= 3) NOT NULL,
  topic TEXT NOT NULL,
  difficulty TEXT CHECK (difficulty IN ('foundation', 'intermediate', 'advanced', 'expert')) NOT NULL,
  learning_outcome TEXT,
  explanation TEXT,
  time_limit INTEGER DEFAULT 30 CHECK (time_limit > 0),
  created_by UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  tags TEXT[] DEFAULT ARRAY[]::TEXT[]
);

-- Tracks table
CREATE TABLE IF NOT EXISTS tracks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced', 'expert')) NOT NULL,
  layout_data JSONB NOT NULL,
  thumbnail_url TEXT,
  total_checkpoints INTEGER NOT NULL,
  estimated_duration INTEGER, -- in minutes
  created_by UUID REFERENCES profiles(id) ON DELETE CASCADE,
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  tags TEXT[] DEFAULT ARRAY[]::TEXT[]
);

-- Sessions table
CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL CHECK (length(code) = 6),
  track_id UUID REFERENCES tracks(id) ON DELETE CASCADE NOT NULL,
  host_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  rules JSONB NOT NULL,
  status TEXT CHECK (status IN ('waiting', 'countdown', 'active', 'paused', 'finished')) DEFAULT 'waiting',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  started_at TIMESTAMP WITH TIME ZONE,
  finished_at TIMESTAMP WITH TIME ZONE
);

-- Session participants table
CREATE TABLE IF NOT EXISTS session_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL,
  vehicle_color TEXT NOT NULL,
  team_id TEXT,
  current_position INTEGER DEFAULT 1,
  current_lap INTEGER DEFAULT 0,
  checkpoints_passed INTEGER DEFAULT 0,
  correct_answers INTEGER DEFAULT 0,
  total_questions INTEGER DEFAULT 0,
  total_time_ms INTEGER DEFAULT 0,
  final_position INTEGER,
  achievements TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Question responses table
CREATE TABLE IF NOT EXISTS question_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE NOT NULL,
  participant_id UUID REFERENCES session_participants(id) ON DELETE CASCADE NOT NULL,
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE NOT NULL,
  answer_index INTEGER CHECK (answer_index >= 0 AND answer_index <= 3) NOT NULL,
  is_correct BOOLEAN NOT NULL,
  time_taken_ms INTEGER NOT NULL,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Achievements table
CREATE TABLE IF NOT EXISTS achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  rarity TEXT CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')) DEFAULT 'common'
);

-- User achievements table
CREATE TABLE IF NOT EXISTS user_achievements (
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, achievement_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_questions_topic ON questions(topic);
CREATE INDEX IF NOT EXISTS idx_questions_difficulty ON questions(difficulty);
CREATE INDEX IF NOT EXISTS idx_questions_created_by ON questions(created_by);
CREATE INDEX IF NOT EXISTS idx_tracks_difficulty ON tracks(difficulty);
CREATE INDEX IF NOT EXISTS idx_tracks_is_public ON tracks(is_public);
CREATE INDEX IF NOT EXISTS idx_sessions_code ON sessions(code);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(status);
CREATE INDEX IF NOT EXISTS idx_session_participants_session_id ON session_participants(session_id);
CREATE INDEX IF NOT EXISTS idx_question_responses_session_id ON question_responses(session_id);
CREATE INDEX IF NOT EXISTS idx_question_responses_participant_id ON question_responses(participant_id);

-- Enable Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- RLS Policies for questions
CREATE POLICY "Public questions are viewable by everyone" ON questions
  FOR SELECT USING (true);

CREATE POLICY "Teachers can create questions" ON questions
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'teacher'
    )
  );

CREATE POLICY "Teachers can update own questions" ON questions
  FOR UPDATE USING (created_by = auth.uid());

CREATE POLICY "Teachers can delete own questions" ON questions
  FOR DELETE USING (created_by = auth.uid());

-- RLS Policies for tracks
CREATE POLICY "Public tracks are viewable by everyone" ON tracks
  FOR SELECT USING (is_public = true OR created_by = auth.uid());

CREATE POLICY "Teachers can create tracks" ON tracks
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'teacher'
    )
  );

CREATE POLICY "Teachers can update own tracks" ON tracks
  FOR UPDATE USING (created_by = auth.uid());

CREATE POLICY "Teachers can delete own tracks" ON tracks
  FOR DELETE USING (created_by = auth.uid());

-- RLS Policies for sessions
CREATE POLICY "Session participants can view sessions" ON sessions
  FOR SELECT USING (
    host_id = auth.uid() OR
    EXISTS (
      SELECT 1 FROM session_participants
      WHERE session_id = sessions.id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Teachers can create sessions" ON sessions
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'teacher'
    )
  );

CREATE POLICY "Session hosts can update sessions" ON sessions
  FOR UPDATE USING (host_id = auth.uid());

-- RLS Policies for session_participants
CREATE POLICY "Participants can view session participants" ON session_participants
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM sessions
      WHERE id = session_id AND (
        host_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM session_participants sp
          WHERE sp.session_id = session_id AND sp.user_id = auth.uid()
        )
      )
    )
  );

CREATE POLICY "Anyone can join a session" ON session_participants
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Participants can update own record" ON session_participants
  FOR UPDATE USING (user_id = auth.uid());

-- RLS Policies for question_responses
CREATE POLICY "Participants can view own responses" ON question_responses
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM session_participants
      WHERE id = participant_id AND user_id = auth.uid()
    ) OR
    EXISTS (
      SELECT 1 FROM sessions
      WHERE id = session_id AND host_id = auth.uid()
    )
  );

CREATE POLICY "Participants can insert responses" ON question_responses
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM session_participants
      WHERE id = participant_id AND user_id = auth.uid()
    )
  );

-- RLS Policies for achievements
CREATE POLICY "Everyone can view achievements" ON achievements
  FOR SELECT USING (true);

-- RLS Policies for user_achievements
CREATE POLICY "Users can view own achievements" ON user_achievements
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "System can insert achievements" ON user_achievements
  FOR INSERT WITH CHECK (true);

-- Insert default achievements
INSERT INTO achievements (code, name, description, icon, rarity) VALUES
  ('perfect_lap', 'Perfect Lap', 'Answer all questions correctly in a single lap', '🏆', 'rare'),
  ('speed_demon', 'Speed Demon', 'Complete the fastest single lap', '🚀', 'common'),
  ('knowledge_king', 'Knowledge Champion', 'Achieve the highest accuracy in a session', '🧠', 'rare'),
  ('comeback_champion', 'Comeback Champion', 'Finish top 3 after starting in last place', '💪', 'epic'),
  ('sharpshooter', 'Sharpshooter', 'Answer 5 consecutive questions correctly', '🎯', 'common'),
  ('team_player', 'Team Player', 'Help your team win in team mode', '🤝', 'common'),
  ('power_user', 'Power User', 'Use all power-up types in a single race', '⚡', 'rare'),
  ('subject_expert', 'Subject Expert', 'Achieve 100% accuracy in a specific topic', '📚', 'epic')
ON CONFLICT (code) DO NOTHING;

-- Create a function to generate unique session codes
CREATE OR REPLACE FUNCTION generate_session_code()
RETURNS TEXT AS $$
DECLARE
  chars TEXT := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  result TEXT := '';
  i INTEGER;
BEGIN
  FOR i IN 1..6 LOOP
    result := result || substr(chars, floor(random() * length(chars) + 1)::INTEGER, 1);
  END LOOP;
  RETURN result;
END;
$$ LANGUAGE plpgsql;

-- Create a trigger to auto-generate session codes
CREATE OR REPLACE FUNCTION auto_generate_session_code()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.code IS NULL THEN
    NEW.code := generate_session_code();
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_auto_generate_session_code
  BEFORE INSERT ON sessions
  FOR EACH ROW
  EXECUTE FUNCTION auto_generate_session_code();

-- Create a function to update session status when all participants are ready
CREATE OR REPLACE FUNCTION check_all_participants_ready()
RETURNS TRIGGER AS $$
DECLARE
  total_participants INTEGER;
  ready_participants INTEGER;
BEGIN
  -- Count total and ready participants
  SELECT COUNT(*) INTO total_participants
  FROM session_participants
  WHERE session_id = NEW.session_id;
  
  SELECT COUNT(*) INTO ready_participants
  FROM session_participants
  WHERE session_id = NEW.session_id AND is_ready = true;
  
  -- If all participants are ready, update session status
  IF total_participants = ready_participants AND ready_participants > 0 THEN
    UPDATE sessions
    SET status = 'countdown'
    WHERE id = NEW.session_id AND status = 'waiting';
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Note: Uncomment this trigger if you want auto-start functionality
-- CREATE TRIGGER trigger_check_participants_ready
--   AFTER UPDATE ON session_participants
--   FOR EACH ROW
--   EXECUTE FUNCTION check_all_participants_ready();

-- Grant necessary permissions
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL TABLES IN SCHEMA public TO anon, authenticated;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO anon, authenticated;

-- Complete!
-- Your database is now ready for Circuit Challenge!
