import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

const BOT = /bot|crawl|spider|slurp|headless|preview|lighthouse|curl|wget|python|playwright/i;

export async function POST(req: Request) {
  const sql = getSql();
  if (!sql) return new NextResponse(null, { status: 204 });
  if (BOT.test(req.headers.get("user-agent") ?? "")) return new NextResponse(null, { status: 204 });
  const body = await req.json().catch(() => ({}));
  const path = typeof body.path === "string" ? body.path.slice(0, 300) : "/";
  const ref = typeof body.referrer === "string" ? body.referrer.slice(0, 500) : null;
  try {
    await sql.query("insert into pageviews (path, referrer) values ($1, $2)", [path, ref]);
  } catch {}
  return new NextResponse(null, { status: 204 });
}
