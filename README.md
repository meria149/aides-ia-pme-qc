# Aides IA PME Québec

Tableau à jour (fr-CA) des subventions, crédits d'impôt, prêts et programmes d'accompagnement liés à l'IA pour les PME du Québec.

- Next.js (App Router) + TypeScript + Tailwind
- Données de départ : `src/data/programmes.ts` (34 programmes vérifiés, voir `SOURCES.md`)
- Base de données : Postgres (Neon) via `DATABASE_URL`. Sans base, le site lit le fichier du dépôt et les formulaires s'affichent comme « bientôt activés ».

## Pages
- `/` : programmes ouverts en premier, recherche et filtres (`q`, `type`, `statut`, `taille`, `organisme`) en paramètres d'URL
- `/programmes/[slug]` : fiche détaillée
- `/suggerer` : suggestion de programme (table `submissions`)
- `/commanditaires` : offre, statistiques réelles tirées de la base, formulaire « Nous joindre » (table `contacts`)
- `/go/[slug]` : redirection vers la page officielle (table `clicks`) ou vers un commanditaire (table `sponsor_clicks`)
- `/a-propos` : sources, méthode et avis

## Admin (en-tête `Authorization: Bearer $ADMIN_TOKEN`)
- `POST /api/admin/migrate` : crée les tables (idempotent) et synchronise les programmes du dépôt dans `entries`
- `GET /api/admin/queue` : suggestions en attente et messages commanditaires
- `POST /api/admin/approve` : `{ id, action: "approve", entry: { statut, type, montant, ... } }` ou `{ id, action: "reject" }` ou `{ contactId }`
- `GET /api/admin/stats`, `GET /api/admin/searches` (recherches sans résultat)
- `GET|POST /api/admin/sponsors` : semaines de commandite

## TODO
- Resend : synchroniser `signups` avec une audience Resend (voir `src/app/api/signup/route.ts`) et notifier les messages commanditaires (`src/app/api/contact/route.ts`).
- Paiements commanditaires : plus tard.

Information générale seulement, pas un conseil fiscal ou juridique.
