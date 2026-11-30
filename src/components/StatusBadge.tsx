import { STATUT_LABELS, type Statut } from "@/lib/types";

const STYLES: Record<Statut, string> = {
  ouvert: "bg-emerald-100 text-emerald-800 ring-emerald-600/20",
  continu: "bg-sky-100 text-sky-800 ring-sky-600/20",
  "en pause": "bg-amber-100 text-amber-800 ring-amber-600/20",
  fermé: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

export function StatusBadge({ statut }: { statut: Statut }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${STYLES[statut]}`}>
      {STATUT_LABELS[statut]}
    </span>
  );
}
