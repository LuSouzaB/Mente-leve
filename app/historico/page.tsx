"use client";

import { useEffect, useState } from "react";
import { useUser } from "@/hooks/useUser";
import Navbar from "@/components/Navbar";
import MoodChart from "@/components/MoodChart";
import { listRecentEntries } from "@/services/entries";
import type { DailyEntry } from "@/types/database";

type EntryRow = DailyEntry & { habitNames: string[] };

function last30DayKeys(): string[] {
  const days: string[] = [];
  const now = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    days.push(d.toISOString().slice(0, 10));
  }
  return days;
}

function formatDate(key: string) {
  return new Date(key + "T00:00:00").toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
  });
}

const MOOD_EMOJI: Record<number, string> = {
  1: "😞",
  2: "🙁",
  3: "😐",
  4: "🙂",
  5: "😄",
};

export default function HistoricoPage() {
  const { user, loading: userLoading } = useUser();
  const [entries, setEntries] = useState<EntryRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    listRecentEntries(user.id, 30).then((data) => {
      setEntries(data);
      setLoading(false);
    });
  }, [user]);

  const entriesByDate = new Map(entries.map((e) => [e.entry_date, e]));
  const chartData = last30DayKeys().map((key) => ({
    date: key,
    mood: entriesByDate.get(key)?.mood ?? null,
  }));

  const filled = [...entries].reverse();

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
        <header className="mb-6">
          <div className="mb-0.5 text-xs font-semibold uppercase tracking-widest text-ink-soft">
            Seu percurso
          </div>
          <h1 className="font-display text-2xl font-semibold text-sage-deep">
            Histórico
          </h1>
        </header>

        <section className="mb-5 rounded-xl2 bg-white p-5 shadow-soft">
          <h2 className="font-display text-lg font-semibold text-sage-deep">
            Humor — últimos 30 dias
          </h2>
          <p className="mb-2 text-[13.5px] text-ink-soft">
            Só o padrão, sem interpretação — quem lê os sinais é você (ou seu
            terapeuta).
          </p>
          <MoodChart data={chartData} />
        </section>

        <section className="rounded-xl2 bg-white p-5 shadow-soft">
          <h2 className="mb-3 font-display text-lg font-semibold text-sage-deep">
            Registros por dia
          </h2>

          {filled.length === 0 ? (
            <p className="py-4 text-center text-sm text-ink-soft">
              Nenhum dia registrado ainda.
            </p>
          ) : (
            filled.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center gap-3 border-b border-line py-2.5 text-[13.5px] last:border-none"
              >
                <div className="w-[70px] flex-shrink-0 text-ink-soft">
                  {formatDate(entry.entry_date)}
                </div>
                <div className="w-6 text-lg">
                  {entry.mood ? MOOD_EMOJI[entry.mood] : "—"}
                </div>
                <div className="flex-1 text-[12.5px] text-ink-soft">
                  {entry.habitNames.length > 0
                    ? entry.habitNames.join(" · ")
                    : "Sem hábitos marcados"}
                </div>
              </div>
            ))
          )}
        </section>
      </div>

      <Navbar />
    </main>
  );
}
