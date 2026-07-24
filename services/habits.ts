import { createClient } from "@/lib/supabase/client";
import type { Habit } from "@/types/database";

// O client só é criado na primeira chamada real (nunca no carregamento do
// módulo), pra não quebrar o build estático quando as variáveis de
// ambiente do Supabase ainda não foram configuradas.
let _supabase: ReturnType<typeof createClient> | null = null;
function getSupabase() {
  if (!_supabase) _supabase = createClient();
  return _supabase;
}

export async function listHabits(userId: string): Promise<Habit[]> {
  const { data, error } = await getSupabase()
    .from("habits")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return (data ?? []) as Habit[];
}

export async function addHabit(userId: string, name: string): Promise<Habit> {
  const { data, error } = await getSupabase()
    .from("habits")
    .insert({ user_id: userId, name, is_default: false })
    .select()
    .single();

  if (error) throw error;
  return data as Habit;
}

export async function removeHabit(habitId: string): Promise<void> {
  const { error } = await getSupabase()
    .from("habits")
    .delete()
    .eq("id", habitId);
  if (error) throw error;
}
