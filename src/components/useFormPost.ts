"use client";
import { useState } from "react";

export type FormState = { status: "idle" | "sending" | "ok" | "error"; message?: string };

export function useFormPost(endpoint: string) {
  const [state, setState] = useState<FormState>({ status: "idle" });
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState({ status: "sending" });
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        setState({ status: "ok", message: json.message });
      } else setState({ status: "error", message: json.error || "Une erreur est survenue. Réessayez plus tard." });
    } catch {
      setState({ status: "error", message: "Connexion impossible. Réessayez plus tard." });
    }
  }
  return { state, submit };
}
