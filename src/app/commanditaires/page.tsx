import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { dbEnabled } from "@/lib/db";
import { getPublicStats } from "@/lib/sponsors";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Devenir commanditaire",
  description: "Rejoignez les propriétaires de PME et les comptables du Québec qui cherchent de l'aide pour l'IA : barre sur le site et ligne dans l'infolettre.",
  alternates: { canonical: "/commanditaires" },
};

export default async function Page() {
  const stats = await getPublicStats();
  const nf = (n: number) => n.toLocaleString("fr-CA");
  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-bold sm:text-3xl">Faites-vous voir des PME qui veulent adopter l&apos;IA</h1>
      <p className="mt-3 text-slate-700">
        Nos lecteurs sont des propriétaires de PME, des gestionnaires et des comptables du Québec qui cherchent activement du
        financement pour leurs projets d&apos;IA et de numérique. C&apos;est le bon moment pour leur présenter vos services.
      </p>

      <section className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="font-semibold">Barre sur le site</h2>
          <p className="mt-1 text-sm text-slate-600">Votre message dans la barre en haut de chaque page, pendant une semaine, avec un lien vers votre site.</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <h2 className="font-semibold">Ligne dans l&apos;infolettre</h2>
          <p className="mt-1 text-sm text-slate-600">Une ligne « Commandité par » dans l&apos;infolettre du mardi.</p>
        </div>
      </section>
      <p className="mt-4 rounded-lg bg-blue-50 p-4 text-blue-900">
        <strong>À partir d&apos;environ 50 $ par semaine</strong> pour la barre et la ligne dans l&apos;infolettre. Une semaine à la fois, sans engagement.
      </p>

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Nos chiffres, en vrai</h2>
        {stats ? (
          <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["Abonnés à l'infolettre", stats.abonnes],
              ["Pages vues (30 jours)", stats.vues30],
              ["Clics vers les programmes (30 jours)", stats.clics30],
              ["Programmes suivis", stats.programmes],
            ].map(([label, n]) => (
              <div key={label as string} className="rounded-xl border border-slate-200 bg-white p-3">
                <dd className="text-2xl font-bold text-blue-800">{nf(n as number)}</dd>
                <dt className="text-xs text-slate-600">{label}</dt>
              </div>
            ))}
          </dl>
        ) : (
          <p className="mt-2 text-sm text-slate-600">Le site vient d&apos;être lancé : nos statistiques réelles s&apos;afficheront ici dès qu&apos;elles seront disponibles.</p>
        )}
        <p className="mt-2 text-xs text-slate-500">Chiffres comptés directement par le site, mis à jour en continu.</p>
      </section>

      <section className="mt-10" id="nous-joindre">
        <h2 className="text-lg font-semibold">Nous joindre</h2>
        <div className="mt-3 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
          <ContactForm enabled={dbEnabled()} />
        </div>
      </section>
    </div>
  );
}
