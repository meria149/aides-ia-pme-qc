import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let client: NeonQueryFunction<false, false> | null | undefined;

/** Retourne le client SQL, ou null si aucune base n'est configurée. */
export function getSql(): NeonQueryFunction<false, false> | null {
  if (client !== undefined) return client;
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  client = url ? neon(url) : null;
  return client;
}

export function dbEnabled() {
  return Boolean(process.env.DATABASE_URL || process.env.POSTGRES_URL);
}

/** Journalise une erreur dans la table errors (sans jamais lever). */
export async function logError(message: string, extra?: { stack?: string; path?: string }) {
  const sql = getSql();
  console.error("[erreur]", message, extra?.path ?? "");
  if (!sql) return;
  try {
    await sql.query("insert into errors (message, stack, path) values ($1, $2, $3)", [
      message.slice(0, 2000),
      (extra?.stack ?? "").slice(0, 8000),
      (extra?.path ?? "").slice(0, 500),
    ]);
  } catch {
    /* rien */
  }
}
