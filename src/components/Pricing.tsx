import { hero, pricing } from "@/content/site";
import { CheckIcon, Section } from "./Section";

export function Pricing() {
  return (
    <Section id="pricing" labelledBy="pricing-heading">
      <div className="text-center">
        <h2 id="pricing-heading" className="text-3xl font-semibold tracking-tight md:text-4xl">
          {pricing.heading}
        </h2>
        <p className="mt-3 text-muted">{pricing.sub}</p>
      </div>
      <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
        {pricing.plans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-3xl p-8 ${plan.highlighted ? "bg-ink text-white" : "bg-white ring-1 ring-stone-200"}`}
          >
            <h3 className="text-lg font-semibold">{plan.name}</h3>
            <p className={`mt-1 text-sm ${plan.highlighted ? "text-stone-300" : "text-muted"}`}>{plan.blurb}</p>
            <p className="mt-6">
              <span className="text-5xl font-semibold tracking-tight">{plan.price}</span>{" "}
              <span className={plan.highlighted ? "text-stone-300" : "text-muted"}>{plan.period}</span>
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckIcon className={`mt-0.5 h-5 w-5 shrink-0 ${plan.highlighted ? "text-brand-soft" : "text-brand"}`} />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href={hero.primaryCta.href}
              className={`mt-8 rounded-full px-6 py-3 text-center font-medium ${plan.highlighted ? "bg-white text-ink hover:bg-brand-soft" : "bg-brand text-white hover:bg-ink"}`}
            >
              Book a demo
            </a>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-6 max-w-4xl rounded-3xl border-2 border-dashed border-brand/40 p-6 text-center">
        <p className="font-semibold text-brand">{pricing.founding.title}</p>
        <p className="mt-1 text-muted">{pricing.founding.body}</p>
      </div>
    </Section>
  );
}
