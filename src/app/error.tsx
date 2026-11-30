"use client";
import { useEffect } from "react";
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    fetch("/api/log-error", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ message: error.message || "Erreur client", digest: error.digest, path: location.pathname }),
    }).catch(() => {});
  }, [error]);
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Oups, une erreur est survenue</h1>
      <button onClick={reset} className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-white">Réessayer</button>
    </div>
  );
}
