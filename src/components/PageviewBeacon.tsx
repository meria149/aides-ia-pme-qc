"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function PageviewBeacon() {
  const path = usePathname();
  useEffect(() => {
    const body = JSON.stringify({ path, referrer: document.referrer || null });
    try {
      if (navigator.sendBeacon) navigator.sendBeacon("/api/pv", new Blob([body], { type: "application/json" }));
      else fetch("/api/pv", { method: "POST", body, headers: { "content-type": "application/json" }, keepalive: true });
    } catch {}
  }, [path]);
  return null;
}
