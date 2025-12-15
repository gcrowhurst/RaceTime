import { createClient } from '@supabase/supabase-js';

// These would normally come from environment variables
// For now, using placeholder values - users will need to set up their own Supabase project
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Realtime channel helpers
export function createSessionChannel(sessionCode: string) {
  return supabase.channel(`session:${sessionCode}`);
}

// Database query helpers
export const db = {
  // Profiles
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },
  
  // Questions
  async getQuestions(teacherId?: string) {
    let query = supabase.from('questions').select('*');
    
    if (teacherId) {
      query = query.eq('created_by', teacherId);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  },
  
  async createQuestion(question: any) {
    const { data, error } = await supabase
      .from('questions')
      .insert(question)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
  
  // Tracks
  async getTracks(isPublic = true) {
    const { data, error } = await supabase
      .from('tracks')
      .select('*')
      .eq('is_public', isPublic);
    
    if (error) throw error;
    return data;
  },
  
  async createTrack(track: any) {
    const { data, error } = await supabase
      .from('tracks')
      .insert(track)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
  
  // Sessions
  async createSession(session: any) {
    const { data, error } = await supabase
      .from('sessions')
      .insert(session)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
  
  async getSession(code: string) {
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('code', code)
      .single();
    
    if (error) throw error;
    return data;
  },
  
  async updateSessionStatus(sessionId: string, status: string) {
    const { data, error } = await supabase
      .from('sessions')
      .update({ status })
      .eq('id', sessionId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
  
  // Participants
  async createParticipant(participant: any) {
    const { data, error } = await supabase
      .from('session_participants')
      .insert(participant)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
  
  async getSessionParticipants(sessionId: string) {
    const { data, error } = await supabase
      .from('session_participants')
      .select('*')
      .eq('session_id', sessionId);
    
    if (error) throw error;
    return data;
  },
  
  // Question Responses
  async saveQuestionResponse(response: any) {
    const { data, error } = await supabase
      .from('question_responses')
      .insert(response)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Auth helpers
export const auth = {
  async signUp(email: string, password: string, role: 'teacher' | 'student') {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { role },
      },
    });
    
    if (error) throw error;
    return data;
  },
  
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) throw error;
    return data;
  },
  
  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },
  
  async getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
  },
};
