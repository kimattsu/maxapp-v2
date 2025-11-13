-- Usuário
create table users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  role text not null check (role in ('admin', 'user')),
  password text not null,
  created_at timestamp with time zone default now()
);

-- Venda
create table sales (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  product text not null,
  value numeric(12,2) not null,
  status text not null,
  sale_date timestamp with time zone not null default now()
);

-- Integração
create table integrations (
  id uuid primary key default gen_random_uuid(),
  type text not null, -- ex: Hotmart, Eduzz, Kiwify
  status text not null,
  created_at timestamp with time zone default now(),
  user_id uuid references users(id) on delete set null
);

-- Log
create table logs (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('info', 'error', 'warning')),
  message text not null,
  created_at timestamp with time zone default now(),
  user_id uuid references users(id) on delete set null
); 