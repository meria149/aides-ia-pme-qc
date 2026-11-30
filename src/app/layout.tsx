import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { PageviewBeacon } from "@/components/PageviewBeacon";
import { SponsorBar } from "@/components/SponsorBar";
import { SITE } from "@/lib/site";
import { getActiveSponsor } from "@/lib/sponsors";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} : subventions et crédits d'impôt pour l'IA`, template: `%s | ${SITE.name}` },
  description:
    "Tableau à jour des subventions, crédits d'impôt, prêts et programmes d'accompagnement pour l'intelligence artificielle offerts aux PME du Québec. Statut, montants, dates limites et liens officiels.",
  openGraph: { type: "website", locale: "fr_CA", siteName: SITE.name, url: SITE.url },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = { themeColor: "#1d4ed8", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const sponsor = await getActiveSponsor();
  return (
    <html lang="fr-CA">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <SponsorBar sponsor={sponsor} />
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
            <Link href="/" className="flex items-center gap-2 font-bold text-blue-800">
              <span aria-hidden className="grid h-8 w-8 place-items-center rounded-lg bg-blue-700 text-sm text-white">IA</span>
              <span className="leading-tight">Aides IA <span className="text-slate-900">PME Québec</span></span>
            </Link>
            <nav className="flex items-center gap-4 whitespace-nowrap text-sm font-medium text-slate-700">
              <Link href="/suggerer" className="hover:text-blue-700">Suggérer</Link>
              <Link href="/commanditaires" className="hidden hover:text-blue-700 sm:inline">Commanditaires</Link>
              <Link href="/a-propos" className="hover:text-blue-700">À propos</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-16 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl space-y-3 px-4 py-8 text-sm text-slate-600">
            <p>
              <strong>Avis :</strong> ce site est un répertoire d&apos;information générale. Il ne constitue pas un conseil fiscal,
              juridique ou financier. Les programmes changent souvent : vérifiez toujours la page officielle avant de déposer une demande.
            </p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <Link href="/a-propos" className="hover:underline">Sources et méthode</Link>
              <Link href="/suggerer" className="hover:underline">Suggérer un programme</Link>
              <Link href="/commanditaires" className="hover:underline">Devenir commanditaire</Link>
            </p>
            <p className="text-xs text-slate-400">© {new Date().getFullYear()} {SITE.name}. Site indépendant, non affilié aux organismes listés.</p>
          </div>
        </footer>
        <PageviewBeacon />
      </body>
    </html>
  );
}
