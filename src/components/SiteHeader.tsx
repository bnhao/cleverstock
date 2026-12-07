import Link from "next/link";
import { brand, hero, nav } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-200/70 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-sm font-bold text-white">
            CS
          </span>
          {brand.name}
        </Link>
        <nav aria-label="Main" className="hidden gap-8 text-sm text-muted md:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={hero.primaryCta.href}
          className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-brand"
        >
          Book a demo
        </a>
      </div>
    </header>
  );
}
