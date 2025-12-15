import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Zap, Trophy, Users, GraduationCap, ChevronRight, Play } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen bg-racing-black racing-grid overflow-auto">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-racing-red/10 rounded-full blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, -50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-racing-blue/10 rounded-full blur-3xl"
            animate={{
              x: [0, -50, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            {/* Logo/Title */}
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-8"
            >
              <h1 className="font-racing text-8xl md:text-9xl font-black mb-4 text-glow-blue">
                CIRCUIT
                <span className="text-racing-red text-glow-red"> CHALLENGE</span>
              </h1>
              <div className="h-1 w-64 mx-auto bg-gradient-to-r from-transparent via-racing-blue to-transparent" />
            </motion.div>
            
            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-2xl md:text-3xl font-display text-racing-white/90 mb-12"
            >
              Race. Learn. Compete. Master your subjects through high-speed competition.
            </motion.p>
            
            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            >
              <button
                onClick={() => navigate('/teacher')}
                className="group btn-racing w-64 h-16 text-xl relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <GraduationCap size={24} />
                  TEACHER DASHBOARD
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-racing-red-dark to-racing-red opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
              </button>
              
              <button
                onClick={() => navigate('/join')}
                className="group w-64 h-16 text-xl font-racing font-bold uppercase tracking-wider
                         bg-gradient-to-r from-racing-blue to-racing-blue-dark
                         border-2 border-racing-blue shadow-glow-blue
                         hover:shadow-glow-blue hover:scale-105
                         transition-all duration-200 active:scale-95
                         relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <Play size={24} />
                  JOIN SESSION
                </span>
              </button>
            </motion.div>
            
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap justify-center gap-8 text-center"
            >
              {[
                { icon: Users, label: 'MULTIPLAYER', value: 'UP TO 20' },
                { icon: Trophy, label: 'ACHIEVEMENTS', value: '15+' },
                { icon: Zap, label: 'POWER-UPS', value: 'REAL-TIME' },
              ].map((stat, i) => (
                <div key={i} className="metric-display min-w-[160px]">
                  <stat.icon className="w-6 h-6 mx-auto mb-2 text-racing-yellow" />
                  <div className="text-sm font-body text-racing-white/60 mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xl font-racing">{stat.value}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ChevronRight className="w-8 h-8 text-racing-blue rotate-90" />
        </motion.div>
      </section>
      
      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-racing font-black text-center mb-16 text-glow-blue"
          >
            LEARNING AT <span className="text-racing-red text-glow-red">FULL SPEED</span>
          </motion.h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'COMPETITIVE RACING',
                description: 'Race against classmates in real-time. Speed matters, but so does knowledge.',
                icon: '🏎️',
              },
              {
                title: 'CHECKPOINT QUESTIONS',
                description: 'Answer curriculum-aligned questions at checkpoints to boost your speed.',
                icon: '🎯',
              },
              {
                title: 'INSTANT FEEDBACK',
                description: 'See immediate consequences for right and wrong answers. Learn as you race.',
                icon: '⚡',
              },
              {
                title: 'POWER-UPS',
                description: 'Earn nitro boosts, shields, and shortcuts through correct answers.',
                icon: '🚀',
              },
              {
                title: 'TEACHER CONTROL',
                description: 'Customize tracks, questions, rules, and monitor student progress live.',
                icon: '👨‍🏫',
              },
              {
                title: 'DETAILED ANALYTICS',
                description: 'Track learning outcomes, question performance, and student progress.',
                icon: '📊',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="racing-card hover:scale-105"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-racing font-bold text-racing-blue mb-3">
                  {feature.title}
                </h3>
                <p className="text-racing-white/80 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="container mx-auto max-w-4xl carbon-fiber rounded-2xl border-4 border-racing-blue p-12 text-center shadow-glow-blue"
        >
          <h2 className="text-4xl md:text-5xl font-racing font-black mb-6 text-glow-blue">
            READY TO RACE?
          </h2>
          <p className="text-xl text-racing-white/90 mb-8 max-w-2xl mx-auto">
            Transform your classroom into a high-energy learning activity.
            Students love it. Teachers track learning. Everyone wins.
          </p>
          <button
            onClick={() => navigate('/join')}
            className="btn-racing text-2xl px-12 py-6"
          >
            START NOW
          </button>
        </motion.div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 px-6 border-t border-racing-grey">
        <div className="container mx-auto text-center text-racing-white/50 font-body">
          <p>Circuit Challenge © 2024 - Educational Racing Activity Platform</p>
          <p className="mt-2 text-sm">Built for educators by Switch with CodeEdAI</p>
        </div>
      </footer>
    </div>
  );
}
