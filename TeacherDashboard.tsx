import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Home, Plus, BookOpen, Map, Users, Settings, PlayCircle,
  Trash2, Edit, Copy, Search, Filter, ArrowLeft
} from 'lucide-react';
import { MOCK_QUESTIONS, MOCK_TRACKS, generateSessionCode } from '@/lib/mockData';
import { DEFAULT_SESSION_RULES } from '@/types';
import type { Question, Track } from '@/types';

type Tab = 'overview' | 'questions' | 'tracks' | 'sessions' | 'create';

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [questions] = useState<Question[]>(MOCK_QUESTIONS);
  const [tracks] = useState<Track[]>(MOCK_TRACKS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<Track | null>(null);
  const [sessionCode, setSessionCode] = useState('');
  
  // Create session
  const handleCreateSession = () => {
    if (!selectedTrack) {
      alert('Please select a track first');
      return;
    }
    
    const code = generateSessionCode();
    setSessionCode(code);
    
    // In real app, this would create session in Supabase
    // For demo, just show the code
  };
  
  // Filter questions based on search
  const filteredQuestions = questions.filter(q =>
    q.question_text.toLowerCase().includes(searchQuery.toLowerCase()) ||
    q.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className="min-h-screen bg-racing-black racing-grid">
      {/* Header */}
      <header className="bg-racing-darkgrey/90 border-b-2 border-racing-grey p-6">
        <div className="container mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-racing font-black text-glow-blue">
              TEACHER DASHBOARD
            </h1>
            <p className="text-racing-white/60 font-display mt-1">
              Manage sessions, questions, and tracks
            </p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-racing-white/70 hover:text-racing-white transition-colors font-display"
          >
            <Home size={20} />
            <span className="hidden md:inline">Home</span>
          </button>
        </div>
      </header>
      
      <div className="container mx-auto p-6">
        <div className="grid lg:grid-cols-5 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="racing-card space-y-2 sticky top-6">
              <NavButton
                icon={<Users />}
                label="Overview"
                active={activeTab === 'overview'}
                onClick={() => setActiveTab('overview')}
              />
              <NavButton
                icon={<BookOpen />}
                label="Question Bank"
                active={activeTab === 'questions'}
                onClick={() => setActiveTab('questions')}
              />
              <NavButton
                icon={<Map />}
                label="Tracks"
                active={activeTab === 'tracks'}
                onClick={() => setActiveTab('tracks')}
              />
              <NavButton
                icon={<PlayCircle />}
                label="Create Session"
                active={activeTab === 'create'}
                onClick={() => setActiveTab('create')}
              />
            </div>
          </div>
          
          {/* Main Content */}
          <div className="lg:col-span-4">
            <AnimatePresence mode="wait">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-racing font-bold text-racing-blue mb-6">
                    QUICK STATS
                  </h2>
                  
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="racing-card text-center">
                      <BookOpen className="w-12 h-12 text-racing-blue mx-auto mb-4" />
                      <div className="text-4xl font-racing font-black text-racing-blue mb-2">
                        {questions.length}
                      </div>
                      <div className="text-racing-white/60 font-display">Questions</div>
                    </div>
                    
                    <div className="racing-card text-center">
                      <Map className="w-12 h-12 text-racing-green mx-auto mb-4" />
                      <div className="text-4xl font-racing font-black text-racing-green mb-2">
                        {tracks.length}
                      </div>
                      <div className="text-racing-white/60 font-display">Tracks</div>
                    </div>
                    
                    <div className="racing-card text-center">
                      <Users className="w-12 h-12 text-racing-yellow mx-auto mb-4" />
                      <div className="text-4xl font-racing font-black text-racing-yellow mb-2">
                        0
                      </div>
                      <div className="text-racing-white/60 font-display">Active Sessions</div>
                    </div>
                  </div>
                  
                  <div className="racing-card">
                    <h3 className="text-2xl font-racing font-bold text-racing-blue mb-4">
                      RECENT ACTIVITY
                    </h3>
                    <p className="text-racing-white/60 font-body">
                      No recent sessions. Create a new session to get started!
                    </p>
                  </div>
                </motion.div>
              )}
              
              {/* Questions Tab */}
              {activeTab === 'questions' && (
                <motion.div
                  key="questions"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-racing font-bold text-racing-blue">
                      QUESTION BANK
                    </h2>
                    <button className="btn-racing h-12 px-6 flex items-center gap-2">
                      <Plus size={20} />
                      NEW QUESTION
                    </button>
                  </div>
                  
                  {/* Search */}
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-racing-white/40" size={20} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search questions..."
                      className="w-full h-14 pl-12 pr-4 bg-racing-darkgrey border-2 border-racing-grey rounded-lg
                               text-racing-white font-display focus:border-racing-blue focus:outline-none"
                    />
                  </div>
                  
                  {/* Questions List */}
                  <div className="space-y-3 max-h-[600px] overflow-y-auto scrollbar-hide">
                    {filteredQuestions.map((question) => (
                      <div
                        key={question.id}
                        className="racing-card hover:scale-[1.01] transition-transform"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <span className={`px-3 py-1 rounded text-xs font-racing font-bold ${
                                question.difficulty === 'foundation' ? 'bg-racing-green/20 text-racing-green' :
                                question.difficulty === 'intermediate' ? 'bg-racing-blue/20 text-racing-blue' :
                                question.difficulty === 'advanced' ? 'bg-racing-orange/20 text-racing-orange' :
                                'bg-racing-red/20 text-racing-red'
                              }`}>
                                {question.difficulty.toUpperCase()}
                              </span>
                              <span className="text-racing-white/60 text-sm font-display">
                                {question.topic}
                              </span>
                            </div>
                            <p className="text-racing-white font-display leading-relaxed">
                              {question.question_text}
                            </p>
                            <div className="flex items-center gap-4 mt-3 text-sm text-racing-white/50">
                              <span>⏱️ {question.time_limit}s</span>
                              <span>📊 4 options</span>
                              {question.tags.length > 0 && (
                                <span>🏷️ {question.tags.join(', ')}</span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <button className="w-10 h-10 bg-racing-grey hover:bg-racing-blue rounded-lg flex items-center justify-center transition-colors">
                              <Edit size={18} />
                            </button>
                            <button className="w-10 h-10 bg-racing-grey hover:bg-racing-green rounded-lg flex items-center justify-center transition-colors">
                              <Copy size={18} />
                            </button>
                            <button className="w-10 h-10 bg-racing-grey hover:bg-racing-red rounded-lg flex items-center justify-center transition-colors">
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {/* Tracks Tab */}
              {activeTab === 'tracks' && (
                <motion.div
                  key="tracks"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-racing font-bold text-racing-blue">
                      RACING TRACKS
                    </h2>
                    <button className="btn-racing h-12 px-6 flex items-center gap-2">
                      <Plus size={20} />
                      NEW TRACK
                    </button>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    {tracks.map((track) => (
                      <div
                        key={track.id}
                        className="racing-card hover:scale-[1.02] transition-transform cursor-pointer"
                        onClick={() => setSelectedTrack(track)}
                      >
                        <div className="aspect-video bg-racing-darkgrey rounded-lg mb-4 flex items-center justify-center">
                          <Map className="w-16 h-16 text-racing-grey" />
                        </div>
                        
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1">
                            <h3 className="text-xl font-racing font-bold text-racing-white mb-2">
                              {track.name}
                            </h3>
                            <p className="text-racing-white/60 text-sm font-body mb-3">
                              {track.description}
                            </p>
                            
                            <div className="flex items-center gap-3 text-sm">
                              <span className={`px-2 py-1 rounded font-racing ${
                                track.difficulty === 'beginner' ? 'bg-racing-green/20 text-racing-green' :
                                track.difficulty === 'intermediate' ? 'bg-racing-blue/20 text-racing-blue' :
                                track.difficulty === 'advanced' ? 'bg-racing-orange/20 text-racing-orange' :
                                'bg-racing-red/20 text-racing-red'
                              }`}>
                                {track.difficulty.toUpperCase()}
                              </span>
                              <span className="text-racing-white/50">
                                {track.total_checkpoints} checkpoints
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
              
              {/* Create Session Tab */}
              {activeTab === 'create' && (
                <motion.div
                  key="create"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-6"
                >
                  <h2 className="text-3xl font-racing font-bold text-racing-blue mb-6">
                    CREATE NEW SESSION
                  </h2>
                  
                  {!sessionCode ? (
                    <>
                      {/* Track Selection */}
                      <div className="racing-card">
                        <h3 className="text-xl font-racing font-bold text-racing-white mb-4">
                          SELECT TRACK
                        </h3>
                        <div className="grid md:grid-cols-3 gap-4">
                          {tracks.slice(0, 3).map((track) => (
                            <button
                              key={track.id}
                              onClick={() => setSelectedTrack(track)}
                              className={`p-4 rounded-lg border-2 transition-all text-left ${
                                selectedTrack?.id === track.id
                                  ? 'border-racing-blue bg-racing-blue/10 shadow-glow-blue'
                                  : 'border-racing-grey hover:border-racing-white'
                              }`}
                            >
                              <div className="font-racing font-bold text-racing-white mb-2">
                                {track.name}
                              </div>
                              <div className="text-sm text-racing-white/60">
                                {track.total_checkpoints} checkpoints
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                      
                      {/* Session Rules */}
                      <div className="racing-card">
                        <h3 className="text-xl font-racing font-bold text-racing-white mb-4">
                          SESSION RULES
                        </h3>
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-racing-blue font-racing text-sm mb-2">
                              NUMBER OF LAPS
                            </label>
                            <input
                              type="number"
                              defaultValue={3}
                              min={1}
                              max={10}
                              className="w-full h-12 px-4 bg-racing-darkgrey border-2 border-racing-grey rounded-lg
                                       text-racing-white font-display focus:border-racing-blue focus:outline-none"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-racing-blue font-racing text-sm mb-2">
                              MAX PARTICIPANTS
                            </label>
                            <input
                              type="number"
                              defaultValue={20}
                              min={2}
                              max={30}
                              className="w-full h-12 px-4 bg-racing-darkgrey border-2 border-racing-grey rounded-lg
                                       text-racing-white font-display focus:border-racing-blue focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                      
                      {/* Create Button */}
                      <button
                        onClick={handleCreateSession}
                        disabled={!selectedTrack}
                        className="btn-racing w-full h-16 text-xl disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        CREATE SESSION
                      </button>
                    </>
                  ) : (
                    /* Session Created */
                    <div className="racing-card text-center">
                      <div className="mb-8">
                        <div className="text-6xl mb-4">🎮</div>
                        <h3 className="text-2xl font-racing font-bold text-racing-green mb-2">
                          SESSION CREATED!
                        </h3>
                        <p className="text-racing-white/60 font-display">
                          Share this code with your students
                        </p>
                      </div>
                      
                      <div className="metric-display inline-block px-12 py-6 mb-8">
                        <div className="text-6xl font-racing font-black tracking-widest">
                          {sessionCode}
                        </div>
                      </div>
                      
                      <div className="flex gap-4 justify-center">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(sessionCode);
                            alert('Code copied!');
                          }}
                          className="btn-racing px-8 flex items-center gap-2"
                        >
                          <Copy size={20} />
                          COPY CODE
                        </button>
                        <button
                          onClick={() => setSessionCode('')}
                          className="px-8 py-3 bg-racing-grey hover:bg-racing-darkgrey rounded-lg font-racing font-bold"
                        >
                          NEW SESSION
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

// Nav Button Component
function NavButton({ icon, label, active, onClick }: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-display font-semibold transition-all ${
        active
          ? 'bg-racing-blue text-racing-black'
          : 'text-racing-white/70 hover:bg-racing-grey hover:text-racing-white'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
