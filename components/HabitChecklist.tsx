"use client";

import { useState } from "react";
import type { Habit } from "@/types/database";

interface HabitChecklistProps {
  habits: Habit[];
  checkedIds: string[];
  onToggle: (habitId: string) => void;
  onAdd: (name: string) => void;
  onRemove: (habitId: string) => void;
}

export default function HabitChecklist({
  habits,
  checkedIds,
  onToggle,
  onAdd,
  onRemove,
}: HabitChecklistProps) {
  const [newHabit, setNewHabit] = useState("");

  function handleAdd() {
    const trimmed = newHabit.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setNewHabit("");
  }

  return (
    <div>
      {habits.map((habit) => {
        const checked = checkedIds.includes(habit.id);
        return (
          <div
            key={habit.id}
            className="flex items-center gap-3 border-b border-line py-2.5 last:border-none"
          >
            <button
              onClick={() => onToggle(habit.id)}
              className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-lg border-2 text-sm text-white ${
                checked ? "border-sage bg-sage" : "border-line"
              }`}
            >
              {checked ? "✓" : ""}
            </button>
            <span className="flex-1 text-[14.5px]">{habit.name}</span>
            <button
              onClick={() => onRemove(habit.id)}
              className="px-1.5 py-1 text-[13px] text-ink-soft opacity-60"
            >
              remover
            </button>
          </div>
        );
      })}

      <div className="mt-3 flex gap-2">
        <input
          type="text"
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          placeholder="Adicionar outro hábito..."
          className="mb-0 flex-1 rounded-xl border-[1.5px] border-line bg-[#FBFAF7] px-3.5 py-2.5 text-sm"
        />
        <button
          onClick={handleAdd}
          className="whitespace-nowrap rounded-xl bg-sage-light px-4 text-sm font-semibold text-sage-deep"
        >
          Adicionar
        </button>
      </div>
    </div>
  );
}
