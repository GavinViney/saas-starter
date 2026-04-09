-- Subscriptions table
create table if not exists public.subscriptions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null unique,
  stripe_subscription_id text,
  status text not null default 'inactive',
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- RLS: users can only read their own subscription
alter table public.subscriptions enable row level security;

create policy "Users can view own subscription"
  on public.subscriptions
  for select
  using (auth.uid() = user_id);

-- Service role can insert/update (used by webhook)
create policy "Service role can manage subscriptions"
  on public.subscriptions
  for all
  using (true)
  with check (true);
