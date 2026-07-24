import { createClient } from "@/lib/supabase/client";
import type { DailyEntry, Mood } from "@/types/database";

// O client só é criado na primeira chamada real (nunca no carregamento do
// módulo), pra não quebrar o build estático quando as variáveis de
// ambiente do Supabase ainda não foram configuradas.
let _supabase: ReturnType<typeof createClient> | null = null;
function getSupabase() {
  if (!_supabase) _supabase = createClient();
  return _supabase;
}

export interface EntryWithHabits extends DailyEntry {
  checkedHabitIds: string[];
}

/** Retorna a data de hoje no formato YYYY-MM-DD (fuso local do navegador). */
export function todayKey(): string {
  const d = new Date();
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 10);
}

export async function getEntryByDate(
  userId: string,
  date: string
): Promise<EntryWithHabits | null> {
  const { data, error } = await getSupabase()
    .from("daily_entries")
    .select("*")
    .eq("user_id", userId)
    .eq("entry_date", date)
    .maybeSingle();

  if (error) throw error;
  const entry = data as DailyEntry | null;
  if (!entry) return null;

  const { data: entryHabitsData, error: ehError } = await getSupabase()
    .from("entry_habits")
    .select("habit_id, checked")
    .eq("entry_id", entry.id);

  if (ehError) throw ehError;

  const entryHabits = (entryHabitsData ?? []) as {
    habit_id: string;
    checked: boolean;
  }[];

  return {
    ...entry,
    checkedHabitIds: entryHabits
      .filter((eh) => eh.checked)
      .map((eh) => eh.habit_id),
  };
}

export async function upsertMood(
  userId: string,
  date: string,
  mood: Mood | null,
  note: string
): Promise<DailyEntry> {
  const { data, error } = await getSupabase()
    .from("daily_entries")
    .upsert(
      { user_id: userId, entry_date: date, mood, note },
      { onConflict: "user_id,entry_date" }
    )
    .select()
    .single();

  if (error) throw error;
  return data as DailyEntry;
}

export async function toggleHabitForEntry(
  entryId: string,
  habitId: string,
  checked: boolean
): Promise<void> {
  const { error } = await getSupabase()
    .from("entry_habits")
    .upsert(
      { entry_id: entryId, habit_id: habitId, checked },
      { onConflict: "entry_id,habit_id" }
    );

  if (error) throw error;
}

/** Busca os registros dos últimos `days` dias (incluindo hoje) pra tela de histórico. */
export async function listRecentEntries(
  userId: string,
  days: number = 30
): Promise<(DailyEntry & { habitNames: string[] })[]> {
  const since = new Date();
  since.setDate(since.getDate() - (days - 1));
  const sinceKey = since.toISOString().slice(0, 10);

  const { data, error } = await getSupabase()
    .from("daily_entries")
    .select("*")
    .eq("user_id", userId)
    .gte("entry_date", sinceKey)
    .order("entry_date", { ascending: true });

  if (error) throw error;
  const entries = (data ?? []) as DailyEntry[];
  if (entries.length === 0) return [];

  const entryIds = entries.map((e) => e.id);
  const { data: entryHabitsData, error: ehError } = await getSupabase()
    .from("entry_habits")
    .select("entry_id, checked, habit_id, habits(name)")
    .in("entry_id", entryIds)
    .eq("checked", true);

  if (ehError) throw ehError;

  const entryHabits = (entryHabitsData ?? []) as {
    entry_id: string;
    checked: boolean;
    habit_id: string;
    habits: { name: string } | { name: string }[] | null;
  }[];

  return entries.map((entry) => ({
    ...entry,
    habitNames: entryHabits
      .filter((eh) => eh.entry_id === entry.id)
      .map((eh) => (Array.isArray(eh.habits) ? eh.habits[0]?.name : eh.habits?.name))
      .filter((name): name is string => Boolean(name)),
  }));
}
