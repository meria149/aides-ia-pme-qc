import { NextResponse } from "next/server";
import { checkAdmin } from "@/lib/admin";
import { getSql } from "@/lib/db";

/** GET : suggestions en attente + messages de commanditaires non traités. */
export async function GET(req: Request) {
  const denied = checkAdmin(req);
  if (denied) return denied;
  const sql = getSql()!;
  const submissions = await sql.query("select * from submissions where status = 'pending' order by created_at asc limit 200");
  const contacts = await sql.query("select * from contacts where handled = false order by created_at asc limit 200");
  return NextResponse.json({ submissions, contacts });
}
