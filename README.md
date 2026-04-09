# SaaS Starter - Next.js + Supabase + Stripe

A clean SaaS prototype with authentication, protected routes, Stripe subscription checkout, and webhook handling.

## Tech Stack

- **Next.js 16** (App Router, Server Components, Server Actions)
- **Supabase** (Auth with email/password, PostgreSQL, Row Level Security)
- **Stripe** (Checkout, Subscriptions, Webhooks)
- **Tailwind CSS v4** + **shadcn/ui**
- **TypeScript**

## Features

- Email/password signup and login via Supabase Auth
- Protected `/dashboard` route (redirects to `/login` if unauthenticated)
- Stripe Checkout flow for subscription creation (test mode)
- Stripe webhook handler (`checkout.session.completed`) writes subscription status to Supabase
- Dashboard displays subscription status (active/inactive) pulled from Supabase with RLS
- Middleware-based auth guard

## Setup

### 1. Clone and install

```bash
git clone https://github.com/GavinViney/saas-starter.git
cd saas-starter
npm install
```

### 2. Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the contents of `supabase/schema.sql`
3. Go to **Authentication > Providers** and ensure Email is enabled (disable email confirmation for testing)
4. Copy your project URL, anon key, and service role key

### 3. Stripe

1. Create a Stripe account or use an existing one in **test mode**
2. Copy your secret key from the [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)

### 4. Environment variables

```bash
cp .env.local.example .env.local
```

Fill in your keys:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Stripe webhook (local testing)

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Copy the webhook signing secret it gives you into `STRIPE_WEBHOOK_SECRET`.

### 6. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Flow

1. Sign up with email/password
2. Redirected to `/dashboard` - subscription shows **Inactive**
3. Click **Subscribe** - redirected to Stripe Checkout (use test card `4242 4242 4242 4242`)
4. After payment, redirected back to `/dashboard` - subscription shows **Active**

## Project Structure

```
src/
  app/
    api/
      checkout/route.ts       # Creates Stripe Checkout session
      webhooks/stripe/route.ts # Handles Stripe webhook events
    auth/callback/route.ts     # Supabase auth callback
    dashboard/page.tsx         # Protected dashboard with subscription status
    login/page.tsx             # Login form
    signup/page.tsx            # Signup form
    actions/auth.ts            # Server actions for login/signup/logout
  lib/
    stripe.ts                  # Stripe client
    supabase/
      client.ts                # Browser Supabase client
      server.ts                # Server Supabase client
      middleware.ts            # Auth middleware helper
  middleware.ts                # Next.js middleware (route protection)
supabase/
  schema.sql                   # Database schema with RLS policies
```
