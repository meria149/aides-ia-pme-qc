"use client";
import { Field, inputCls } from "./Field";
import { Disabled } from "./SuggestForm";
import { useFormPost } from "./useFormPost";

export function ContactForm({ enabled }: { enabled: boolean }) {
  const { state, submit } = useFormPost("/api/contact");
  if (!enabled) return <Disabled />;
  if (state.status === "ok")
    return <p className="rounded-lg bg-emerald-50 p-4 font-medium text-emerald-800">{state.message || "Merci! Nous vous répondrons rapidement."}</p>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Votre nom">
          <input name="name" maxLength={200} className={inputCls} />
        </Field>
        <Field label="Entreprise">
          <input name="company" maxLength={200} className={inputCls} />
        </Field>
      </div>
      <Field label="Courriel *">
        <input name="email" type="email" required className={inputCls} />
      </Field>
      <Field label="Message *">
        <textarea name="message" rows={4} required maxLength={3000} className={inputCls} placeholder="Ce que vous aimeriez promouvoir, les semaines visées…" />
      </Field>
      <button type="submit" disabled={state.status === "sending"} className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
        {state.status === "sending" ? "Envoi…" : "Envoyer"}
      </button>
      {state.status === "error" && <p className="text-sm text-red-700">{state.message}</p>}
    </form>
  );
}
