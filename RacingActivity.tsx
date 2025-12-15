import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Pause, X, Check, Zap, Clock } from 'lucide-react';
import { RacingEngine } from '@/engine/RacingEngine';
import { MOCK_TRACKS, MOCK_QUESTIONS } from '@/lib/mockData';
import { formatTime, vibrate } from '@/lib/utils';
import type { Question } from '@/types';

export default function RacingActivity() {
  const { sessionCode } = useParams();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<RacingEngine | null>(null);
  
  // Racing state
  const [currentLap, setCurrentLap] = useState(0);
  const [totalLaps] = useState(3);
  const [position, setPosition] = useState(1);
  const [totalParticipants] = useState(3);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  
  // Question state
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [questionTime, setQuestionTime] = useState(30);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  
  // Stats
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  
  // Touch controls
  const [touchControls, setTouchControls] = useState({
    left: false,
    right: false,
    accelerate: false,
    brake: false,
  });
  
  // Initialize racing engine
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const engine = new RacingEngine(canvasRef.current);
    engineRef.current = engine;
    
    // Set track
    engine.setTrack(MOCK_TRACKS[0]);
    
    // Add player vehicle
    const canvas = canvasRef.current;
    const startX = canvas.width / 2;
    const startY = canvas.height / 2 + canvas.height / 3;
    engine.addVehicle('player', 'player1', { x: startX, y: startY });
    
    // Set callbacks
    engine.setOnCheckpointReached((checkpointId) => {
      // Show question modal
      const question = MOCK_QUESTIONS[Math.floor(Math.random() * MOCK_QUESTIONS.length)];
      setCurrentQuestion(question);
      setQuestionTime(question.time_limit);
      engine.pause();
    });
    
    engine.setOnLapCompleted((lap) => {
      setCurrentLap(lap);
      vibrate(200);
      if (lap >= totalLaps) {
        // Race finished
        setTimeout(() => {
          navigate(`/results/${sessionCode}`);
        }, 2000);
      }
    });
    
    // Start engine
    engine.start();
    
    return () => {
      engine.destroy();
    };
  }, [sessionCode, navigate, totalLaps]);
  
  // Update touch controls
  useEffect(() => {
    if (engineRef.current) {
      engineRef.current.setTouchControls(touchControls);
    }
  }, [touchControls]);
  
  // Question timer
  useEffect(() => {
    if (!currentQuestion || showFeedback) return;
    
    const timer = setInterval(() => {
      setQuestionTime((prev) => {
        if (prev <= 1) {
          // Time's up - auto skip
          handleSkip();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    return () => clearInterval(timer);
  }, [currentQuestion, showFeedback]);
  
  // Race timer
  useEffect(() => {
    if (isPaused || currentQuestion) return;
    
    const timer = setInterval(() => {
      setElapsedTime((prev) => prev + 100);
    }, 100);
    
    return () => clearInterval(timer);
  }, [isPaused, currentQuestion]);
  
  const handleAnswerSelect = (answerIndex: number) => {
    if (showFeedback) return;
    
    setSelectedAnswer(answerIndex);
    const correct = answerIndex === currentQuestion?.correct_answer;
    setIsCorrect(correct);
    setShowFeedback(true);
    setTotalQuestions((prev) => prev + 1);
    
    if (correct) {
      setCorrectAnswers((prev) => prev + 1);
      vibrate([50, 100, 50]);
      
      // Apply boost
      const vehicle = engineRef.current?.getVehicle('player');
      if (vehicle) {
        vehicle.is_boosting = true;
        setTimeout(() => {
          if (vehicle) vehicle.is_boosting = false;
        }, 2000);
      }
    } else {
      vibrate(500);
    }
    
    // Close modal after feedback
    setTimeout(() => {
      setCurrentQuestion(null);
      setSelectedAnswer(null);
      setShowFeedback(false);
      engineRef.current?.resume();
    }, 2000);
  };
  
  const handleSkip = () => {
    setShowFeedback(true);
    setIsCorrect(false);
    setTotalQuestions((prev) => prev + 1);
    vibrate(300);
    
    setTimeout(() => {
      setCurrentQuestion(null);
      setSelectedAnswer(null);
      setShowFeedback(false);
      engineRef.current?.resume();
    }, 1500);
  };
  
  const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
  
  return (
    <div className="fixed inset-0 bg-racing-black flex flex-col overflow-hidden">
      {/* Top HUD */}
      <div className="relative z-20 bg-racing-darkgrey/90 border-b-2 border-racing-grey p-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="metric-display">
            <div className="text-xs text-racing-white/60">LAP</div>
            <div className="text-xl">{currentLap + 1}/{totalLaps}</div>
          </div>
          
          <div className="metric-display">
            <div className="text-xs text-racing-white/60">POSITION</div>
            <div className="text-xl">{position}/{totalParticipants}</div>
          </div>
          
          <div className="metric-display">
            <div className="text-xs text-racing-white/60">TIME</div>
            <div className="text-xl">{formatTime(elapsedTime)}</div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="metric-display">
            <div className="text-xs text-racing-white/60">ACCURACY</div>
            <div className="text-xl">{accuracy}%</div>
          </div>
          
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="w-12 h-12 bg-racing-grey hover:bg-racing-blue rounded-lg flex items-center justify-center transition-colors"
          >
            <Pause size={20} />
          </button>
        </div>
      </div>
      
      {/* Canvas */}
      <div className="flex-1 relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full"
        />
      </div>
      
      {/* Touch Controls (Mobile) */}
      <div className="md:hidden absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between pointer-events-auto z-10">
        {/* Steering */}
        <div className="flex gap-2">
          <button
            onTouchStart={() => setTouchControls(c => ({ ...c, left: true }))}
            onTouchEnd={() => setTouchControls(c => ({ ...c, left: false }))}
            className="w-20 h-20 bg-racing-grey/80 rounded-full flex items-center justify-center text-4xl font-racing font-black active:bg-racing-blue touch-target"
          >
            ◀
          </button>
          <button
            onTouchStart={() => setTouchControls(c => ({ ...c, right: true }))}
            onTouchEnd={() => setTouchControls(c => ({ ...c, right: false }))}
            className="w-20 h-20 bg-racing-grey/80 rounded-full flex items-center justify-center text-4xl font-racing font-black active:bg-racing-blue touch-target"
          >
            ▶
          </button>
        </div>
        
        {/* Accelerate/Brake */}
        <div className="flex flex-col gap-2">
          <button
            onTouchStart={() => setTouchControls(c => ({ ...c, accelerate: true }))}
            onTouchEnd={() => setTouchControls(c => ({ ...c, accelerate: false }))}
            className="w-24 h-24 bg-racing-green/80 rounded-full flex items-center justify-center active:bg-racing-green touch-target"
          >
            <Zap size={32} className="text-white" />
          </button>
          <button
            onTouchStart={() => setTouchControls(c => ({ ...c, brake: true }))}
            onTouchEnd={() => setTouchControls(c => ({ ...c, brake: false }))}
            className="w-16 h-16 bg-racing-red/80 rounded-full flex items-center justify-center active:bg-racing-red-dark touch-target"
          >
            ■
          </button>
        </div>
      </div>
      
      {/* Question Modal */}
      <AnimatePresence>
        {currentQuestion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-racing-black/95 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              className="w-full max-w-2xl carbon-fiber rounded-2xl border-4 border-racing-blue shadow-glow-blue p-8"
            >
              {/* Timer */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-racing font-bold text-racing-blue">
                  CHECKPOINT QUESTION
                </h3>
                <div className={`metric-display ${questionTime <= 10 ? 'border-racing-red' : ''}`}>
                  <Clock className="inline w-5 h-5 mr-2" />
                  {questionTime}s
                </div>
              </div>
              
              {/* Question */}
              <div className="mb-8">
                <p className="text-xl font-display text-racing-white leading-relaxed">
                  {currentQuestion.question_text}
                </p>
                {currentQuestion.image_url && (
                  <img 
                    src={currentQuestion.image_url} 
                    alt="Question"
                    className="mt-4 rounded-lg max-h-48 mx-auto"
                  />
                )}
              </div>
              
              {/* Options */}
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrectAnswer = index === currentQuestion.correct_answer;
                  const showCorrect = showFeedback && isCorrectAnswer;
                  const showWrong = showFeedback && isSelected && !isCorrect;
                  
                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={showFeedback}
                      className={`w-full p-4 rounded-lg font-display text-left text-lg transition-all border-2 ${
                        showCorrect
                          ? 'bg-racing-green/20 border-racing-green'
                          : showWrong
                          ? 'bg-racing-red/20 border-racing-red'
                          : isSelected
                          ? 'bg-racing-blue/20 border-racing-blue'
                          : 'bg-racing-darkgrey border-racing-grey hover:border-racing-white'
                      } ${showFeedback ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <div className="flex items-center justify-between">
                        <span>
                          <span className="font-racing font-bold mr-3">{String.fromCharCode(65 + index)}</span>
                          {option}
                        </span>
                        {showCorrect && <Check className="text-racing-green" size={24} />}
                        {showWrong && <X className="text-racing-red" size={24} />}
                      </div>
                    </button>
                  );
                })}
              </div>
              
              {/* Feedback */}
              {showFeedback && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg border-2 ${
                    isCorrect
                      ? 'bg-racing-green/20 border-racing-green'
                      : 'bg-racing-red/20 border-racing-red'
                  }`}
                >
                  <p className={`font-racing font-bold text-lg mb-2 ${
                    isCorrect ? 'text-racing-green' : 'text-racing-red'
                  }`}>
                    {isCorrect ? '✓ CORRECT! +10 POINTS ⚡ BOOST!' : '✗ INCORRECT -5 SEC PENALTY'}
                  </p>
                  {currentQuestion.explanation && (
                    <p className="text-racing-white/80 text-sm font-body">
                      {currentQuestion.explanation}
                    </p>
                  )}
                </motion.div>
              )}
              
              {/* Skip Button */}
              {!showFeedback && (
                <button
                  onClick={handleSkip}
                  className="w-full mt-4 py-3 bg-racing-grey hover:bg-racing-red/50 rounded-lg font-racing text-sm transition-colors"
                >
                  SKIP (-10 PTS)
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
