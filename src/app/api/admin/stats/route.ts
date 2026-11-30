import { NextResponse } from "next/server";
import { checkAdmin } from "@/lib/admin";
import { getSql } from "@/lib/db";

export async function GET(req: Request) {
  const denied = checkAdmin(req);
  if (denied) return denied;
  const sql = getSql()!;
  const [totals] = await sql.query(`select
    (select count(*) from entries)::int as entries,
    (select count(*) from entries where statut in ('ouvert','continu'))::int as entries_open,
    (select count(*) from submissions where status='pending')::int as submissions_pending,
    (select count(*) from signups)::int as signups,
    (select count(*) from signups where resend_synced_at is null)::int as signups_unsynced,
    (select count(*) from pageviews where created_at > now() - interval '1 day')::int as pageviews_24h,
    (select count(*) from pageviews where created_at > now() - interval '7 days')::int as pageviews_7d,
    (select count(*) from pageviews where created_at > now() - interval '30 days')::int as pageviews_30d,
    (select count(*) from clicks where created_at > now() - interval '30 days')::int as clicks_30d,
    (select count(*) from sponsor_clicks where created_at > now() - interval '30 days')::int as sponsor_clicks_30d,
    (select count(*) from contacts where handled = false)::int as contacts_open,
    (select count(*) from errors where created_at > now() - interval '1 day')::int as errors_24h`);
  const topPages = await sql.query(
    "select path, count(*)::int as n from pageviews where created_at > now() - interval '7 days' group by path order by n desc limit 20",
  );
  const topClicks = await sql.query(
    "select slug, count(*)::int as n from clicks where created_at > now() - interval '30 days' group by slug order by n desc limit 20",
  );
  const recentErrors = await sql.query("select message, path, created_at from errors order by created_at desc limit 20");
  return NextResponse.json({ totals, topPages, topClicks, recentErrors });
}
