"use client";

import type { Mood } from "@/types/database";

const MOODS: { value: Mood; emoji: string; label: string }[] = [
  { value: 1, emoji: "😞", label: "Muito mal" },
  { value: 2, emoji: "🙁", label: "Mal" },
  { value: 3, emoji: "😐", label: "Neutro" },
  { value: 4, emoji: "🙂", label: "Bem" },
  { value: 5, emoji: "😄", label: "Muito bem" },
];

interface MoodSelectorProps {
  value: Mood | null;
  onChange: (mood: Mood) => void;
}

export default function MoodSelector({ value, onChange }: MoodSelectorProps) {
  return (
    <div className="mb-4 flex justify-between gap-2">
      {MOODS.map((m) => (
        <button
          key={m.value}
          type="button"
          onClick={() => onChange(m.value)}
          className={`flex flex-1 flex-col items-center gap-1 rounded-2xl border-2 px-1 py-3 text-2xl transition-transform ${
            value === m.value
              ? "-translate-y-0.5 border-sage bg-sage-light"
              : "border-line bg-[#FBFAF7] text-ink-soft"
          }`}
        >
          <span>{m.emoji}</span>
          <span className="text-[10.5px] font-semibold">{m.label}</span>
        </button>
      ))}
    </div>
  );
}
