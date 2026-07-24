"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const linkClass = (path: string) =>
    `flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2.5 text-[12.5px] font-semibold ${
      pathname === path ? "bg-sage-light text-sage-deep" : "text-ink-soft"
    }`;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-10 border-t border-line bg-white px-3 pb-[env(safe-area-inset-bottom)] pt-2">
      <div className="mx-auto flex max-w-lg gap-1.5">
        <Link href="/hoje" className={linkClass("/hoje")}>
          <span className="text-lg">🏠</span>
          Hoje
        </Link>
        <Link href="/historico" className={linkClass("/historico")}>
          <span className="text-lg">📈</span>
          Histórico
        </Link>
        <button
          onClick={handleLogout}
          className="flex flex-1 flex-col items-center gap-0.5 rounded-xl py-2.5 text-[12.5px] font-semibold text-ink-soft"
        >
          <span className="text-lg">🚪</span>
          Sair
        </button>
      </div>
    </nav>
  );
}
