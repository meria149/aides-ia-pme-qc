import { NextResponse } from "next/server";
import { checkAdmin } from "@/lib/admin";
import { getSql } from "@/lib/db";
import { seedEntries } from "@/lib/programmes";
import { SCHEMA_SQL } from "@/lib/schema";

/** POST : crée les tables (idempotent) et synchronise les programmes du dépôt. */
export async function POST(req: Request) {
  const denied = checkAdmin(req);
  if (denied) return denied;
  const sql = getSql()!;
  for (const stmt of SCHEMA_SQL) await sql.query(stmt);
  const seeded = await seedEntries();
  return NextResponse.json({ ok: true, tables: SCHEMA_SQL.length, seeded });
}
