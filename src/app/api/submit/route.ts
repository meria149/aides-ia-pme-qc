import { NextResponse } from "next/server";
import { getSql, logError } from "@/lib/db";
import { cleanEmail, cleanText, cleanUrl } from "@/lib/validate";

export async function POST(req: Request) {
  const sql = getSql();
  if (!sql) return NextResponse.json({ error: "Ce formulaire sera activé très bientôt.", disabled: true }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  if (body.site_web) return NextResponse.json({ message: "Merci!" });
  const nom = cleanText(body.nom, 200);
  const url = cleanUrl(body.url);
  if (!nom || !url) return NextResponse.json({ error: "Le nom et un lien officiel valide sont obligatoires." }, { status: 400 });
  const email = body.email ? cleanEmail(body.email) : null;
  if (body.email && !email) return NextResponse.json({ error: "Adresse courriel invalide." }, { status: 400 });
  try {
    await sql.query(
      "insert into submissions (nom, organisme, url, type, details, email) values ($1,$2,$3,$4,$5,$6)",
      [nom, cleanText(body.organisme, 200), url, cleanText(body.type, 50), cleanText(body.details, 2000), email],
    );
    return NextResponse.json({ message: "Merci! Votre suggestion sera révisée à partir de la source officielle." });
  } catch (e) {
    await logError("submit: " + (e as Error).message, { path: "/api/submit" });
    return NextResponse.json({ error: "Une erreur est survenue. Réessayez plus tard." }, { status: 500 });
  }
}
