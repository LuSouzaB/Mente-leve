import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

type CookieToSet = {
  name: string;
  value: string;
  options?: Parameters<Awaited<ReturnType<typeof cookies>>["set"]>[2];
};

/**
 * Cliente Supabase para uso em Server Components, Server Actions e Route Handlers.
 * Precisa ser recriado a cada requisição (por isso é uma função assíncrona).
 *
 * Observação: não usamos o genérico `<Database>` aqui de propósito — ver
 * o comentário equivalente em `lib/supabase/client.ts`.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: CookieToSet[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Chamado a partir de um Server Component — pode ser ignorado
            // se houver middleware atualizando a sessão do usuário.
          }
        },
      },
    }
  );
}
