import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getSql } from "@/lib/db";

/** Vérifie l'en-tête Authorization: Bearer <ADMIN_TOKEN>. Retourne une réponse d'erreur ou null si OK. */
export function checkAdmin(req: Request): NextResponse | null {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected) return NextResponse.json({ error: "ADMIN_TOKEN non configuré" }, { status: 503 });
  const header = req.headers.get("authorization") ?? "";
  const given = header.startsWith("Bearer ") ? header.slice(7) : "";
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  if (!getSql()) return NextResponse.json({ error: "Base de données non configurée" }, { status: 503 });
  return null;
}
