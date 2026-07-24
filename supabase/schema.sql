-- ============================================================
-- MENTE LEVE — schema do banco de dados (Supabase / PostgreSQL)
-- ============================================================
-- Como usar:
-- 1. Abra seu projeto em supabase.com
-- 2. Vá em "SQL Editor" > "New query"
-- 3. Cole este arquivo inteiro e clique em "Run"
--
-- A tabela de usuários é gerenciada automaticamente pelo Supabase
-- Auth (auth.users) — não precisamos criar uma tabela própria pra isso.
-- ============================================================

-- Extensão para gerar UUIDs
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- Tabela: habits (hábitos de cada usuário)
-- ------------------------------------------------------------
create table if not exists public.habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists habits_user_id_idx on public.habits(user_id);

-- ------------------------------------------------------------
-- Tabela: daily_entries (registro diário de humor/observação)
-- ------------------------------------------------------------
create table if not exists public.daily_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  entry_date date not null,
  mood smallint check (mood between 1 and 5),
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, entry_date)
);

create index if not exists daily_entries_user_id_idx on public.daily_entries(user_id);
create index if not exists daily_entries_date_idx on public.daily_entries(entry_date);

-- ------------------------------------------------------------
-- Tabela: entry_habits (quais hábitos foram marcados em cada registro)
-- ------------------------------------------------------------
create table if not exists public.entry_habits (
  id uuid primary key default gen_random_uuid(),
  entry_id uuid not null references public.daily_entries(id) on delete cascade,
  habit_id uuid not null references public.habits(id) on delete cascade,
  checked boolean not null default false,
  unique (entry_id, habit_id)
);

create index if not exists entry_habits_entry_id_idx on public.entry_habits(entry_id);

-- ------------------------------------------------------------
-- Trigger: atualizar "updated_at" automaticamente
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_updated_at_daily_entries on public.daily_entries;
create trigger set_updated_at_daily_entries
  before update on public.daily_entries
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- Trigger: criar hábitos padrão quando um novo usuário se cadastra
-- ------------------------------------------------------------
create or replace function public.create_default_habits()
returns trigger as $$
begin
  insert into public.habits (user_id, name, is_default) values
    (new.id, 'Dormi bem', true),
    (new.id, 'Me hidratei', true),
    (new.id, 'Saí de casa', true),
    (new.id, 'Falei com alguém', true),
    (new.id, 'Respirei profundamente', true);
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.create_default_habits();

-- ------------------------------------------------------------
-- Row Level Security (RLS) — cada usuário só acessa os próprios dados
-- ------------------------------------------------------------
alter table public.habits enable row level security;
alter table public.daily_entries enable row level security;
alter table public.entry_habits enable row level security;

-- habits
create policy "Usuários veem os próprios hábitos"
  on public.habits for select
  using (auth.uid() = user_id);

create policy "Usuários criam os próprios hábitos"
  on public.habits for insert
  with check (auth.uid() = user_id);

create policy "Usuários atualizam os próprios hábitos"
  on public.habits for update
  using (auth.uid() = user_id);

create policy "Usuários removem os próprios hábitos"
  on public.habits for delete
  using (auth.uid() = user_id);

-- daily_entries
create policy "Usuários veem os próprios registros"
  on public.daily_entries for select
  using (auth.uid() = user_id);

create policy "Usuários criam os próprios registros"
  on public.daily_entries for insert
  with check (auth.uid() = user_id);

create policy "Usuários atualizam os próprios registros"
  on public.daily_entries for update
  using (auth.uid() = user_id);

-- entry_habits (acesso via join com daily_entries do próprio usuário)
create policy "Usuários veem os próprios entry_habits"
  on public.entry_habits for select
  using (
    exists (
      select 1 from public.daily_entries
      where daily_entries.id = entry_habits.entry_id
      and daily_entries.user_id = auth.uid()
    )
  );

create policy "Usuários criam os próprios entry_habits"
  on public.entry_habits for insert
  with check (
    exists (
      select 1 from public.daily_entries
      where daily_entries.id = entry_habits.entry_id
      and daily_entries.user_id = auth.uid()
    )
  );

create policy "Usuários atualizam os próprios entry_habits"
  on public.entry_habits for update
  using (
    exists (
      select 1 from public.daily_entries
      where daily_entries.id = entry_habits.entry_id
      and daily_entries.user_id = auth.uid()
    )
  );
