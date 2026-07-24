"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError("Email ou senha incorretos. Tente novamente.");
      return;
    }

    router.push("/hoje");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-5">
      <div className="w-full max-w-[420px] rounded-xl2 bg-white p-6 shadow-soft">
        <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-ink-soft">
          Bem-vinda(o) de volta
        </div>
        <h1 className="mb-4 font-display text-2xl font-semibold text-sage-deep">
          Entrar no Mente Leve
        </h1>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            required
            placeholder="Seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-3 w-full rounded-xl border-[1.5px] border-line bg-[#FBFAF7] px-3.5 py-3 text-[15px] focus:border-sage focus:outline-none"
          />
          <input
            type="password"
            required
            placeholder="Sua senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-3 w-full rounded-xl border-[1.5px] border-line bg-[#FBFAF7] px-3.5 py-3 text-[15px] focus:border-sage focus:outline-none"
          />

          {error && (
            <p className="mb-3 text-sm font-medium text-[#8A4A34]">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-sage-deep py-3 text-[15px] font-semibold text-white disabled:opacity-60"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-ink-soft">
          Ainda não tem conta?{" "}
          <Link href="/cadastro" className="font-semibold text-sage-deep">
            Criar conta
          </Link>
        </p>
      </div>
    </main>
  );
}
