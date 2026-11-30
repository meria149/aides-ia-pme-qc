import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/StatusBadge";
import { getProgramme } from "@/lib/programmes";
import { formatDate, SITE } from "@/lib/site";
import { TAILLE_LABELS } from "@/lib/types";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProgramme((await params).slug);
  if (!p) return { title: "Programme introuvable" };
  return {
    title: p.nom,
    description: `${p.nom} (${p.organisme}) : ${p.type}, statut ${p.statut}. ${p.montant}`.slice(0, 300),
    alternates: { canonical: `/programmes/${p.slug}` },
    openGraph: { title: p.nom, description: `${p.organisme} · ${p.type} · ${p.statut}` },
  };
}

export default async function ProgrammePage({ params }: Props) {
  const p = await getProgramme((await params).slug);
  if (!p) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    name: p.nom,
    provider: { "@type": "Organization", name: p.organisme },
    areaServed: p.region,
    url: `${SITE.url}/programmes/${p.slug}`,
    description: p.description,
  };
  const row = "grid gap-1 border-t border-slate-100 py-3 sm:grid-cols-[180px_1fr]";
  return (
    <article className="mx-auto max-w-3xl px-4 py-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/" className="text-sm text-blue-700 hover:underline">← Tous les programmes</Link>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
        <StatusBadge statut={p.statut} />
        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 font-medium text-blue-800">{p.type}</span>
        <span className="text-slate-500">{p.region}</span>
      </div>
      <h1 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">{p.nom}</h1>
      <p className="mt-1 text-slate-600">{p.organisme}</p>
      <p className="mt-4 text-slate-800">{p.description}</p>

      <dl className="mt-6 rounded-xl border border-slate-200 bg-white px-4 text-sm">
        <div className={row.replace("border-t ", "")}><dt className="font-semibold text-slate-700">Montant</dt><dd>{p.montant}</dd></div>
        <div className={row}><dt className="font-semibold text-slate-700">Admissibilité</dt><dd>{p.admissibilite}</dd></div>
        <div className={row}><dt className="font-semibold text-slate-700">Taille d&apos;entreprise</dt><dd>{p.tailles.map((t) => TAILLE_LABELS[t]).join(", ")}</dd></div>
        <div className={row}><dt className="font-semibold text-slate-700">Date limite</dt><dd>{p.dateLimite}</dd></div>
        <div className={row}><dt className="font-semibold text-slate-700">Vérifié le</dt><dd>{formatDate(p.verifie)}</dd></div>
      </dl>

      <a
        href={`/go/${p.slug}`}
        rel="noopener"
        className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800 sm:w-auto"
      >
        Voir la page officielle →
      </a>
      <p className="mt-2 break-all text-xs text-slate-500">{p.url}</p>

      <p className="mt-8 rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
        Information générale seulement, pas un conseil fiscal ou juridique. Les règles et les dates peuvent changer : confirmez
        toujours sur la page officielle. Une erreur? <Link href="/suggerer" className="underline">Signalez-la</Link>.
      </p>
    </article>
  );
}
