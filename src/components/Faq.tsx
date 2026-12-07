import { faq } from "@/content/site";
import { Section } from "./Section";

/**
 * <details>/<summary> is the browser's built-in accordion: open/close,
 * keyboard support and screen-reader state come free, with zero JavaScript.
 * Reaching for useState here would be building a door hinge from scratch
 * when the hardware store sells one.
 */
export function Faq() {
  return (
    <Section id="faq" labelledBy="faq-heading">
      <div className="mx-auto max-w-3xl">
        <h2 id="faq-heading" className="text-3xl font-semibold tracking-tight md:text-4xl">
          {faq.heading}
        </h2>
        <div className="mt-8 divide-y divide-stone-200 border-y border-stone-200">
          {faq.items.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                {item.q}
                <span aria-hidden="true" className="text-2xl text-brand transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
