import { create } from 'zustand';
import type { Profile, Session, Participant, Question, Track } from '@/types';

// Main App Store
interface AppState {
  // User
  user: Profile | null;
  setUser: (user: Profile | null) => void;
  
  // Current Session
  currentSession: Session | null;
  setCurrentSession: (session: Session | null) => void;
  
  // Current Participant (for students)
  currentParticipant: Participant | null;
  setCurrentParticipant: (participant: Participant | null) => void;
  
  // Loading & Error States
  isLoading: boolean;
  error: string | null;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  
  // UI State
  isMobile: boolean;
  setIsMobile: (mobile: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  
  currentSession: null,
  setCurrentSession: (session) => set({ currentSession: session }),
  
  currentParticipant: null,
  setCurrentParticipant: (participant) => set({ currentParticipant: participant }),
  
  isLoading: false,
  error: null,
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  
  isMobile: window.innerWidth < 768,
  setIsMobile: (isMobile) => set({ isMobile }),
}));

// Racing Store
interface RacingState {
  // Racing State
  isRacing: boolean;
  isPaused: boolean;
  raceStartTime: number | null;
  
  // Current Question
  currentQuestion: Question | null;
  questionStartTime: number | null;
  isAnswering: boolean;
  
  // Participants in Race
  participants: Map<string, Participant>;
  
  // Leaderboard
  leaderboard: Participant[];
  
  // Actions
  startRace: () => void;
  pauseRace: () => void;
  resumeRace: () => void;
  endRace: () => void;
  
  setCurrentQuestion: (question: Question | null) => void;
  setQuestionStartTime: (time: number | null) => void;
  setIsAnswering: (answering: boolean) => void;
  
  updateParticipant: (id: string, participant: Participant) => void;
  updateLeaderboard: (leaderboard: Participant[]) => void;
  
  reset: () => void;
}

export const useRacingStore = create<RacingState>((set, get) => ({
  isRacing: false,
  isPaused: false,
  raceStartTime: null,
  
  currentQuestion: null,
  questionStartTime: null,
  isAnswering: false,
  
  participants: new Map(),
  leaderboard: [],
  
  startRace: () => set({ isRacing: true, isPaused: false, raceStartTime: Date.now() }),
  pauseRace: () => set({ isPaused: true }),
  resumeRace: () => set({ isPaused: false }),
  endRace: () => set({ isRacing: false, isPaused: false }),
  
  setCurrentQuestion: (question) => set({ currentQuestion: question }),
  setQuestionStartTime: (time) => set({ questionStartTime: time }),
  setIsAnswering: (answering) => set({ isAnswering: answering }),
  
  updateParticipant: (id, participant) => {
    const participants = new Map(get().participants);
    participants.set(id, participant);
    set({ participants });
  },
  
  updateLeaderboard: (leaderboard) => set({ leaderboard }),
  
  reset: () => set({
    isRacing: false,
    isPaused: false,
    raceStartTime: null,
    currentQuestion: null,
    questionStartTime: null,
    isAnswering: false,
    participants: new Map(),
    leaderboard: [],
  }),
}));

// Teacher Dashboard Store
interface TeacherState {
  // Questions
  questions: Question[];
  selectedQuestions: string[];
  
  // Tracks
  tracks: Track[];
  selectedTrack: Track | null;
  
  // Session Management
  activeSessions: Session[];
  
  // Actions
  setQuestions: (questions: Question[]) => void;
  addQuestion: (question: Question) => void;
  updateQuestion: (id: string, question: Question) => void;
  deleteQuestion: (id: string) => void;
  
  setSelectedQuestions: (ids: string[]) => void;
  toggleQuestionSelection: (id: string) => void;
  
  setTracks: (tracks: Track[]) => void;
  setSelectedTrack: (track: Track | null) => void;
  
  setActiveSessions: (sessions: Session[]) => void;
  addSession: (session: Session) => void;
  updateSession: (id: string, session: Session) => void;
}

export const useTeacherStore = create<TeacherState>((set, get) => ({
  questions: [],
  selectedQuestions: [],
  
  tracks: [],
  selectedTrack: null,
  
  activeSessions: [],
  
  setQuestions: (questions) => set({ questions }),
  addQuestion: (question) => set({ questions: [...get().questions, question] }),
  updateQuestion: (id, question) => set({
    questions: get().questions.map(q => q.id === id ? question : q),
  }),
  deleteQuestion: (id) => set({
    questions: get().questions.filter(q => q.id !== id),
  }),
  
  setSelectedQuestions: (ids) => set({ selectedQuestions: ids }),
  toggleQuestionSelection: (id) => {
    const selected = get().selectedQuestions;
    set({
      selectedQuestions: selected.includes(id)
        ? selected.filter(qid => qid !== id)
        : [...selected, id],
    });
  },
  
  setTracks: (tracks) => set({ tracks }),
  setSelectedTrack: (track) => set({ selectedTrack: track }),
  
  setActiveSessions: (sessions) => set({ activeSessions: sessions }),
  addSession: (session) => set({
    activeSessions: [...get().activeSessions, session],
  }),
  updateSession: (id, session) => set({
    activeSessions: get().activeSessions.map(s => s.id === id ? session : s),
  }),
}));
