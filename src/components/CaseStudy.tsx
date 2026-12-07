import Image from "next/image";
import { caseStudy } from "@/content/site";
import { CheckIcon, Section } from "./Section";

export function CaseStudy() {
  const { quote, stats } = caseStudy;
  return (
    <Section labelledBy="case-heading" className="bg-brand-soft/50">
      <div className="grid items-center gap-12 md:grid-cols-[1fr_1.2fr]">
        <Image
          src="/chebong-bowl.png"
          alt="A bowl of Vietnamese chè dessert from Chè Bông"
          width={524}
          height={614}
          className="mx-auto w-64 md:w-80"
        />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">{caseStudy.eyebrow}</p>
          <h2 id="case-heading" className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">
            {caseStudy.heading}
          </h2>
          {caseStudy.body.map((p) => (
            <p key={p} className="mt-4 text-lg text-muted">
              {p}
            </p>
          ))}
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {caseStudy.uses.map((u) => (
              <li key={u} className="flex items-center gap-2">
                <CheckIcon className="h-5 w-5 shrink-0 text-brand" />
                {u}
              </li>
            ))}
          </ul>

          {/* Rendered only once real numbers and a real quote are filled in. */}
          {stats.length > 0 && (
            <dl className="mt-8 flex flex-wrap gap-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-sm text-muted">{s.label}</dt>
                  <dd className="text-3xl font-semibold">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {quote && (
            <figure className="mt-8 rounded-2xl bg-white p-6 ring-1 ring-stone-200">
              <blockquote className="text-lg">&ldquo;{quote.text}&rdquo;</blockquote>
              <figcaption className="mt-3 text-sm text-muted">
                {quote.name}, {quote.role}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
    </Section>
  );
}
