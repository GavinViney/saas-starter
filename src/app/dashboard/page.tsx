import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SubscribeButton } from "./subscribe-button";
import { LogoutButton } from "./logout-button";

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("status")
    .eq("user_id", user.id)
    .single();

  const isActive = subscription?.status === "active";

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Dashboard</CardTitle>
          <CardDescription>{user.email}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="rounded-lg border p-4">
            <p className="text-sm font-medium text-muted-foreground">Subscription Status</p>
            <p className={`mt-1 text-lg font-semibold ${isActive ? "text-green-600" : "text-yellow-600"}`}>
              {isActive ? "Active" : "Inactive"}
            </p>
          </div>

          {!isActive && <SubscribeButton />}

          <LogoutButton />
        </CardContent>
      </Card>
    </div>
  );
}
