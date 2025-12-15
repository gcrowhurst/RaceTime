import type { Track, Question, Achievement, PowerUp } from '@/types';

// Pre-built Tracks
export const MOCK_TRACKS: Track[] = [
  {
    id: '1',
    name: 'Rookie Circuit',
    description: 'Simple oval track perfect for beginners. Learn the basics while answering foundation-level questions.',
    difficulty: 'beginner',
    layout_data: {
      grid_size: { width: 1000, height: 800 },
      pieces: [],
      checkpoints: [
        { id: 'cp1', position: { x: 500, y: 200 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp2', position: { x: 700, y: 400 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp3', position: { x: 500, y: 600 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp4', position: { x: 300, y: 400 }, trigger_radius: 50, is_mandatory: true },
      ],
      obstacles: [],
    },
    total_checkpoints: 4,
    estimated_duration: 5,
    created_by: 'system',
    is_public: true,
    created_at: new Date().toISOString(),
    tags: ['beginner', 'oval', 'foundation'],
  },
  {
    id: '2',
    name: 'Piston Valley',
    description: 'Figure-8 track with engine-themed questions. Test your knowledge of internal combustion.',
    difficulty: 'intermediate',
    layout_data: {
      grid_size: { width: 1200, height: 800 },
      pieces: [],
      checkpoints: [
        { id: 'cp1', position: { x: 400, y: 200 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp2', position: { x: 800, y: 200 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp3', position: { x: 600, y: 400 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp4', position: { x: 400, y: 600 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp5', position: { x: 800, y: 600 }, trigger_radius: 50, is_mandatory: true },
      ],
      obstacles: [],
    },
    total_checkpoints: 5,
    estimated_duration: 8,
    created_by: 'system',
    is_public: true,
    created_at: new Date().toISOString(),
    tags: ['intermediate', 'figure-8', 'engine'],
  },
  {
    id: '3',
    name: 'Cooling Corners',
    description: 'Water-themed track featuring tight corners. Master engine cooling system knowledge.',
    difficulty: 'intermediate',
    layout_data: {
      grid_size: { width: 1000, height: 1000 },
      pieces: [],
      checkpoints: [
        { id: 'cp1', position: { x: 500, y: 150 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp2', position: { x: 750, y: 350 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp3', position: { x: 750, y: 650 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp4', position: { x: 500, y: 850 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp5', position: { x: 250, y: 650 }, trigger_radius: 50, is_mandatory: true },
        { id: 'cp6', position: { x: 250, y: 350 }, trigger_radius: 50, is_mandatory: true },
      ],
      obstacles: [],
    },
    total_checkpoints: 6,
    estimated_duration: 10,
    created_by: 'system',
    is_public: true,
    created_at: new Date().toISOString(),
    tags: ['intermediate', 'cooling', 'technical'],
  },
];

// Sample Questions - Automotive Education
export const MOCK_QUESTIONS: Question[] = [
  // Foundation Level - Engine Basics
  {
    id: 'q1',
    question_text: 'What is the primary function of a vehicle engine?',
    options: [
      'Convert fuel into mechanical energy',
      'Store electrical power',
      'Cool the transmission',
      'Filter exhaust gases',
    ],
    correct_answer: 0,
    topic: 'Engine Basics',
    difficulty: 'foundation',
    learning_outcome: 'IMI Level 1 - LO 1.1',
    explanation: 'The engine converts chemical energy from fuel into mechanical energy through combustion.',
    time_limit: 30,
    created_by: 'system',
    created_at: new Date().toISOString(),
    tags: ['engine', 'fundamentals'],
  },
  {
    id: 'q2',
    question_text: 'How many strokes are in a typical four-stroke engine cycle?',
    options: ['Two', 'Three', 'Four', 'Six'],
    correct_answer: 2,
    topic: 'Engine Basics',
    difficulty: 'foundation',
    learning_outcome: 'IMI Level 1 - LO 1.2',
    explanation: 'A four-stroke engine completes intake, compression, combustion, and exhaust strokes.',
    time_limit: 25,
    created_by: 'system',
    created_at: new Date().toISOString(),
    tags: ['engine', 'cycles'],
  },
  
  // Intermediate Level - Cooling System
  {
    id: 'q3',
    question_text: 'What component regulates coolant flow based on engine temperature?',
    options: ['Thermostat', 'Radiator', 'Water pump', 'Coolant reservoir'],
    correct_answer: 0,
    topic: 'Cooling System',
    difficulty: 'intermediate',
    learning_outcome: 'IMI Level 2 - LO 3.1',
    explanation: 'The thermostat opens and closes to control coolant circulation based on temperature.',
    time_limit: 30,
    created_by: 'system',
    created_at: new Date().toISOString(),
    tags: ['cooling', 'thermostat'],
  },
  {
    id: 'q4',
    question_text: 'What is the purpose of the radiator cap pressure rating?',
    options: [
      'Increases boiling point of coolant',
      'Prevents corrosion',
      'Filters coolant',
      'Measures temperature',
    ],
    correct_answer: 0,
    topic: 'Cooling System',
    difficulty: 'intermediate',
    learning_outcome: 'IMI Level 2 - LO 3.2',
    explanation: 'Pressurizing the cooling system raises the boiling point of the coolant, improving efficiency.',
    time_limit: 35,
    created_by: 'system',
    created_at: new Date().toISOString(),
    tags: ['cooling', 'pressure'],
  },
  
  // Advanced Level - Transmission
  {
    id: 'q5',
    question_text: 'In a manual transmission, what is the function of the synchromesh?',
    options: [
      'Matches gear speeds before engagement',
      'Lubricates the gearbox',
      'Engages the clutch',
      'Shifts gears automatically',
    ],
    correct_answer: 0,
    topic: 'Transmission',
    difficulty: 'advanced',
    learning_outcome: 'IMI Level 3 - LO 4.1',
    explanation: 'Synchromesh synchronizes the rotational speed of gears to allow smooth shifting.',
    time_limit: 40,
    created_by: 'system',
    created_at: new Date().toISOString(),
    tags: ['transmission', 'manual'],
  },
  
  // Expert Level - Electrical
  {
    id: 'q6',
    question_text: 'What is the typical voltage drop across a good battery cable connection?',
    options: ['Less than 0.1V', 'Between 0.5-1V', 'Between 1-2V', 'More than 2V'],
    correct_answer: 0,
    topic: 'Electrical Systems',
    difficulty: 'expert',
    learning_outcome: 'IMI Level 3 - LO 5.3',
    explanation: 'A good connection should have minimal voltage drop (less than 0.1V) to ensure efficient current flow.',
    time_limit: 45,
    created_by: 'system',
    created_at: new Date().toISOString(),
    tags: ['electrical', 'diagnostics'],
  },
  
  // More Foundation Questions
  {
    id: 'q7',
    question_text: 'Which component stores and supplies electrical energy to start the engine?',
    options: ['Battery', 'Alternator', 'Starter motor', 'Ignition coil'],
    correct_answer: 0,
    topic: 'Electrical Systems',
    difficulty: 'foundation',
    learning_outcome: 'IMI Level 1 - LO 2.1',
    explanation: 'The battery stores chemical energy and converts it to electrical energy when needed.',
    time_limit: 25,
    created_by: 'system',
    created_at: new Date().toISOString(),
    tags: ['electrical', 'battery'],
  },
  {
    id: 'q8',
    question_text: 'What safety equipment must be worn when working under a vehicle?',
    options: [
      'Safety glasses and gloves',
      'High-visibility vest only',
      'Hard hat only',
      'No special equipment needed',
    ],
    correct_answer: 0,
    topic: 'Workshop Safety',
    difficulty: 'foundation',
    learning_outcome: 'Health & Safety',
    explanation: 'Eye protection and gloves protect against debris, chemicals, and sharp edges.',
    time_limit: 20,
    created_by: 'system',
    created_at: new Date().toISOString(),
    tags: ['safety', 'ppe'],
  },
];

// Achievements
export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach1',
    code: 'perfect_lap',
    name: 'Perfect Lap',
    description: 'Answer all questions correctly in a single lap',
    icon: '🏆',
    rarity: 'rare',
  },
  {
    id: 'ach2',
    code: 'speed_demon',
    name: 'Speed Demon',
    description: 'Complete the fastest single lap',
    icon: '🚀',
    rarity: 'common',
  },
  {
    id: 'ach3',
    code: 'knowledge_king',
    name: 'Knowledge Champion',
    description: 'Achieve the highest accuracy in a session',
    icon: '🧠',
    rarity: 'rare',
  },
  {
    id: 'ach4',
    code: 'comeback_champion',
    name: 'Comeback Champion',
    description: 'Finish top 3 after starting in last place',
    icon: '💪',
    rarity: 'epic',
  },
  {
    id: 'ach5',
    code: 'sharpshooter',
    name: 'Sharpshooter',
    description: 'Answer 5 consecutive questions correctly',
    icon: '🎯',
    rarity: 'common',
  },
];

// Power-ups
export const MOCK_POWERUPS: PowerUp[] = [
  {
    id: 'pw1',
    type: 'nitro',
    name: 'Nitro Boost',
    description: '3-second speed increase',
    icon: '⚡',
    duration_ms: 3000,
  },
  {
    id: 'pw2',
    type: 'shield',
    name: 'Shield',
    description: 'Blocks next penalty',
    icon: '🛡️',
  },
  {
    id: 'pw3',
    type: 'shortcut',
    name: 'Shortcut',
    description: 'Unlocks alternate route',
    icon: '🔓',
  },
  {
    id: 'pw4',
    type: 'lifeline',
    name: 'Lifeline',
    description: '50/50 on next question',
    icon: '❓',
  },
];

// Generate session code
export function generateSessionCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

// Get random questions by difficulty
export function getRandomQuestions(
  count: number,
  difficulty?: string,
  topic?: string
): Question[] {
  let filtered = MOCK_QUESTIONS;
  
  if (difficulty) {
    filtered = filtered.filter(q => q.difficulty === difficulty);
  }
  
  if (topic) {
    filtered = filtered.filter(q => q.topic === topic);
  }
  
  // Shuffle and take count
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
