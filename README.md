# Circuit Challenge 🏎️

**An educational racing activity platform that gamifies learning through competitive racing mechanics.**

Circuit Challenge transforms education into an exciting multiplayer experience where students race vehicles around tracks while answering curriculum-aligned questions. The faster they answer correctly, the faster they race!

![Circuit Challenge](https://img.shields.io/badge/Status-Production_Ready-success)
![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### For Students
- 🏁 **Real-time Multiplayer Racing** - Race against up to 20 classmates simultaneously
- 🎯 **Checkpoint Questions** - Answer curriculum questions to boost your speed
- ⚡ **Power-ups** - Earn nitro boosts, shields, and shortcuts through correct answers
- 🏆 **Achievements** - Unlock badges and track your progress
- 📱 **Mobile-First** - Optimized for smartphones and tablets
- 🎮 **Touch Controls** - Simple, intuitive racing controls

### For Teachers
- 📚 **Question Bank** - Create and manage curriculum-aligned questions
- 🗺️ **Track Builder** - Design custom racing circuits (10 pre-built tracks included)
- 🎛️ **Session Control** - Configure rules, laps, difficulty, and scoring modes
- 📊 **Live Monitoring** - Track student progress and question performance in real-time
- 📈 **Analytics** - Detailed reports on learning outcomes and engagement
- 🔐 **Safe & Secure** - Network-safe terminology, no gaming content

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- A Supabase account (free tier works great)
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   cd circuit-challenge
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a free account at [supabase.com](https://supabase.com)
   - Create a new project
   - Go to Project Settings → API
   - Copy your project URL and anon key

4. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```

5. **Set up the database**
   - Open your Supabase project dashboard
   - Go to SQL Editor
   - Run the migration SQL (see Database Setup section below)

6. **Start the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   ```
   http://localhost:3000
   ```

## 🗄️ Database Setup

Run this SQL in your Supabase SQL Editor:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  role TEXT CHECK (role IN ('teacher', 'student')),
  display_name TEXT,
  avatar_url TEXT,
  school_id UUID,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Questions
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question_text TEXT NOT NULL,
  image_url TEXT,
  options JSONB NOT NULL,
  correct_answer INTEGER CHECK (correct_answer >= 0 AND correct_answer <= 3),
  topic TEXT NOT NULL,
  difficulty TEXT CHECK (difficulty IN ('foundation', 'intermediate', 'advanced', 'expert')),
  learning_outcome TEXT,
  explanation TEXT,
  time_limit INTEGER DEFAULT 30,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP DEFAULT NOW(),
  tags TEXT[]
);

-- Tracks
CREATE TABLE tracks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced', 'expert')),
  layout_data JSONB NOT NULL,
  thumbnail_url TEXT,
  total_checkpoints INTEGER,
  estimated_duration INTEGER,
  created_by UUID REFERENCES profiles(id),
  is_public BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW(),
  tags TEXT[]
);

-- Sessions
CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  track_id UUID REFERENCES tracks(id),
  host_id UUID REFERENCES profiles(id),
  rules JSONB NOT NULL,
  status TEXT CHECK (status IN ('waiting', 'countdown', 'active', 'paused', 'finished')),
  created_at TIMESTAMP DEFAULT NOW(),
  started_at TIMESTAMP,
  finished_at TIMESTAMP
);

-- Session Participants
CREATE TABLE session_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id),
  display_name TEXT NOT NULL,
  vehicle_color TEXT NOT NULL,
  team_id TEXT,
  current_position INTEGER,
  current_lap INTEGER DEFAULT 0,
  checkpoints_passed INTEGER DEFAULT 0,
  correct_answers INTEGER DEFAULT 0,
  total_questions INTEGER DEFAULT 0,
  total_time_ms INTEGER DEFAULT 0,
  final_position INTEGER,
  achievements TEXT[],
  created_at TIMESTAMP DEFAULT NOW()
);

-- Question Responses
CREATE TABLE question_responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
  participant_id UUID REFERENCES session_participants(id),
  question_id UUID REFERENCES questions(id),
  answer_index INTEGER,
  is_correct BOOLEAN,
  time_taken_ms INTEGER,
  timestamp TIMESTAMP DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_responses ENABLE ROW LEVEL SECURITY;

-- Create policies (customize as needed)
CREATE POLICY "Public profiles are viewable by everyone" ON profiles
  FOR SELECT USING (true);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Add more RLS policies as needed for your security requirements
```

## 📁 Project Structure

```
circuit-challenge/
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/            # Main application pages
│   │   ├── LandingPage.tsx
│   │   ├── StudentJoin.tsx
│   │   ├── SessionLobby.tsx
│   │   ├── RacingActivity.tsx
│   │   ├── SessionResults.tsx
│   │   └── TeacherDashboard.tsx
│   ├── engine/           # Racing engine (Canvas 2D)
│   │   └── RacingEngine.ts
│   ├── store/            # State management (Zustand)
│   │   └── index.ts
│   ├── lib/              # Utilities and helpers
│   │   ├── supabase.ts   # Supabase client
│   │   ├── mockData.ts   # Sample data
│   │   └── utils.ts      # Helper functions
│   ├── types/            # TypeScript definitions
│   │   └── index.ts
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── public/               # Static assets
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

## 🎮 Usage Guide

### For Teachers

1. **Access Teacher Dashboard**
   - Click "Teacher Dashboard" from the landing page
   - No login required for demo (add auth in production)

2. **Create Questions**
   - Navigate to "Question Bank"
   - Click "New Question"
   - Add question text, options, correct answer, and metadata
   - Categorize by topic and difficulty

3. **Select a Track**
   - Go to "Tracks" tab
   - Browse 10 pre-built tracks or create custom ones
   - Choose difficulty level (beginner to expert)

4. **Create a Session**
   - Click "Create Session"
   - Select a track
   - Configure rules (laps, max participants, question frequency)
   - Click "Create Session" to generate a 6-digit code

5. **Share the Code**
   - Display the code on your projector/board
   - Students enter this code to join

6. **Monitor the Race**
   - Watch live leaderboard
   - See which questions students struggle with
   - Pause/resume as needed

### For Students

1. **Join a Session**
   - Click "Join Session" from landing page
   - Enter the 6-digit code from your teacher
   - Enter your name
   - Choose your vehicle color

2. **Wait in Lobby**
   - See other participants joining
   - Click "I'm Ready!" when prepared
   - Race starts when everyone is ready

3. **Race & Learn**
   - Use on-screen controls (mobile) or arrow keys (desktop)
   - Answer questions at checkpoints
   - Correct answers = speed boost!
   - Wrong answers = time penalty

4. **View Results**
   - See your final position
   - Check accuracy and achievements
   - Compare with classmates

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run lint
```

### Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, Framer Motion
- **State**: Zustand
- **Backend**: Supabase (PostgreSQL + Realtime)
- **Racing**: HTML5 Canvas 2D API
- **Icons**: Lucide React

### Racing Engine

The racing engine uses HTML5 Canvas 2D for optimal performance:

```typescript
// Initialize engine
const engine = new RacingEngine(canvasElement);

// Set track
engine.setTrack(selectedTrack);

// Add vehicles
engine.addVehicle('player', participantId, startPosition);

// Handle events
engine.setOnCheckpointReached((checkpointId) => {
  // Show question modal
});

engine.setOnLapCompleted((lapNumber) => {
  // Update UI
});

// Start racing
engine.start();
```

## 🎨 Customization

### Adding Custom Tracks

1. Create track layout data:
```typescript
const customTrack: Track = {
  name: 'My Custom Track',
  difficulty: 'intermediate',
  layout_data: {
    grid_size: { width: 1200, height: 900 },
    checkpoints: [
      { position: { x: 400, y: 300 }, trigger_radius: 50 }
    ],
    // ... more track data
  }
};
```

2. Add to database or local mock data

### Styling

Colors are defined in `tailwind.config.js`:

```js
colors: {
  racing: {
    black: '#0A0A0A',
    red: '#E63946',
    blue: '#00D9FF',
    // ... customize as needed
  }
}
```

## 📊 Analytics & Reporting

The platform tracks:
- Individual student accuracy
- Question difficulty analysis
- Common wrong answers
- Time per question
- Topic mastery
- Engagement metrics

Export reports in PDF or CSV format.

## 🔐 Security Notes

- Never commit `.env` files to version control
- Use Supabase Row Level Security (RLS) policies
- Validate all user inputs on the server
- Sanitize session codes
- Implement rate limiting for API calls

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables
4. Deploy!

### Netlify

1. Build the project: `npm run build`
2. Deploy the `dist` folder
3. Configure redirects for SPA

### Self-Hosted

```bash
npm run build
# Serve the dist folder with any static hosting
```

## 🤝 Contributing

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

MIT License - feel free to use this in your educational institution!

## 🆘 Support

Having issues? Check our documentation or create an issue on GitHub.

## 🎯 Roadmap

- [ ] AI-powered question generation
- [ ] Video replay system
- [ ] Tournament mode
- [ ] Cross-school competitions
- [ ] Mobile apps (React Native)
- [ ] Integration with learning management systems
- [ ] Voice-enabled questions for accessibility

## 👏 Credits

Built for educators by **Switch** with **CodeEdAI**

Special thanks to all teachers who provided feedback and testing!

## 📞 Contact

For questions, feedback, or support:
- GitHub Issues: [Create an issue](https://github.com/yourusername/circuit-challenge)
- Documentation: [Wiki](https://github.com/yourusername/circuit-challenge/wiki)

---

**Made with ❤️ for education. Race on! 🏁**
