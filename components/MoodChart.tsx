"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface MoodChartProps {
  data: { date: string; mood: number | null }[];
}

const MOOD_EMOJI: Record<number, string> = {
  1: "😞",
  2: "🙁",
  3: "😐",
  4: "🙂",
  5: "😄",
};

export default function MoodChart({ data }: MoodChartProps) {
  const hasData = data.some((d) => d.mood !== null);

  if (!hasData) {
    return (
      <div className="py-6 text-center text-sm text-ink-soft">
        Ainda sem registros suficientes.
        <br />
        Volte à aba &quot;Hoje&quot; para começar.
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={140}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="#E3DFD3" vertical={false} />
        <XAxis dataKey="date" hide />
        <YAxis
          domain={[1, 5]}
          ticks={[1, 2, 3, 4, 5]}
          tickFormatter={(v) => MOOD_EMOJI[v] ?? ""}
          width={28}
          axisLine={false}
          tickLine={false}
          fontSize={13}
        />
        <Line
          type="monotone"
          dataKey="mood"
          stroke="#6E8A6E"
          strokeWidth={2.5}
          dot={{ r: 3.2, fill: "#4F6B4F" }}
          connectNulls
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
