import { NextResponse } from "next/server";
import { getSql, logError } from "@/lib/db";
import { getProgramme } from "@/lib/programmes";

export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sql = getSql();

  // 1) Programme : redirige vers la page officielle et compte le clic.
  const p = await getProgramme(slug);
  if (p) {
    if (sql) {
      try {
        await sql.query("insert into clicks (slug) values ($1)", [slug]);
      } catch (e) {
        await logError("go clicks: " + (e as Error).message, { path: `/go/${slug}` });
      }
    }
    return NextResponse.redirect(p.url, 302);
  }

  // 2) Commanditaire : redirige vers son site et compte le clic.
  if (sql) {
    try {
      const rows = (await sql.query("select id, url from sponsor_weeks where slug = $1 limit 1", [slug])) as { id: number; url: string }[];
      if (rows[0]) {
        await sql.query("insert into sponsor_clicks (sponsor_week_id) values ($1)", [rows[0].id]);
        return NextResponse.redirect(rows[0].url, 302);
      }
    } catch (e) {
      await logError("go sponsor: " + (e as Error).message, { path: `/go/${slug}` });
    }
  }
  return NextResponse.redirect(new URL("/", req.url), 302);
}
