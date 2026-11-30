export const SCHEMA_SQL = [
  `create table if not exists entries (
    id serial primary key,
    slug text unique not null,
    nom text not null,
    organisme text not null,
    type text not null,
    montant text not null default 'Voir la page officielle',
    description text not null default '',
    admissibilite text not null default 'Voir la page officielle',
    tailles text[] not null default '{}',
    date_limite text not null default 'Voir la page officielle',
    statut text not null,
    url text not null,
    region text not null default 'Québec',
    verifie date not null default current_date,
    source text not null default 'seed',
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  )`,
  `create table if not exists submissions (
    id serial primary key,
    nom text not null,
    organisme text,
    url text not null,
    type text,
    details text,
    email text,
    status text not null default 'pending',
    created_at timestamptz not null default now(),
    reviewed_at timestamptz
  )`,
  `create table if not exists signups (
    id serial primary key,
    email text unique not null,
    source text,
    created_at timestamptz not null default now(),
    resend_synced_at timestamptz
  )`,
  `create table if not exists zero_result_searches (
    id serial primary key,
    query text not null,
    filters jsonb,
    created_at timestamptz not null default now()
  )`,
  `create table if not exists pageviews (
    id bigserial primary key,
    path text not null,
    referrer text,
    created_at timestamptz not null default now()
  )`,
  `create index if not exists pageviews_created_at_idx on pageviews (created_at)`,
  `create table if not exists sponsor_weeks (
    id serial primary key,
    sponsor_name text not null,
    slug text unique not null,
    url text not null,
    message text not null,
    week_start date not null,
    week_end date not null,
    price_cents integer,
    status text not null default 'active',
    created_at timestamptz not null default now()
  )`,
  `create table if not exists sponsor_clicks (
    id bigserial primary key,
    sponsor_week_id integer references sponsor_weeks(id) on delete cascade,
    created_at timestamptz not null default now()
  )`,
  `create table if not exists clicks (
    id bigserial primary key,
    slug text not null,
    created_at timestamptz not null default now()
  )`,
  `create table if not exists contacts (
    id serial primary key,
    name text,
    company text,
    email text not null,
    message text not null,
    handled boolean not null default false,
    created_at timestamptz not null default now()
  )`,
  `create table if not exists errors (
    id bigserial primary key,
    message text not null,
    stack text,
    path text,
    created_at timestamptz not null default now()
  )`,
];
