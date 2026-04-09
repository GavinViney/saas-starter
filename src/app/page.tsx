import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight">SaaS Starter</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Next.js App Router + Supabase Auth + Stripe Subscriptions.
        A clean starting point for any SaaS product.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/signup" className={cn(buttonVariants())}>
          Get Started
        </Link>
        <Link href="/login" className={cn(buttonVariants({ variant: "outline" }))}>
          Log in
        </Link>
      </div>
    </div>
  );
}
