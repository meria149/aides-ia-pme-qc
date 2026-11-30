import { PROGRAMMES } from "@/data/programmes";
import { getSql, logError } from "@/lib/db";
import { STATUTS, type Programme, type Statut, type Taille, type TypeAide } from "@/lib/types";

type Row = {
  slug: string; nom: string; organisme: string; type: string; montant: string; description: string;
  admissibilite: string; tailles: string[]; date_limite: string; statut: string; url: string;
  region: string; verifie: string | Date;
};

function fromRow(r: Row): Programme {
  const v = r.verifie instanceof Date ? r.verifie.toISOString().slice(0, 10) : String(r.verifie).slice(0, 10);
  return {
    slug: r.slug, nom: r.nom, organisme: r.organisme, type: r.type as TypeAide, montant: r.montant,
    description: r.description, admissibilite: r.admissibilite, tailles: (r.tailles ?? []) as Taille[],
    dateLimite: r.date_limite, statut: r.statut as Statut, url: r.url, region: r.region, verifie: v,
  };
}

/** Programmes depuis la base (si configurée et remplie), sinon depuis le fichier du dépôt. */
export async function getProgrammes(): Promise<Programme[]> {
  const sql = getSql();
  if (sql) {
    try {
      const rows = (await sql.query("select * from entries")) as Row[];
      if (rows.length > 0) return sortProgrammes(rows.map(fromRow));
    } catch (e) {
      await logError("getProgrammes: " + (e as Error).message);
    }
  }
  return sortProgrammes(PROGRAMMES);
}

export async function getProgramme(slug: string) {
  return (await getProgrammes()).find((p) => p.slug === slug) ?? null;
}

export function sortProgrammes(list: Programme[]) {
  return [...list].sort(
    (a, b) => STATUTS.indexOf(a.statut) - STATUTS.indexOf(b.statut) || a.nom.localeCompare(b.nom, "fr-CA"),
  );
}

export type Filtres = { q?: string; type?: string; statut?: string; taille?: string; organisme?: string };

function norm(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export function filtrer(list: Programme[], f: Filtres) {
  const q = f.q ? norm(f.q.trim()) : "";
  const mots = q.split(/\s+/).filter(Boolean);
  return list.filter((p) => {
    if (f.type && p.type !== f.type) return false;
    if (f.statut === "ouverts" && !(p.statut === "ouvert" || p.statut === "continu")) return false;
    if (f.statut && f.statut !== "ouverts" && p.statut !== f.statut) return false;
    if (f.taille && !p.tailles.includes(f.taille as Taille)) return false;
    if (f.organisme && p.organisme !== f.organisme) return false;
    if (mots.length) {
      const hay = norm([p.nom, p.organisme, p.type, p.montant, p.description, p.admissibilite, p.region].join(" "));
      const ok = mots.every((m) =>
        m.length <= 3 ? new RegExp(`(^|[^a-z0-9])${m.replace(/[^a-z0-9]/g, "")}([^a-z0-9]|$)`).test(hay) : hay.includes(m),
      );
      if (!ok) return false;
    }
    return true;
  });
}

export async function seedEntries() {
  const sql = getSql();
  if (!sql) throw new Error("Aucune base de données configurée");
  let n = 0;
  for (const p of PROGRAMMES) {
    await sql.query(
      `insert into entries (slug, nom, organisme, type, montant, description, admissibilite, tailles, date_limite, statut, url, region, verifie, source)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,'seed')
       on conflict (slug) do update set nom=excluded.nom, organisme=excluded.organisme, type=excluded.type,
         montant=excluded.montant, description=excluded.description, admissibilite=excluded.admissibilite,
         tailles=excluded.tailles, date_limite=excluded.date_limite, statut=excluded.statut, url=excluded.url,
         region=excluded.region, verifie=excluded.verifie, updated_at=now()
       where entries.source = 'seed'`,
      [p.slug, p.nom, p.organisme, p.type, p.montant, p.description, p.admissibilite, p.tailles, p.dateLimite,
        p.statut, p.url, p.region, p.verifie],
    );
    n++;
  }
  return n;
}
