"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function CadastroPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
      },
    });

    setLoading(false);

    if (error) {
      setError(
        error.message.includes("already registered")
          ? "Esse email já tem uma conta. Tente entrar."
          : "Não foi possível criar a conta. Verifique os dados e tente de novo."
      );
      return;
    }

    setSuccess(true);
  }

  if (success) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-bg px-5">
        <div className="w-full max-w-[420px] rounded-xl2 bg-white p-6 text-center shadow-soft">
          <h1 className="mb-2 font-display text-2xl font-semibold text-sage-deep">
            Quase lá!
          </h1>
          <p className="text-sm text-ink-soft">
            Enviamos um link de confirmação para <strong>{email}</strong>.
            Confirme seu email para começar a usar o Mente Leve.
          </p>
          <Link
            href="/login"
            className="mt-5 inline-block w-full rounded-xl bg-sage-deep py-3 text-[15px] font-semibold text-white"
          >
            Ir para o login
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-bg px-5">
      <div className="w-full max-w-[420px] rounded-xl2 bg-white p-6 shadow-soft">
        <div className="mb-1 text-xs font-semibold uppercase tracking-widest text-ink-soft">
          Bem-vinda(o)
        </div>
        <h1 className="mb-1 font-display text-2xl font-semibold text-sage-deep">
          Criar conta no Mente Leve
        </h1>
        <p className="mb-4 text-[14.5px] leading-relaxed text-ink-soft">
          Um espaço simples para acompanhar como você está e criar pequenos
          hábitos de cuidado — no seu ritmo, sem cobrança.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            required
            placeholder="Como podemos te chamar?"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
            className="mb-3 w-full rounded-xl border-[1.5px] border-line bg-[#FBFAF7] px-3.5 py-3 text-[15px] focus:border-sage focus:outline-none"
          />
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
            minLength={6}
            placeholder="Crie uma senha (mín. 6 caracteres)"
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
            {loading ? "Criando conta..." : "Criar conta"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-ink-soft">
          Já tem conta?{" "}
          <Link href="/login" className="font-semibold text-sage-deep">
            Entrar
          </Link>
        </p>
      </div>
    </main>
  );
}
