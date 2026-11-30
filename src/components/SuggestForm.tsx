"use client";
import { TYPES } from "@/lib/types";
import { Field, inputCls } from "./Field";
import { useFormPost } from "./useFormPost";

export function SuggestForm({ enabled }: { enabled: boolean }) {
  const { state, submit } = useFormPost("/api/submit");
  if (!enabled) return <Disabled />;
  if (state.status === "ok")
    return <p className="rounded-lg bg-emerald-50 p-4 font-medium text-emerald-800">{state.message || "Merci! Votre suggestion sera révisée."}</p>;
  return (
    <form onSubmit={submit} className="space-y-4">
      <input type="text" name="site_web" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <Field label="Nom du programme *">
        <input name="nom" required maxLength={200} className={inputCls} />
      </Field>
      <Field label="Organisme">
        <input name="organisme" maxLength={200} className={inputCls} placeholder="Ex. : Investissement Québec" />
      </Field>
      <Field label="Lien vers la page officielle *" hint="Nous publions seulement les programmes avec une source officielle.">
        <input name="url" type="url" required className={inputCls} placeholder="https://" />
      </Field>
      <Field label="Type d'aide">
        <select name="type" className={inputCls} defaultValue="">
          <option value="">Je ne sais pas</option>
          {TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </Field>
      <Field label="Détails (montant, date limite, admissibilité…)">
        <textarea name="details" rows={4} maxLength={2000} className={inputCls} />
      </Field>
      <Field label="Votre courriel (facultatif)" hint="Seulement pour vous joindre au sujet de cette suggestion.">
        <input name="email" type="email" className={inputCls} />
      </Field>
      <button type="submit" disabled={state.status === "sending"} className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
        {state.status === "sending" ? "Envoi…" : "Envoyer la suggestion"}
      </button>
      {state.status === "error" && <p className="text-sm text-red-700">{state.message}</p>}
    </form>
  );
}

export function Disabled() {
  return (
    <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
      Ce formulaire sera activé très bientôt. En attendant, revenez nous voir!
    </p>
  );
}
