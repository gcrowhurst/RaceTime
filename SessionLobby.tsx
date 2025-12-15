import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { Users, Trophy, Zap, Clock, CheckCircle } from 'lucide-react';
import type { Participant } from '@/types';

export default function SessionLobby() {
  const { sessionCode } = useParams();
  const navigate = useNavigate();
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [isReady, setIsReady] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  
  useEffect(() => {
    // Load participant data from session storage
    const participantData = sessionStorage.getItem('participant');
    if (!participantData) {
      navigate('/join');
      return;
    }
    
    const data = JSON.parse(participantData);
    
    // Mock participants for demo
    const mockParticipants: Participant[] = [
      {
        id: '1',
        session_id: sessionCode || '',
        user_id: 'user1',
        display_name: data.displayName,
        vehicle_color: data.vehicleColor,
        current_position: 1,
        current_lap: 0,
        checkpoints_passed: 0,
        correct_answers: 0,
        total_questions: 0,
        total_time_ms: 0,
        achievements: [],
        created_at: new Date().toISOString(),
        is_ready: false,
      },
      {
        id: '2',
        session_id: sessionCode || '',
        user_id: 'user2',
        display_name: 'Sarah',
        vehicle_color: '#00D9FF',
        current_position: 2,
        current_lap: 0,
        checkpoints_passed: 0,
        correct_answers: 0,
        total_questions: 0,
        total_time_ms: 0,
        achievements: [],
        created_at: new Date().toISOString(),
        is_ready: true,
      },
      {
        id: '3',
        session_id: sessionCode || '',
        user_id: 'user3',
        display_name: 'James',
        vehicle_color: '#06FFA5',
        current_position: 3,
        current_lap: 0,
        checkpoints_passed: 0,
        correct_answers: 0,
        total_questions: 0,
        total_time_ms: 0,
        achievements: [],
        created_at: new Date().toISOString(),
        is_ready: true,
      },
    ];
    
    setParticipants(mockParticipants);
  }, [sessionCode, navigate]);
  
  const handleReady = () => {
    setIsReady(true);
    
    // Update participant ready state
    setParticipants(prev =>
      prev.map(p => (p.user_id === 'user1' ? { ...p, is_ready: true } : p))
    );
    
    // In real app, this would send ready state to Supabase
    // For demo, auto-start countdown after 2 seconds
    setTimeout(() => {
      setCountdown(3);
    }, 2000);
  };
  
  useEffect(() => {
    if (countdown === null) return;
    
    if (countdown === 0) {
      navigate(`/race/${sessionCode}`);
      return;
    }
    
    const timer = setTimeout(() => {
      setCountdown(countdown - 1);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [countdown, navigate, sessionCode]);
  
  const readyCount = participants.filter(p => p.is_ready).length;
  const totalCount = participants.length;
  
  return (
    <div className="min-h-screen bg-racing-black racing-grid flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-6xl">
        {/* Session Info */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl md:text-5xl font-racing font-black text-glow-blue mb-2">
            SESSION LOBBY
          </h1>
          <div className="flex items-center justify-center gap-4 text-racing-white/70 font-display">
            <span>Code: <span className="text-racing-yellow font-racing">{sessionCode}</span></span>
            <span>•</span>
            <span className="flex items-center gap-2">
              <Users size={18} />
              {totalCount} Participants
            </span>
          </div>
        </motion.div>
        
        {/* Countdown Overlay */}
        <AnimatePresence>
          {countdown !== null && countdown > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-racing-black/95 z-50 flex items-center justify-center"
            >
              <motion.div
                key={countdown}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                exit={{ scale: 2, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="text-9xl md:text-[20rem] font-racing font-black text-glow-red"
              >
                {countdown}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Track Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="racing-card h-full">
              <h2 className="text-2xl font-racing font-bold text-racing-blue mb-6 flex items-center gap-2">
                <Trophy size={24} />
                TRACK INFO
              </h2>
              
              <div className="space-y-4">
                <div className="metric-display">
                  <div className="text-sm text-racing-white/60 mb-1">TRACK</div>
                  <div className="text-lg">Rookie Circuit</div>
                </div>
                
                <div className="metric-display">
                  <div className="text-sm text-racing-white/60 mb-1">LAPS</div>
                  <div className="text-lg">3</div>
                </div>
                
                <div className="metric-display">
                  <div className="text-sm text-racing-white/60 mb-1">DIFFICULTY</div>
                  <div className="text-lg">Foundation</div>
                </div>
                
                <div className="metric-display">
                  <div className="text-sm text-racing-white/60 mb-1">CHECKPOINTS</div>
                  <div className="text-lg">4 per lap</div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-racing-blue/10 border-2 border-racing-blue rounded-lg">
                <p className="text-sm text-racing-white/80 font-body">
                  <Zap className="inline w-4 h-4 mr-1" />
                  Answer correctly for speed boosts!
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Participants List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="racing-card h-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-racing font-bold text-racing-blue flex items-center gap-2">
                  <Users size={24} />
                  PARTICIPANTS
                </h2>
                <div className="text-racing-white/70 font-display">
                  {readyCount}/{totalCount} Ready
                </div>
              </div>
              
              <div className="space-y-3 mb-6 max-h-[400px] overflow-y-auto scrollbar-hide">
                {participants.map((participant, index) => (
                  <motion.div
                    key={participant.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-center gap-4 p-4 bg-racing-darkgrey rounded-lg border-2 border-racing-grey"
                  >
                    {/* Vehicle Color */}
                    <div
                      className="w-12 h-12 rounded-lg border-2 border-racing-white flex-shrink-0"
                      style={{ backgroundColor: participant.vehicle_color }}
                    />
                    
                    {/* Name */}
                    <div className="flex-1">
                      <div className="font-display font-semibold text-racing-white flex items-center gap-2">
                        {participant.display_name}
                        {participant.user_id === 'user1' && (
                          <span className="text-xs px-2 py-1 bg-racing-blue rounded text-racing-black font-racing">
                            YOU
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {/* Ready Status */}
                    <div>
                      {participant.is_ready ? (
                        <div className="flex items-center gap-2 text-racing-green">
                          <CheckCircle size={20} />
                          <span className="font-racing text-sm">READY</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-racing-white/50">
                          <Clock size={20} />
                          <span className="font-racing text-sm">WAITING</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* Ready Button */}
              {!isReady && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={handleReady}
                  className="btn-racing w-full h-16 text-xl"
                >
                  I'M READY!
                </motion.button>
              )}
              
              {isReady && !countdown && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center p-6 bg-racing-green/20 border-2 border-racing-green rounded-lg"
                >
                  <CheckCircle className="w-12 h-12 text-racing-green mx-auto mb-3" />
                  <p className="text-xl font-racing font-bold text-racing-green">
                    YOU'RE READY!
                  </p>
                  <p className="text-sm text-racing-white/70 font-body mt-2">
                    Waiting for other participants...
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
        
        {/* Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center text-racing-white/50 text-sm font-body"
        >
          <p>The session will start when all participants are ready</p>
        </motion.div>
      </div>
    </div>
  );
}
