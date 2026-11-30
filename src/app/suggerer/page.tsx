import type { Metadata } from "next";
import { SuggestForm } from "@/components/SuggestForm";
import { dbEnabled } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Suggérer un programme",
  description: "Vous connaissez une subvention, un crédit d'impôt ou un programme d'IA pour les PME du Québec qui manque? Suggérez-le.",
  alternates: { canonical: "/suggerer" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold">Suggérer un programme</h1>
      <p className="mt-2 text-slate-700">
        Un programme manque, a changé de statut ou contient une erreur? Dites-le-nous. Chaque suggestion est révisée à partir de la
        source officielle avant d&apos;être publiée.
      </p>
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <SuggestForm enabled={dbEnabled()} />
      </div>
    </div>
  );
}
