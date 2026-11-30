import type { Metadata } from "next";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sources et méthode",
  description: "Comment nous vérifions les programmes d'aide à l'IA pour les PME du Québec, et nos sources officielles.",
  alternates: { canonical: "/a-propos" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl space-y-4 px-4 py-8 text-slate-800">
      <h1 className="text-2xl font-bold">Sources et méthode</h1>
      <p>
        Aides IA PME Québec suit les subventions, crédits d&apos;impôt, prêts et programmes d&apos;accompagnement liés à
        l&apos;intelligence artificielle et au numérique pour les PME du Québec.
      </p>
      <h2 className="pt-2 text-lg font-semibold">Comment on vérifie</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>Chaque fiche vient d&apos;une page officielle de l&apos;organisme (Investissement Québec, Québec.ca, Revenu Québec, DEC, CNRC, ARC, BDC, ISDE, Mitacs, CRSNG, PME MTL, etc.).</li>
        <li>On n&apos;invente jamais un montant, une date ou un critère. Quand l&apos;organisme ne le publie pas, on écrit « Voir la page officielle ».</li>
        <li>Chaque fiche affiche la date de la dernière vérification.</li>
        <li>Statuts : <strong>Ouvert</strong> (fenêtre de dépôt avec une date), <strong>En continu</strong> (demandes acceptées en tout temps), <strong>En pause</strong> (suspendu temporairement), <strong>Fermé</strong>.</li>
      </ul>
      <h2 className="pt-2 text-lg font-semibold">Avis important</h2>
      <p>
        Ce site donne de l&apos;information générale. Ce n&apos;est pas un conseil fiscal, juridique ou financier, et nous ne sommes
        affiliés à aucun des organismes listés. Les programmes changent souvent : confirmez toujours les conditions sur la page
        officielle ou avec un professionnel avant de déposer une demande.
      </p>
      <p>
        Une erreur ou un programme manquant? <Link href="/suggerer" className="text-blue-700 underline">Suggérez une correction</Link>.
      </p>
    </div>
  );
}
