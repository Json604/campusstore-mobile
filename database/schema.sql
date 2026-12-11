-- CampusStore schema (Assignment 6). Run once in the Supabase SQL Editor of YOUR OWN development project.
-- Idempotent: "if not exists" prevents duplicate-creation errors if it is run again.

create table if not exists public.category (
  id         bigint generated always as identity primary key,   -- generated numeric primary key
  name       text        not null unique,                       -- unique, required
  image      text        not null,                              -- image URL, required
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id          bigint generated always as identity primary key,
  name        text          not null,
  image       text          not null,
  quantity    text          not null,                           -- pack-size text such as "Pack of 5" or "750 ml"
  price       numeric(10,2) not null check (price >= 0),        -- numeric money value, never negative
  category_id bigint        not null
              references public.category (id) on delete restrict, -- a category that still has products cannot be deleted
  created_at  timestamptz   not null default now()
);

-- Speeds up "all products of one category" lookups (and foreign-key checks).
create index if not exists products_category_id_idx on public.products (category_id);

-- One category has many products (one-to-many): products.category_id -> category.id.
-- Row Level Security ON for both tables. No write policies exist: nothing is writable through the Data API.
alter table public.category enable row level security;
alter table public.products enable row level security;
