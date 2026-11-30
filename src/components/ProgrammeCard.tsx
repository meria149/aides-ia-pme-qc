import Link from "next/link";
import type { Programme } from "@/lib/types";
import { StatusBadge } from "./StatusBadge";

export function ProgrammeCard({ p }: { p: Programme }) {
  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-300 hover:shadow">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <StatusBadge statut={p.statut} />
        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-medium text-blue-800">{p.type}</span>
        <span className="text-slate-500">{p.region}</span>
      </div>
      <h3 className="mt-2 text-base font-semibold leading-snug text-slate-900">
        <Link href={`/programmes/${p.slug}`} className="hover:underline">
          {p.nom}
        </Link>
      </h3>
      <p className="mt-0.5 text-sm text-slate-600">{p.organisme}</p>
      <p className="mt-2 text-sm text-slate-800">{p.montant}</p>
      <p className="mt-2 text-xs text-slate-500">
        <span className="font-medium text-slate-700">Date limite :</span> {p.dateLimite}
      </p>
    </li>
  );
}
