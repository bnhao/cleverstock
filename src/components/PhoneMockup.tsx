/**
 * A drawn phone showing the staff dashboard, built with plain HTML and CSS.
 *
 * Why not a screenshot yet: a real screenshot is better proof, but it must
 * use demo data, never Che Bong's live numbers. Until you capture one, this
 * mockup shows the real layout of /staff/dashboard with sample items.
 * aria-hidden: it's decoration, the hero text already says what it shows.
 */
const alerts = [
  { name: "Coconut milk", detail: "2 cans left, 1.5 days of use", tone: "red" },
  { name: "Pandan jelly", detail: "Batch expires tomorrow", tone: "amber" },
  { name: "Tapioca pearls", detail: "Below par level", tone: "amber" },
] as const;

const actions = ["Restock", "Waste", "Count", "Groceries"] as const;

export function PhoneMockup() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-[280px] md:w-[300px]">
      <div className="absolute -inset-8 -z-10 rounded-full bg-brand-soft blur-3xl" />
      <div className="rounded-[2.5rem] border-[10px] border-ink bg-white shadow-2xl">
        <div className="mx-auto mt-2 h-5 w-24 rounded-full bg-ink" />
        <div className="space-y-4 px-4 pb-6 pt-4 text-left">
          <div>
            <p className="text-[11px] uppercase tracking-wide text-muted">Monday · Opening shift</p>
            <p className="text-lg font-semibold">Good morning</p>
          </div>
          <div className="rounded-2xl bg-red-50 p-3 ring-1 ring-red-200">
            <p className="text-xs font-semibold text-red-700">3 items need attention</p>
            <ul className="mt-2 space-y-2">
              {alerts.map((a) => (
                <li key={a.name} className="flex items-start gap-2">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${a.tone === "red" ? "bg-red-500" : "bg-amber-500"}`} />
                  <span>
                    <span className="block text-sm font-medium">{a.name}</span>
                    <span className="block text-xs text-muted">{a.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {actions.map((label) => (
              <div key={label} className="rounded-xl bg-stone-100 px-3 py-4 text-center text-sm font-medium">
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
