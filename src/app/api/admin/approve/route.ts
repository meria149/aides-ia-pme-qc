import { NextResponse } from "next/server";
import { checkAdmin } from "@/lib/admin";
import { getSql } from "@/lib/db";
import { STATUTS, TAILLES, TYPES } from "@/lib/types";

function slugify(s: string) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);
}

/**
 * POST { id, action: "approve" | "reject", entry?: {...champs complets} }
 * - approve : crée la fiche dans entries (champs fournis dans entry, sinon tirés de la suggestion).
 * - reject : marque la suggestion comme rejetée.
 * POST { contactId } : marque un message commanditaire comme traité.
 */
export async function POST(req: Request) {
  const denied = checkAdmin(req);
  if (denied) return denied;
  const sql = getSql()!;
  const body = await req.json().catch(() => ({}));

  if (body.contactId) {
    await sql.query("update contacts set handled = true where id = $1", [body.contactId]);
    return NextResponse.json({ ok: true });
  }

  const [s] = (await sql.query("select * from submissions where id = $1", [body.id])) as Record<string, string>[];
  if (!s) return NextResponse.json({ error: "Suggestion introuvable" }, { status: 404 });

  if (body.action === "reject") {
    await sql.query("update submissions set status = 'rejected', reviewed_at = now() where id = $1", [s.id]);
    return NextResponse.json({ ok: true, status: "rejected" });
  }

  const e = body.entry ?? {};
  const type = e.type ?? s.type;
  const statut = e.statut;
  if (!TYPES.includes(type) || !STATUTS.includes(statut)) {
    return NextResponse.json({ error: `entry.type (${TYPES.join(", ")}) et entry.statut (${STATUTS.join(", ")}) sont obligatoires` }, { status: 400 });
  }
  const tailles = Array.isArray(e.tailles) ? e.tailles.filter((t: string) => (TAILLES as readonly string[]).includes(t)) : [...TAILLES];
  const nom = e.nom ?? s.nom;
  const slug = e.slug ?? slugify(nom);
  const inconnu = "Voir la page officielle";
  await sql.query(
    `insert into entries (slug, nom, organisme, type, montant, description, admissibilite, tailles, date_limite, statut, url, region, verifie, source)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,coalesce($13::date, current_date),'submission')`,
    [slug, nom, e.organisme ?? s.organisme ?? inconnu, type, e.montant ?? inconnu, e.description ?? s.details ?? "",
      e.admissibilite ?? inconnu, tailles, e.dateLimite ?? inconnu, statut, e.url ?? s.url, e.region ?? "Québec", e.verifie ?? null],
  );
  await sql.query("update submissions set status = 'approved', reviewed_at = now() where id = $1", [s.id]);
  return NextResponse.json({ ok: true, status: "approved", slug });
}
