import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Zap } from 'lucide-react';
import { VEHICLE_COLORS } from '@/types';
import { isValidSessionCode } from '@/lib/utils';

export default function StudentJoin() {
  const navigate = useNavigate();
  const [sessionCode, setSessionCode] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [selectedColor, setSelectedColor] = useState(VEHICLE_COLORS[0]);
  const [error, setError] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  
  const handleJoin = async () => {
    // Validation
    if (!displayName.trim()) {
      setError('Please enter your name');
      return;
    }
    
    if (!sessionCode.trim()) {
      setError('Please enter a session code');
      return;
    }
    
    const code = sessionCode.trim().toUpperCase();
    if (!isValidSessionCode(code)) {
      setError('Invalid session code format (6 characters)');
      return;
    }
    
    setError('');
    setIsJoining(true);
    
    try {
      // In a real app, this would check if session exists in Supabase
      // For demo, we'll simulate a delay and navigate
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Store participant info in session storage
      sessionStorage.setItem('participant', JSON.stringify({
        displayName: displayName.trim(),
        vehicleColor: selectedColor,
        sessionCode: code,
      }));
      
      navigate(`/lobby/${code}`);
    } catch (err) {
      setError('Could not find session. Please check the code.');
      setIsJoining(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-racing-black racing-grid flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-racing-white/70 hover:text-racing-white mb-8 font-display"
        >
          <ArrowLeft size={20} />
          Back to Home
        </motion.button>
        
        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="carbon-fiber rounded-2xl border-4 border-racing-blue shadow-glow-blue p-8 md:p-12"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <motion.h1
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="text-5xl md:text-6xl font-racing font-black text-glow-blue mb-3"
            >
              JOIN SESSION
            </motion.h1>
            <p className="text-racing-white/70 font-display text-lg">
              Enter your session code to start racing
            </p>
          </div>
          
          {/* Session Code Input */}
          <div className="mb-8">
            <label className="block text-racing-blue font-racing font-bold mb-3 text-sm tracking-wider">
              SESSION CODE
            </label>
            <input
              type="text"
              value={sessionCode}
              onChange={(e) => {
                setSessionCode(e.target.value.toUpperCase());
                setError('');
              }}
              placeholder="A1B2C3"
              maxLength={6}
              className="w-full h-20 bg-racing-darkgrey border-2 border-racing-grey rounded-lg
                       text-center text-4xl font-racing font-black text-racing-white
                       focus:border-racing-blue focus:outline-none focus:shadow-glow-blue
                       transition-all uppercase tracking-widest"
            />
          </div>
          
          {/* Display Name Input */}
          <div className="mb-8">
            <label className="block text-racing-blue font-racing font-bold mb-3 text-sm tracking-wider">
              YOUR NAME
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => {
                setDisplayName(e.target.value);
                setError('');
              }}
              placeholder="Enter your name"
              maxLength={20}
              className="w-full h-16 bg-racing-darkgrey border-2 border-racing-grey rounded-lg
                       px-6 text-xl font-display text-racing-white
                       focus:border-racing-blue focus:outline-none focus:shadow-glow-blue
                       transition-all"
            />
          </div>
          
          {/* Vehicle Color Selection */}
          <div className="mb-8">
            <label className="block text-racing-blue font-racing font-bold mb-4 text-sm tracking-wider">
              VEHICLE COLOR
            </label>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
              {VEHICLE_COLORS.map((color) => (
                <motion.button
                  key={color}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedColor(color)}
                  className={`aspect-square rounded-lg border-4 transition-all ${
                    selectedColor === color
                      ? 'border-racing-white shadow-glow-blue scale-110'
                      : 'border-racing-grey hover:border-racing-white/50'
                  }`}
                  style={{ backgroundColor: color }}
                >
                  {selectedColor === color && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-full h-full flex items-center justify-center"
                    >
                      <Zap className="w-6 h-6 text-white drop-shadow-lg" />
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
          
          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-racing-red/20 border-2 border-racing-red rounded-lg"
            >
              <p className="text-racing-red font-display text-center">{error}</p>
            </motion.div>
          )}
          
          {/* Join Button */}
          <button
            onClick={handleJoin}
            disabled={isJoining}
            className="btn-racing w-full h-16 text-2xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isJoining ? (
              <span className="flex items-center justify-center gap-3">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-6 h-6 border-4 border-white border-t-transparent rounded-full"
                />
                JOINING...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-3">
                <Users size={24} />
                JOIN RACE
              </span>
            )}
          </button>
          
          {/* Info */}
          <p className="text-center text-racing-white/50 text-sm font-body mt-6">
            Get the session code from your teacher to join the racing activity
          </p>
        </motion.div>
      </div>
    </div>
  );
}
