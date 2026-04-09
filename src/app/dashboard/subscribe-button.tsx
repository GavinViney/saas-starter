"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

export function SubscribeButton() {
  const [loading, setLoading] = useState(false);

  async function handleSubscribe() {
    setLoading(true);
    const res = await fetch("/api/checkout", { method: "POST" });
    const { url } = await res.json();
    if (url) {
      window.location.href = url;
    }
    setLoading(false);
  }

  return (
    <Button onClick={handleSubscribe} className="w-full" disabled={loading}>
      {loading ? "Redirecting..." : "Subscribe"}
    </Button>
  );
}
