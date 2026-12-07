import Image from "next/image";
import { trust } from "@/content/site";
import { CheckIcon } from "./Section";

export function TrustStrip() {
  return (
    <div className="border-y border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-8 md:flex-row md:justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted">{trust.lead}</span>
          <Image
            src={trust.logo.src}
            alt={trust.logo.alt}
            width={trust.logo.width}
            height={trust.logo.height}
            className="h-10 w-auto"
          />
        </div>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {trust.badges.map((b) => (
            <li key={b} className="flex items-center gap-1.5">
              <CheckIcon className="h-4 w-4 text-brand" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
