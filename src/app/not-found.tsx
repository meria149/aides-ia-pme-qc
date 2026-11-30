import Link from "next/link";
export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Page introuvable</h1>
      <p className="mt-2 text-slate-600">Ce programme n&apos;existe pas ou a été retiré.</p>
      <Link href="/" className="mt-4 inline-block text-blue-700 underline">Voir tous les programmes</Link>
    </div>
  );
}
