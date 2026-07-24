"use client";

import { useEffect, useState, useCallback } from "react";
import { useUser } from "@/hooks/useUser";
import Navbar from "@/components/Navbar";
import Disclaimer from "@/components/Disclaimer";
import MoodSelector from "@/components/MoodSelector";
import HabitChecklist from "@/components/HabitChecklist";
import { listHabits, addHabit, removeHabit } from "@/services/habits";
import {
  getEntryByDate,
  upsertMood,
  toggleHabitForEntry,
  todayKey,
} from "@/services/entries";
import type { Habit, Mood } from "@/types/database";

export default function HojePage() {
  const { user, loading: userLoading } = useUser();

  const [habits, setHabits] = useState<Habit[]>([]);
  const [entryId, setEntryId] = useState<string | null>(null);
  const [mood, setMood] = useState<Mood | null>(null);
  const [note, setNote] = useState("");
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [saveNote, setSaveNote] = useState("");
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    const [habitsList, entry] = await Promise.all([
      listHabits(user.id),
      getEntryByDate(user.id, todayKey()),
    ]);

    setHabits(habitsList);
    if (entry) {
      setEntryId(entry.id);
      setMood(entry.mood);
      setNote(entry.note ?? "");
      setCheckedIds(entry.checkedHabitIds);
    }
    setLoading(false);
  }, [user]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleSaveMood() {
    if (!user) return;
    const saved = await upsertMood(user.id, todayKey(), mood, note.trim());
    setEntryId(saved.id);
    setSaveNote("Registro salvo ✓");
    setTimeout(() => setSaveNote(""), 2200);
  }

  async function handleToggleHabit(habitId: string) {
    if (!user) return;

    // Garante que existe um registro do dia antes de marcar o hábito
    let currentEntryId = entryId;
    if (!currentEntryId) {
      const saved = await upsertMood(user.id, todayKey(), mood, note.trim());
      currentEntryId = saved.id;
      setEntryId(saved.id);
    }

    const isChecked = checkedIds.includes(habitId);
    await toggleHabitForEntry(currentEntryId, habitId, !isChecked);
    setCheckedIds((prev) =>
      isChecked ? prev.filter((id) => id !== habitId) : [...prev, habitId]
    );
  }

  async function handleAddHabit(name: string) {
    if (!user) return;
    const habit = await addHabit(user.id, name);
    setHabits((prev) => [...prev, habit]);
  }

  async function handleRemoveHabit(habitId: string) {
    await removeHabit(habitId);
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
    setCheckedIds((prev) => prev.filter((id) => id !== habitId));
  }

  const displayName = user?.user_metadata?.full_name || user?.email || "";
  const todayLabel = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });

  if (userLoading || loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-bg">
        <p className="text-ink-soft">Carregando...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-bg px-5 pb-32 pt-7">
      <div className="mx-auto max-w-lg">
        <header className="mb-6 flex items-start justify-between">
          <div>
            <div className="mb-0.5 text-xs font-semibold uppercase tracking-widest text-ink-soft">
              {todayLabel}
            </div>
            <h1 className="font-display text-2xl font-semibold text-sage-deep">
              Olá, {displayName}
            </h1>
          </div>
        </header>

        <section className="mb-5 rounded-xl2 bg-white p-5 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-sage-deep">
            Como você está agora?
          </h2>
          <p className="mb-4 text-[13.5px] text-ink-soft">
            Escolha o que mais combina com este momento.
          </p>

          <MoodSelector value={mood} onChange={setMood} />

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Quer registrar algo sobre hoje? (opcional)"
            className="mb-3 min-h-[64px] w-full rounded-xl border-[1.5px] border-line bg-[#FBFAF7] px-3 py-2.5 text-sm focus:border-sage focus:outline-none"
          />

          <button
            onClick={handleSaveMood}
            className="w-full rounded-xl bg-sage-deep py-3 text-[15px] font-semibold text-white"
          >
            Salvar registro do dia
          </button>
          <div className="mt-1 h-4 text-center text-[12.5px] font-semibold text-sage-deep">
            {saveNote}
          </div>
        </section>

        <section className="mb-5 rounded-xl2 bg-white p-5 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-sage-deep">
            Cuidados de hoje
          </h2>
          <p className="mb-3 text-[13.5px] text-ink-soft">
            Marque o que você já fez — sem culpa pelo que faltar.
          </p>

          <HabitChecklist
            habits={habits}
            checkedIds={checkedIds}
            onToggle={handleToggleHabit}
            onAdd={handleAddHabit}
            onRemove={handleRemoveHabit}
          />
        </section>

        <Disclaimer />
      </div>

      <Navbar />
    </main>
  );
}
