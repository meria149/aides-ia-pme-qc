export const TYPES = ["subvention", "crédit d'impôt", "prêt", "accompagnement", "formation"] as const;
export type TypeAide = (typeof TYPES)[number];

export const STATUTS = ["ouvert", "continu", "en pause", "fermé"] as const;
export type Statut = (typeof STATUTS)[number];

export const TAILLES = ["micro", "petite", "moyenne", "grande"] as const;
export type Taille = (typeof TAILLES)[number];

export const TAILLE_LABELS: Record<Taille, string> = {
  micro: "Micro (1 à 9 employés)",
  petite: "Petite (10 à 99)",
  moyenne: "Moyenne (100 à 499)",
  grande: "Grande (500 et plus)",
};

export const STATUT_LABELS: Record<Statut, string> = {
  ouvert: "Ouvert",
  continu: "En continu",
  "en pause": "En pause",
  fermé: "Fermé",
};

export type Programme = {
  slug: string;
  nom: string;
  organisme: string;
  type: TypeAide;
  montant: string;
  description: string;
  admissibilite: string;
  tailles: Taille[];
  dateLimite: string;
  statut: Statut;
  url: string;
  region: string;
  verifie: string; // AAAA-MM-JJ
};

export function isOpen(s: Statut) {
  return s === "ouvert" || s === "continu";
}
