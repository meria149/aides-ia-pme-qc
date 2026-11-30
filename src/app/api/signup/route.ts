import { NextResponse } from "next/server";
import { getSql, logError } from "@/lib/db";
import { cleanEmail, cleanText } from "@/lib/validate";

export async function POST(req: Request) {
  const sql = getSql();
  if (!sql) return NextResponse.json({ error: "L'inscription ouvre très bientôt.", disabled: true }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  if (body.site_web) return NextResponse.json({ message: "Merci!" }); // pot de miel
  const email = cleanEmail(body.email);
  if (!email) return NextResponse.json({ error: "Adresse courriel invalide." }, { status: 400 });
  try {
    await sql.query("insert into signups (email, source) values ($1, $2) on conflict (email) do nothing", [email, cleanText(body.source, 50)]);
    // TODO(resend): synchroniser l'adresse avec l'audience Resend quand le compte sera branché
    // (ex. resend.contacts.create({ email, audienceId: process.env.RESEND_AUDIENCE_ID }) puis
    // update signups set resend_synced_at = now() where email = $1).
    return NextResponse.json({ message: "Merci! Vous recevrez la prochaine infolettre du mardi." });
  } catch (e) {
    await logError("signup: " + (e as Error).message, { path: "/api/signup" });
    return NextResponse.json({ error: "Une erreur est survenue. Réessayez plus tard." }, { status: 500 });
  }
}
