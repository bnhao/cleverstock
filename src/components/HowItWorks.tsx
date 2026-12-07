import { howItWorks } from "@/content/site";
import { Section } from "./Section";

export function HowItWorks() {
  return (
    <Section id="how-it-works" labelledBy="how-heading" className="bg-ink text-white">
      <h2 id="how-heading" className="text-3xl font-semibold tracking-tight md:text-4xl">
        {howItWorks.heading}
      </h2>
      <p className="mt-3 text-lg text-stone-300">{howItWorks.sub}</p>
      {/* An <ol> because the order matters: screen readers announce "1 of 3". */}
      <ol className="mt-12 grid gap-10 md:grid-cols-3">
        {howItWorks.steps.map((step, i) => (
          <li key={step.title}>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand font-semibold">{i + 1}</span>
            <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
            <p className="mt-2 text-stone-300">{step.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
