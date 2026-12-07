import type { Metadata } from "next";
import Link from "next/link";
import { brand } from "@/content/site";

export const metadata: Metadata = { title: "Privacy | CleverStock" };

// TODO(Mark): a plain-language starting point, not legal advice. Have it
// checked against PIPEDA (Canada's private-sector privacy law) before launch.
export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <Link href="/" className="text-sm text-brand hover:underline">
        ← Back to {brand.name}
      </Link>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight">Privacy</h1>
      <div className="mt-8 space-y-5 text-lg text-muted">
        <p>
          When you request a demo, we collect your name, shop name, contact details, POS system, number of
          locations and any notes you add.
        </p>
        <p>We use this only to contact you about CleverStock. We don&apos;t sell it or share it with anyone.</p>
        <p>
          To see, correct or delete what we hold about you, email{" "}
          <a href={`mailto:${brand.contactEmail}`} className="text-brand underline">
            {brand.contactEmail}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
