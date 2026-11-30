import { NextResponse } from "next/server";
import { checkAdmin } from "@/lib/admin";
import { getSql } from "@/lib/db";
import { cleanText, cleanUrl } from "@/lib/validate";

/** GET : semaines de commandite et clics. */
export async function GET(req: Request) {
  const denied = checkAdmin(req);
  if (denied) return denied;
  const sql = getSql()!;
  const rows = await sql.query(
    `select w.*, (select count(*)::int from sponsor_clicks c where c.sponsor_week_id = w.id) as clicks
     from sponsor_weeks w order by week_start desc limit 100`,
  );
  return NextResponse.json({ sponsors: rows });
}

/** POST { sponsor_name, slug, url, message, week_start, week_end, price_cents? } : ajoute une semaine. */
export async function POST(req: Request) {
  const denied = checkAdmin(req);
  if (denied) return denied;
  const sql = getSql()!;
  const b = await req.json().catch(() => ({}));
  const url = cleanUrl(b.url);
  const slug = cleanText(b.slug, 60).toLowerCase().replace(/[^a-z0-9-]/g, "");
  if (!b.sponsor_name || !slug || !url || !b.message || !b.week_start || !b.week_end) {
    return NextResponse.json({ error: "sponsor_name, slug, url, message, week_start, week_end sont obligatoires" }, { status: 400 });
  }
  const [row] = await sql.query(
    `insert into sponsor_weeks (sponsor_name, slug, url, message, week_start, week_end, price_cents)
     values ($1,$2,$3,$4,$5::date,$6::date,$7) returning *`,
    [cleanText(b.sponsor_name, 120), "c-" + slug, url, cleanText(b.message, 160), b.week_start, b.week_end, b.price_cents ?? null],
  );
  return NextResponse.json({ ok: true, sponsor: row });
}
