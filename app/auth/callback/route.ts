import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

/**
 * Recebe o redirecionamento do Supabase depois que a pessoa clica no link
 * de confirmação de email ou de recuperação de senha, troca o "code" pela
 * sessão e manda o usuário pra tela principal.
 */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/hoje";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login`);
}
