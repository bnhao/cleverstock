"use client";

/**
 * The ONE client component on the page. It needs the browser only to show
 * "Sending..." and the result without a full page reload.
 *
 * useActionState wires a form to a Server Action: React posts the FormData,
 * waits, and hands back the action's return value as `state`. Because the
 * form uses `action={formAction}`, it still submits even before this
 * JavaScript loads (progressive enhancement).
 */
import { useActionState } from "react";
import { requestDemo, type DemoFormState } from "@/app/actions/requestDemo";
import { brand, demo } from "@/content/site";
import { Section } from "./Section";

const initial: DemoFormState = { status: "idle" };

export function DemoForm() {
  const [state, formAction, pending] = useActionState(requestDemo, initial);
  const errors = state.status === "error" ? state.fieldErrors ?? {} : {};

  return (
    <Section id="demo" labelledBy="demo-heading" className="bg-ink text-white">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 id="demo-heading" className="text-3xl font-semibold tracking-tight md:text-4xl">
            {demo.heading}
          </h2>
          <p className="mt-4 text-lg text-stone-300">{demo.sub}</p>
          <p className="mt-6 text-stone-300">
            Prefer email?{" "}
            <a href={`mailto:${brand.contactEmail}`} className="underline underline-offset-4 hover:text-white">
              {brand.contactEmail}
            </a>
          </p>
        </div>

        {state.status === "success" ? (
          <div role="status" className="rounded-3xl bg-white p-8 text-ink">
            <p className="text-2xl font-semibold">{demo.successTitle}</p>
            <p className="mt-2 text-muted">{demo.successBody}</p>
          </div>
        ) : (
          <form action={formAction} noValidate className="space-y-4 rounded-3xl bg-white p-6 text-ink md:p-8">
            <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
            <Field label="Shop name" name="shop" autoComplete="organization" error={errors.shop} />
            <Field label="Email or phone" name="contact" autoComplete="email" error={errors.contact} />
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-medium">POS system</span>
                <select name="pos" defaultValue="Clover" className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5">
                  {demo.posOptions.map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <Field label="Locations" name="locations" type="number" defaultValue="1" min={1} max={50} error={errors.locations} />
            </div>
            <label className="block">
              <span className="text-sm font-medium">Anything we should know? (optional)</span>
              <textarea name="notes" rows={3} className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2.5" />
            </label>
            {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label>
                Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            {state.status === "error" && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {state.message}
              </p>
            )}
            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-full bg-brand px-6 py-3 font-medium text-white hover:bg-ink disabled:opacity-60"
            >
              {pending ? "Sending..." : "Book my demo"}
            </button>
          </form>
        )}
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  error,
  ...input
}: { label: string; name: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  const errorId = `${name}-error`;
  return (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`mt-1 w-full rounded-xl border px-3 py-2.5 ${error ? "border-red-500" : "border-stone-300"}`}
        {...input}
      />
      {error && (
        <span id={errorId} className="mt-1 block text-sm text-red-600">
          {error}
        </span>
      )}
    </label>
  );
}
