import { getSql } from "@/lib/db";

export async function getActiveSponsor() {
  const sql = getSql();
  if (!sql) return null;
  try {
    const rows = (await sql.query(
      `select sponsor_name, slug, message from sponsor_weeks
       where status = 'active' and current_date between week_start and week_end
       order by week_start desc limit 1`,
    )) as { sponsor_name: string; slug: string; message: string }[];
    const r = rows[0];
    return r ? { name: r.sponsor_name, message: r.message, href: `/go/${r.slug}` } : null;
  } catch {
    return null;
  }
}

/** Statistiques réelles pour la page commanditaires (aucun chiffre inventé). */
export async function getPublicStats() {
  const sql = getSql();
  if (!sql) return null;
  try {
    const [s] = (await sql.query(`select
      (select count(*) from signups)::int as abonnes,
      (select count(*) from pageviews where created_at > now() - interval '30 days')::int as vues30,
      (select count(*) from entries)::int as programmes,
      (select count(*) from clicks where created_at > now() - interval '30 days')::int as clics30`)) as {
      abonnes: number; vues30: number; programmes: number; clics30: number;
    }[];
    return s;
  } catch {
    return null;
  }
}
