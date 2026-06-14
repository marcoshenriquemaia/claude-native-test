-- Execute este script no Supabase:
-- Dashboard > SQL Editor > New Query > cole aqui > Run

-- Tabela de listas
create table lists (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  owner_id uuid references auth.users(id) on delete cascade not null,
  created_at timestamptz default now()
);

-- Tabela de tarefas
create table tasks (
  id uuid default gen_random_uuid() primary key,
  list_id uuid references lists(id) on delete cascade not null,
  title text not null,
  done boolean default false,
  assigned_to uuid references auth.users(id) on delete set null,
  due_date date,
  created_at timestamptz default now()
);

-- Habilitar RLS (segurança por linha)
alter table lists enable row level security;
alter table tasks enable row level security;

-- Políticas: qualquer usuário autenticado pode ver e criar listas/tarefas
create policy "Usuários autenticados veem listas" on lists
  for select using (auth.role() = 'authenticated');

create policy "Usuários autenticados criam listas" on lists
  for insert with check (auth.uid() = owner_id);

create policy "Dono pode atualizar lista" on lists
  for update using (auth.uid() = owner_id);

create policy "Dono pode deletar lista" on lists
  for delete using (auth.uid() = owner_id);

create policy "Usuários autenticados veem tarefas" on tasks
  for select using (auth.role() = 'authenticated');

create policy "Usuários autenticados criam tarefas" on tasks
  for insert with check (auth.role() = 'authenticated');

create policy "Usuários autenticados atualizam tarefas" on tasks
  for update using (auth.role() = 'authenticated');

create policy "Usuários autenticados deletam tarefas" on tasks
  for delete using (auth.role() = 'authenticated');

-- Habilitar Realtime para atualização em tempo real
alter publication supabase_realtime add table lists;
alter publication supabase_realtime add table tasks;
