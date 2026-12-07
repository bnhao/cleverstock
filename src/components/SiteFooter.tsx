import Link from "next/link";
import { brand } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {brand.name}. Made in {brand.city}.
        </p>
        <nav aria-label="Footer" className="flex gap-6">
          <a href={`mailto:${brand.contactEmail}`} className="hover:text-ink">
            {brand.contactEmail}
          </a>
          <Link href="/privacy" className="hover:text-ink">
            Privacy
          </Link>
        </nav>
      </div>
    </footer>
  );
}
