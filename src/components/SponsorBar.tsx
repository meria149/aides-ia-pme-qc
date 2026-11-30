"use client";
import { useEffect, useState } from "react";

type Sponsor = { name: string; message: string; href: string } | null;

export function SponsorBar({ sponsor }: { sponsor: Sponsor }) {
  const key = "sponsorbar-ferme:" + (sponsor?.href ?? "placeholder");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try {
      setOpen(sessionStorage.getItem(key) !== "1");
    } catch {
      setOpen(true);
    }
  }, [key]);
  if (!open) return null;
  return (
    <div className="bg-slate-900 text-slate-100">
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2 text-sm">
        <span className="rounded bg-slate-700 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide">Commandité</span>
        {sponsor ? (
          <a href={sponsor.href} className="flex-1 truncate hover:underline" rel="sponsored noopener">
            <strong>{sponsor.name}</strong> : {sponsor.message}
          </a>
        ) : (
          <a href="/commanditaires" className="flex-1 truncate hover:underline">
            Votre entreprise ici : rejoignez les PME qui cherchent de l&apos;aide pour l&apos;IA →
          </a>
        )}
        <button
          type="button"
          aria-label="Fermer la barre commanditaire"
          className="rounded px-2 py-1 text-slate-300 hover:bg-slate-700 hover:text-white"
          onClick={() => {
            setOpen(false);
            try {
              sessionStorage.setItem(key, "1");
            } catch {}
          }}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
