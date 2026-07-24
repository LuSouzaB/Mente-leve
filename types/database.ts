export type Mood = 1 | 2 | 3 | 4 | 5;

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  is_default: boolean;
  created_at: string;
}

export interface DailyEntry {
  id: string;
  user_id: string;
  entry_date: string; // formato YYYY-MM-DD
  mood: Mood | null;
  note: string | null;
  created_at: string;
  updated_at: string;
}

export interface EntryHabit {
  id: string;
  entry_id: string;
  habit_id: string;
  checked: boolean;
}

/**
 * Tipagem simplificada do schema Supabase, usada pelo cliente tipado
 * (createClient<Database>()). Reflete as tabelas criadas em supabase/schema.sql.
 */
export interface Database {
  public: {
    Tables: {
      habits: {
        Row: Habit;
        Insert: Partial<Habit> & { user_id: string; name: string };
        Update: Partial<Habit>;
      };
      daily_entries: {
        Row: DailyEntry;
        Insert: Partial<DailyEntry> & { user_id: string; entry_date: string };
        Update: Partial<DailyEntry>;
      };
      entry_habits: {
        Row: EntryHabit;
        Insert: Partial<EntryHabit> & { entry_id: string; habit_id: string };
        Update: Partial<EntryHabit>;
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
