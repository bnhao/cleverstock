import { features } from "@/content/site";
import { Section } from "./Section";

export function Features() {
  return (
    <Section id="features" labelledBy="features-heading">
      <h2 id="features-heading" className="max-w-2xl text-3xl font-semibold tracking-tight md:text-4xl">
        {features.heading}
      </h2>
      <div className="mt-12 grid gap-12 md:grid-cols-2">
        {features.groups.map((group) => (
          <div key={group.audience}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-brand">{group.audience}</h3>
            <ul className="mt-5 space-y-4">
              {group.items.map((item) => (
                <li key={item.title} className="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
                  <p className="font-semibold">{item.title}</p>
                  <p className="mt-1 text-muted">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
