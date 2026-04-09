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

-- No insert/update/delete policy for regular users.
-- The webhook uses the service_role key which bypasses RLS entirely.

-- Auto-update updated_at on row changes
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at before update on public.subscriptions
for each row execute function update_updated_at();
