import { NextResponse } from "next/server";
import { getSql, logError } from "@/lib/db";
import { cleanEmail, cleanText } from "@/lib/validate";

export async function POST(req: Request) {
  const sql = getSql();
  if (!sql) return NextResponse.json({ error: "Ce formulaire sera activé très bientôt.", disabled: true }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  if (body.site_web) return NextResponse.json({ message: "Merci!" });
  const email = cleanEmail(body.email);
  const message = cleanText(body.message, 3000);
  if (!email || !message) return NextResponse.json({ error: "Un courriel valide et un message sont obligatoires." }, { status: 400 });
  try {
    await sql.query("insert into contacts (name, company, email, message) values ($1,$2,$3,$4)", [
      cleanText(body.name, 200), cleanText(body.company, 200), email, message,
    ]);
    // TODO(resend): envoyer une notification courriel au propriétaire quand Resend sera branché.
    return NextResponse.json({ message: "Merci! Nous vous répondrons rapidement." });
  } catch (e) {
    await logError("contact: " + (e as Error).message, { path: "/api/contact" });
    return NextResponse.json({ error: "Une erreur est survenue. Réessayez plus tard." }, { status: 500 });
  }
}
