"use client";

interface HelpModalProps {
  open: boolean;
  onClose: () => void;
}

export default function HelpModal({ open, onClose }: HelpModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-5"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-soft">
        <h3 className="font-display text-lg font-semibold text-[#8A4A34]">
          Precisa de ajuda agora?
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink">
          Se você está passando por um momento difícil, conversar com
          alguém pode ajudar. Ligações e mensagens são gratuitas e
          sigilosas.
        </p>
        <div className="my-4 rounded-xl bg-[#F6E4DE] p-3 text-center font-bold text-[#8A4A34]">
          CVV — Ligue 188
          <div className="mt-0.5 text-xs font-normal">
            Disponível 24h, todos os dias
          </div>
        </div>
        <p className="text-sm leading-relaxed text-ink">
          Se for possível, também vale buscar acompanhamento com um
          psicólogo ou psiquiatra de confiança.
        </p>
        <button
          onClick={onClose}
          className="mt-4 w-full rounded-xl bg-[#EFEAE0] py-2.5 text-sm font-semibold text-ink"
        >
          Fechar
        </button>
      </div>
    </div>
  );
}
