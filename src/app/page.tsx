import Link from "next/link";
import { ProgrammeCard } from "@/components/ProgrammeCard";
import { SignupForm } from "@/components/SignupForm";
import { dbEnabled, getSql } from "@/lib/db";
import { filtrer, getProgrammes, type Filtres } from "@/lib/programmes";
import { STATUT_LABELS, STATUTS, TAILLE_LABELS, TAILLES, TYPES, isOpen } from "@/lib/types";
import { formatDate } from "@/lib/site";

export const dynamic = "force-dynamic";

type SP = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;

export default async function Home({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const f: Filtres = {
    q: one(sp.q)?.slice(0, 200),
    type: one(sp.type),
    statut: one(sp.statut),
    taille: one(sp.taille),
    organisme: one(sp.organisme),
  };
  const all = await getProgrammes();
  const results = filtrer(all, f);
  const ouverts = all.filter((p) => isOpen(p.statut)).length;
  const organismes = [...new Set(all.map((p) => p.organisme))].sort((a, b) => a.localeCompare(b, "fr-CA"));
  const hasFilter = Object.values(f).some(Boolean);
  const derniere = all.map((p) => p.verifie).sort().at(-1) ?? "";

  if (f.q && results.length === 0) {
    const sql = getSql();
    if (sql) {
      try {
        await sql.query("insert into zero_result_searches (query, filters) values ($1, $2)", [f.q, JSON.stringify(f)]);
      } catch {}
    }
  }

  const sel = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30";

  return (
    <>
      <section className="bg-gradient-to-b from-blue-800 to-blue-700 text-white">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
          <p className="text-sm font-medium text-blue-200">Mis à jour le {formatDate(derniere)}</p>
          <h1 className="mt-1 text-2xl font-bold leading-tight sm:text-4xl">
            Les aides pour l&apos;IA offertes aux PME du Québec, au même endroit
          </h1>
          <p className="mt-3 max-w-2xl text-blue-100">
            Subventions, crédits d&apos;impôt, prêts et accompagnement : le statut de chaque programme, les montants, les dates limites
            et le lien officiel.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <Link href="/?statut=ouverts" className="rounded-full bg-emerald-400 px-3 py-1 font-semibold text-emerald-950 hover:bg-emerald-300">
              {ouverts} programmes ouverts
            </Link>
            <span className="rounded-full bg-white/15 px-3 py-1">{all.length} programmes suivis</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4">
        <form method="get" action="/" className="-mt-5 rounded-xl border border-slate-200 bg-white p-3 shadow-md sm:p-4" role="search">
          <label htmlFor="q" className="sr-only">Rechercher</label>
          <div className="flex gap-2">
            <input id="q" name="q" defaultValue={f.q} placeholder="Rechercher : IA, formation, crédit d'impôt…" className={sel + " text-base"} />
            <button type="submit" className="shrink-0 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800">
              Chercher
            </button>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            <select name="type" defaultValue={f.type ?? ""} className={sel} aria-label="Type d'aide">
              <option value="">Tous les types</option>
              {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select name="statut" defaultValue={f.statut ?? ""} className={sel} aria-label="Statut">
              <option value="">Tous les statuts</option>
              <option value="ouverts">Ouverts + en continu</option>
              {STATUTS.map((s) => <option key={s} value={s}>{STATUT_LABELS[s]}</option>)}
            </select>
            <select name="taille" defaultValue={f.taille ?? ""} className={sel} aria-label="Taille d'entreprise">
              <option value="">Toutes les tailles</option>
              {TAILLES.map((t) => <option key={t} value={t}>{TAILLE_LABELS[t]}</option>)}
            </select>
            <select name="organisme" defaultValue={f.organisme ?? ""} className={sel} aria-label="Organisme">
              <option value="">Tous les organismes</option>
              {organismes.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-slate-600" data-testid="nb-resultats">
              {results.length} résultat{results.length > 1 ? "s" : ""}
            </span>
            <span className="flex gap-3">
              {hasFilter && <Link href="/" className="text-blue-700 hover:underline">Effacer les filtres</Link>}
              <button type="submit" className="font-medium text-blue-700 hover:underline">Appliquer</button>
            </span>
          </div>
        </form>

        {results.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-slate-300 bg-white p-6 text-center">
            <p className="font-medium">Aucun programme ne correspond à votre recherche.</p>
            <p className="mt-1 text-sm text-slate-600">
              Vous connaissez un programme qui manque? <Link href="/suggerer" className="text-blue-700 underline">Suggérez-le</Link>.
            </p>
          </div>
        ) : (
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {results.map((p) => <ProgrammeCard key={p.slug} p={p} />)}
          </ul>
        )}

        <section className="mt-10 rounded-2xl bg-blue-900 p-5 text-white sm:p-8">
          <h2 className="text-xl font-bold">L&apos;infolettre du mardi</h2>
          <p className="mt-1 text-blue-100">5 nouveautés ou changements de statut, une ligne chacun. Plus une alerte quand un gros programme ouvre ou ferme.</p>
          <div className="mt-4 max-w-lg">
            <SignupForm enabled={dbEnabled()} source="accueil" />
          </div>
        </section>
      </div>
    </>
  );
}
