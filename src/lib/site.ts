export const SITE = {
  name: "Aides IA PME Québec",
  tagline: "Les subventions, crédits d'impôt et prêts pour l'IA, à jour pour les PME du Québec",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://aides-ia-pme-qc.vercel.app").replace(/\/$/, ""),
};

export function formatDate(iso: string) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("fr-CA", { day: "numeric", month: "long", year: "numeric" });
}
