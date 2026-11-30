import { NextResponse } from "next/server";
import { logError } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const msg = typeof body.message === "string" ? body.message : "Erreur client inconnue";
  await logError("client: " + msg, { path: typeof body.path === "string" ? body.path : "", stack: body.digest ? `digest ${body.digest}` : "" });
  return new NextResponse(null, { status: 204 });
}
