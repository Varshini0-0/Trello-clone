-- ============================================================
-- Boardly schema for Supabase (Postgres)
-- Run this in the Supabase SQL editor for a new project.
-- Supabase Auth (auth.users) handles signup/login already.
-- ============================================================

create extension if not exists "uuid-ossp";

create table if not exists boards (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid references auth.users(id) on delete cascade not null,
  name text not null,
  color text default '#0C447C',
  created_at timestamptz default now()
);

create table if not exists lists (
  id uuid primary key default uuid_generate_v4(),
  board_id uuid references boards(id) on delete cascade not null,
  title text not null,
  position int not null default 0,
  created_at timestamptz default now()
);

create table if not exists cards (
  id uuid primary key default uuid_generate_v4(),
  list_id uuid references lists(id) on delete cascade not null,
  title text not null,
  description text,
  label text,
  position int not null default 0,
  created_at timestamptz default now()
);

-- ------------------------------------------------------------
-- Row Level Security: each user only ever sees their own boards
-- and the lists/cards that hang off them.
-- ------------------------------------------------------------
alter table boards enable row level security;
alter table lists  enable row level security;
alter table cards  enable row level security;

create policy "Users manage their own boards"
  on boards for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "Users manage lists on their boards"
  on lists for all
  using (exists (select 1 from boards where boards.id = lists.board_id and boards.owner_id = auth.uid()))
  with check (exists (select 1 from boards where boards.id = lists.board_id and boards.owner_id = auth.uid()));

create policy "Users manage cards on their lists"
  on cards for all
  using (exists (
    select 1 from lists join boards on boards.id = lists.board_id
    where lists.id = cards.list_id and boards.owner_id = auth.uid()
  ))
  with check (exists (
    select 1 from lists join boards on boards.id = lists.board_id
    where lists.id = cards.list_id and boards.owner_id = auth.uid()
  ));

create index if not exists idx_lists_board on lists(board_id);
create index if not exists idx_cards_list on cards(list_id);