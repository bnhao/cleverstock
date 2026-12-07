import { problem } from "@/content/site";
import { Section } from "./Section";

export function Problem() {
  return (
    <Section labelledBy="problem-heading">
      <h2 id="problem-heading" className="text-3xl font-semibold tracking-tight md:text-4xl">
        {problem.heading}
      </h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {problem.cards.map((card) => (
          <figure key={card.quote} className="rounded-3xl bg-white p-6 ring-1 ring-stone-200">
            <blockquote className="text-lg font-medium">&ldquo;{card.quote}&rdquo;</blockquote>
            <figcaption className="mt-4 border-t border-stone-100 pt-4 text-muted">{card.answer}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
