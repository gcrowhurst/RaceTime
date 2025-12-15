import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { Trophy, Award, Zap, Target, Clock, Home, RotateCcw } from 'lucide-react';
import { formatTime, formatPosition } from '@/lib/utils';

export default function SessionResults() {
  const { sessionCode } = useParams();
  const navigate = useNavigate();
  
  // Mock results data
  const results = {
    finalPosition: 1,
    totalParticipants: 3,
    totalTime: 185000, // ms
    bestLap: 58000,
    accuracy: 92,
    correctAnswers: 11,
    totalQuestions: 12,
    achievements: [
      { name: 'Perfect Lap', icon: '🏆', rarity: 'rare' },
      { name: 'Speed Demon', icon: '🚀', rarity: 'common' },
    ],
  };
  
  const leaderboard = [
    { name: 'You', position: 1, time: 185000, accuracy: 92, color: '#E63946' },
    { name: 'Sarah', position: 2, time: 192000, accuracy: 87, color: '#00D9FF' },
    { name: 'James', position: 3, time: 198000, accuracy: 83, color: '#06FFA5' },
  ];
  
  return (
    <div className="min-h-screen bg-racing-black racing-grid overflow-auto py-12 px-4 md:px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="inline-block mb-6"
          >
            <Trophy className="w-32 h-32 text-racing-yellow mx-auto" style={{
              filter: 'drop-shadow(0 0 30px rgba(255, 214, 10, 0.6))'
            }} />
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-racing font-black text-glow-yellow mb-4">
            {formatPosition(results.finalPosition)} PLACE!
          </h1>
          <p className="text-2xl font-display text-racing-white/70">
            Out of {results.totalParticipants} participants
          </p>
        </motion.div>
        
        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-4 gap-6 mb-12"
        >
          <div className="racing-card text-center">
            <Clock className="w-10 h-10 text-racing-blue mx-auto mb-3" />
            <div className="text-sm text-racing-white/60 font-racing mb-2">TOTAL TIME</div>
            <div className="text-3xl font-racing font-black text-racing-blue">
              {formatTime(results.totalTime)}
            </div>
          </div>
          
          <div className="racing-card text-center">
            <Zap className="w-10 h-10 text-racing-yellow mx-auto mb-3" />
            <div className="text-sm text-racing-white/60 font-racing mb-2">BEST LAP</div>
            <div className="text-3xl font-racing font-black text-racing-yellow">
              {formatTime(results.bestLap)}
            </div>
          </div>
          
          <div className="racing-card text-center">
            <Target className="w-10 h-10 text-racing-green mx-auto mb-3" />
            <div className="text-sm text-racing-white/60 font-racing mb-2">ACCURACY</div>
            <div className="text-3xl font-racing font-black text-racing-green">
              {results.accuracy}%
            </div>
          </div>
          
          <div className="racing-card text-center">
            <Award className="w-10 h-10 text-racing-orange mx-auto mb-3" />
            <div className="text-sm text-racing-white/60 font-racing mb-2">CORRECT</div>
            <div className="text-3xl font-racing font-black text-racing-orange">
              {results.correctAnswers}/{results.totalQuestions}
            </div>
          </div>
        </motion.div>
        
        {/* Achievements */}
        {results.achievements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-racing font-bold text-racing-blue mb-6 flex items-center gap-3">
              <Trophy size={28} />
              ACHIEVEMENTS UNLOCKED
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {results.achievements.map((achievement, i) => (
                <motion.div
                  key={i}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', delay: 0.8 + i * 0.2 }}
                  className={`racing-card flex items-center gap-4 ${
                    achievement.rarity === 'rare' ? 'border-racing-blue shadow-glow-blue' : 
                    achievement.rarity === 'epic' ? 'border-racing-purple' : 
                    'border-racing-grey'
                  }`}
                >
                  <div className="text-5xl">{achievement.icon}</div>
                  <div>
                    <div className="font-racing font-bold text-xl text-racing-white">
                      {achievement.name}
                    </div>
                    <div className="text-sm text-racing-white/60 capitalize">
                      {achievement.rarity}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-racing font-bold text-racing-blue mb-6">
            FINAL STANDINGS
          </h2>
          <div className="space-y-3">
            {leaderboard.map((participant, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                className={`flex items-center gap-4 p-6 rounded-lg border-2 ${
                  participant.name === 'You'
                    ? 'bg-racing-blue/10 border-racing-blue shadow-glow-blue'
                    : 'bg-racing-darkgrey border-racing-grey'
                }`}
              >
                {/* Position Badge */}
                <div className={`position-badge position-${participant.position}`}>
                  {participant.position}
                </div>
                
                {/* Vehicle Color */}
                <div
                  className="w-12 h-12 rounded-lg border-2 border-racing-white flex-shrink-0"
                  style={{ backgroundColor: participant.color }}
                />
                
                {/* Name */}
                <div className="flex-1">
                  <div className="font-display font-bold text-lg text-racing-white">
                    {participant.name}
                    {participant.name === 'You' && (
                      <span className="ml-2 text-xs px-2 py-1 bg-racing-blue rounded text-racing-black font-racing">
                        YOU
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Stats */}
                <div className="text-right">
                  <div className="font-racing text-xl text-racing-blue">
                    {formatTime(participant.time)}
                  </div>
                  <div className="text-sm text-racing-white/60">
                    {participant.accuracy}% Accuracy
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Actions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={() => navigate(`/lobby/${sessionCode}`)}
            className="btn-racing flex items-center justify-center gap-3 h-16 px-8"
          >
            <RotateCcw size={20} />
            RACE AGAIN
          </button>
          <button
            onClick={() => navigate('/')}
            className="h-16 px-8 font-racing font-bold uppercase tracking-wider
                     bg-racing-grey hover:bg-racing-darkgrey border-2 border-racing-grey
                     rounded transition-all flex items-center justify-center gap-3"
          >
            <Home size={20} />
            BACK TO HOME
          </button>
        </motion.div>
      </div>
    </div>
  );
}
