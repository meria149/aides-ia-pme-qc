"use client";
import { useFormPost } from "./useFormPost";

export function SignupForm({ enabled, source = "site" }: { enabled: boolean; source?: string }) {
  const { state, submit } = useFormPost("/api/signup");
  if (!enabled) {
    return (
      <p className="rounded-lg bg-white/10 p-3 text-sm">
        L&apos;inscription à l&apos;infolettre ouvre très bientôt. Revenez nous voir!
      </p>
    );
  }
  if (state.status === "ok") {
    return <p className="rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-800">{state.message || "Merci! Vous êtes inscrit."}</p>;
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
      <input type="hidden" name="source" value={source} />
      <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="sr-only" htmlFor={`email-${source}`}>Courriel</label>
      <input
        id={`email-${source}`}
        type="email"
        name="email"
        required
        placeholder="vous@entreprise.ca"
        className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
      />
      <button
        type="submit"
        disabled={state.status === "sending"}
        className="rounded-lg bg-amber-400 px-4 py-2.5 font-semibold text-slate-900 hover:bg-amber-300 disabled:opacity-60"
      >
        {state.status === "sending" ? "Envoi…" : "M'inscrire"}
      </button>
      {state.status === "error" && <p className="text-sm text-red-200 sm:basis-full">{state.message}</p>}
    </form>
  );
}
