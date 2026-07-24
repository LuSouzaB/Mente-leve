import { createBrowserClient } from "@supabase/ssr";

/**
 * Cliente Supabase para uso em componentes do lado do cliente ("use client").
 *
 * Observação: não usamos o genérico `<Database>` aqui de propósito. As
 * tabelas foram tipadas manualmente em `types/database.ts` e aplicadas
 * diretamente nas funções de `services/`, o que evita conflitos de
 * inferência de tipos entre versões do supabase-js e um schema
 * escrito à mão (sem gerar via `supabase gen types`).
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
