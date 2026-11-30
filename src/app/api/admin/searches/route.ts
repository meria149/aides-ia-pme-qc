import { NextResponse } from "next/server";
import { checkAdmin } from "@/lib/admin";
import { getSql } from "@/lib/db";

/** GET : recherches sans résultat (30 derniers jours), regroupées. */
export async function GET(req: Request) {
  const denied = checkAdmin(req);
  if (denied) return denied;
  const sql = getSql()!;
  const rows = await sql.query(
    `select lower(query) as query, count(*)::int as n, max(created_at) as last_seen
     from zero_result_searches where created_at > now() - interval '30 days'
     group by lower(query) order by n desc, last_seen desc limit 100`,
  );
  return NextResponse.json({ searches: rows });
}
