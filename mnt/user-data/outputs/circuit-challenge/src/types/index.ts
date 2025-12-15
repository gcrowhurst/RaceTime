// Core Types
export type UserRole = 'teacher' | 'student';
export type SessionStatus = 'waiting' | 'countdown' | 'active' | 'paused' | 'finished';
export type Difficulty = 'foundation' | 'intermediate' | 'advanced' | 'expert';
export type TrackDifficulty = 'beginner' | 'intermediate' | 'advanced' | 'expert';
export type ScoringMode = 'sprint' | 'knowledge' | 'balanced' | 'team';
export type QuestionFrequency = 'every_lap' | 'every_checkpoint' | 'random';
export type PowerUpType = 'nitro' | 'shield' | 'shortcut' | 'time_freeze' | 'lifeline';
export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

// User Profile
export interface Profile {
  id: string;
  role: UserRole;
  display_name: string;
  avatar_url?: string;
  school_id?: string;
  created_at: string;
}

// Question System
export interface Question {
  id: string;
  question_text: string;
  image_url?: string;
  options: string[]; // Always 4 options
  correct_answer: number; // Index 0-3
  topic: string;
  difficulty: Difficulty;
  learning_outcome?: string;
  explanation?: string;
  time_limit: number; // Seconds
  created_by: string;
  created_at: string;
  tags: string[];
}

export interface QuestionResponse {
  id: string;
  session_id: string;
  participant_id: string;
  question_id: string;
  answer_index: number;
  is_correct: boolean;
  time_taken_ms: number;
  timestamp: string;
}

// Track System
export interface Vector2D {
  x: number;
  y: number;
}

export interface TrackPiece {
  id: string;
  type: 'straight' | 'corner' | 'start_finish';
  position: Vector2D;
  rotation: number; // degrees
  length?: number;
}

export interface Obstacle {
  id: string;
  type: 'wall' | 'cone' | 'barrier';
  position: Vector2D;
  size: Vector2D;
}

export interface CheckpointPosition {
  id: string;
  position: Vector2D;
  trigger_radius: number;
  question_set_id?: string;
  is_mandatory: boolean;
}

export interface TrackLayout {
  grid_size: { width: number; height: number };
  pieces: TrackPiece[];
  checkpoints: CheckpointPosition[];
  obstacles: Obstacle[];
}

export interface Track {
  id: string;
  name: string;
  description: string;
  difficulty: TrackDifficulty;
  layout_data: TrackLayout;
  thumbnail_url?: string;
  total_checkpoints: number;
  estimated_duration: number; // minutes
  created_by: string;
  is_public: boolean;
  created_at: string;
  tags: string[];
}

// Session System
export interface RewardConfig {
  speed_boost_ms: number;
  nitro_charge?: boolean;
  shortcut_unlock?: boolean;
  points: number;
}

export interface PenaltyConfig {
  time_penalty_ms: number;
  speed_reduction?: number;
  spawn_obstacle?: boolean;
  points_deduction: number;
}

export interface SessionRules {
  laps: number;
  question_frequency: QuestionFrequency;
  time_per_question: number;
  correct_reward: RewardConfig;
  incorrect_penalty: PenaltyConfig;
  scoring_mode: ScoringMode;
  max_participants: number;
}

export interface Session {
  id: string;
  code: string; // 6-digit join code
  track_id: string;
  question_set_ids: string[];
  host_id: string;
  rules: SessionRules;
  status: SessionStatus;
  participants: Participant[];
  created_at: string;
  started_at?: string;
  finished_at?: string;
}

// Participant & Vehicle
export interface Vehicle {
  color: string;
  number?: number;
  name?: string;
}

export interface Participant {
  id: string;
  session_id: string;
  user_id: string;
  display_name: string;
  vehicle_color: string;
  team_id?: string;
  current_position: number;
  current_lap: number;
  checkpoints_passed: number;
  correct_answers: number;
  total_questions: number;
  total_time_ms: number;
  final_position?: number;
  achievements: string[];
  created_at: string;
  is_ready: boolean;
}

// Racing Engine
export interface VehicleState {
  id: string;
  participant_id: string;
  position: Vector2D;
  velocity: Vector2D;
  rotation: number; // degrees
  speed: number;
  lap: number;
  last_checkpoint: number;
  active_power_ups: PowerUpType[];
  is_boosting: boolean;
  is_shielded: boolean;
}

export interface CollisionBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

// Power-ups
export interface PowerUp {
  id: string;
  type: PowerUpType;
  name: string;
  description: string;
  icon: string;
  duration_ms?: number;
}

// Achievements
export interface Achievement {
  id: string;
  code: string;
  name: string;
  description: string;
  icon: string;
  rarity: AchievementRarity;
}

export interface UserAchievement {
  user_id: string;
  achievement_id: string;
  unlocked_at: string;
  session_id: string;
}

// Analytics
export interface SessionAnalytics {
  session_id: string;
  total_participants: number;
  avg_accuracy: number;
  avg_completion_time: number;
  question_performance: QuestionPerformance[];
  top_performers: ParticipantSummary[];
}

export interface QuestionPerformance {
  question_id: string;
  question_text: string;
  total_attempts: number;
  correct_count: number;
  accuracy: number;
  avg_time_ms: number;
  common_wrong_answer?: string;
}

export interface ParticipantSummary {
  participant_id: string;
  display_name: string;
  final_position: number;
  accuracy: number;
  total_time_ms: number;
  achievements: string[];
}

// UI State
export interface QuestionModalState {
  isOpen: boolean;
  question: Question | null;
  timeRemaining: number;
  onAnswer: (answerIndex: number) => void;
  onSkip: () => void;
}

export interface LeaderboardEntry {
  participant_id: string;
  display_name: string;
  position: number;
  lap: number;
  accuracy: number;
  total_time: string;
  vehicle_color: string;
  is_current_user: boolean;
}

// Realtime Events
export interface PositionUpdate {
  user_id: string;
  position: Vector2D;
  rotation: number;
  velocity: Vector2D;
  timestamp: number;
}

export interface AnswerSubmitted {
  user_id: string;
  question_id: string;
  is_correct: boolean;
  points_earned: number;
  timestamp: number;
}

export interface SessionStateChange {
  session_id: string;
  status: SessionStatus;
  countdown?: number;
  timestamp: number;
}

export interface LapCompleted {
  user_id: string;
  lap_number: number;
  lap_time_ms: number;
  timestamp: number;
}

export interface CheckpointReached {
  user_id: string;
  checkpoint_id: string;
  checkpoint_number: number;
  timestamp: number;
}

// Form Types
export interface CreateSessionForm {
  track_id: string;
  question_set_ids: string[];
  rules: SessionRules;
}

export interface JoinSessionForm {
  code: string;
  display_name: string;
  vehicle_color: string;
  team_id?: string;
}

export interface CreateQuestionForm {
  question_text: string;
  image_url?: string;
  options: string[];
  correct_answer: number;
  topic: string;
  difficulty: Difficulty;
  learning_outcome?: string;
  explanation?: string;
  time_limit: number;
  tags: string[];
}

// Constants
export const VEHICLE_COLORS = [
  '#E63946', // Red
  '#00D9FF', // Blue
  '#06FFA5', // Green
  '#FFD60A', // Yellow
  '#FF6B35', // Orange
  '#9D4EDD', // Purple
  '#06FFB4', // Cyan
  '#FF006E', // Magenta
] as const;

export const DEFAULT_SESSION_RULES: SessionRules = {
  laps: 3,
  question_frequency: 'every_checkpoint',
  time_per_question: 30,
  correct_reward: {
    speed_boost_ms: 2000,
    nitro_charge: true,
    points: 10,
  },
  incorrect_penalty: {
    time_penalty_ms: 5000,
    speed_reduction: 30,
    points_deduction: 5,
  },
  scoring_mode: 'balanced',
  max_participants: 20,
};

// Racing Physics Constants
export const PHYSICS = {
  MAX_SPEED: 8,
  ACCELERATION: 0.3,
  DECELERATION: 0.2,
  FRICTION: 0.95,
  TURN_SPEED: 3,
  BOOST_MULTIPLIER: 1.5,
  COLLISION_DAMPING: 0.5,
} as const;
