"use client";

import { useState } from "react";
import HelpModal from "./HelpModal";

export default function Disclaimer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex items-start gap-3 rounded-xl2 bg-lav-light p-4 text-[12.5px] leading-relaxed text-[#4A3F55]">
        <span className="mt-0.5 text-base">●</span>
        <p>
          Este aplicativo é uma ferramenta de autoconhecimento e não
          substitui acompanhamento profissional em saúde mental.{" "}
          <button
            onClick={() => setOpen(true)}
            className="font-bold underline underline-offset-2"
          >
            Precisa de ajuda agora?
          </button>
        </p>
      </div>
      <HelpModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
