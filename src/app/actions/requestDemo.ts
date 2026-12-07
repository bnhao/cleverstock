"use server";

/**
 * Server Action for the demo form.
 *
 * "use server" means this function NEVER ships to the browser. The form
 * posts to it like a waiter carrying an order slip to the kitchen: the
 * customer never walks into the kitchen, and the kitchen keys (the Supabase
 * service-role key) never leave it.
 *
 * Rule for every Server Action: treat its input as untrusted. Anyone can
 * POST to it directly, skipping the form's `required` attributes, so we
 * validate again here.
 */

export type DemoFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<LeadField, string>> };

type LeadField = "name" | "shop" | "contact" | "pos" | "locations";

const MAX = 200;

function read(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, MAX) : "";
}

export async function requestDemo(_prev: DemoFormState, form: FormData): Promise<DemoFormState> {
  // Honeypot: a field hidden from people. Bots fill every input; humans don't.
  // Pretend it worked so the bot doesn't learn to skip the field.
  if (read(form, "website")) return { status: "success" };

  const lead = {
    name: read(form, "name"),
    shop: read(form, "shop"),
    contact: read(form, "contact"),
    pos: read(form, "pos"),
    locations: Number.parseInt(read(form, "locations") || "1", 10),
    notes: read(form, "notes"),
  };

  const fieldErrors: Partial<Record<LeadField, string>> = {};
  if (!lead.name) fieldErrors.name = "Please add your name.";
  if (!lead.shop) fieldErrors.shop = "Please add your shop's name.";
  if (!lead.contact) fieldErrors.contact = "Add an email or phone number so we can reach you.";
  if (!Number.isInteger(lead.locations) || lead.locations < 1 || lead.locations > 50) {
    fieldErrors.locations = "Enter a number from 1 to 50.";
  }
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    // Locally you can test the form without a database.
    if (process.env.NODE_ENV !== "production") {
      console.info("[demo-form] SUPABASE_* not set, lead not saved:", lead);
      return { status: "success" };
    }
    // In production, losing a lead silently is the worst outcome. Say so.
    console.error("[demo-form] SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing");
    return { status: "error", message: "Sorry, the form is down. Please email us instead." };
  }

  // Supabase exposes every table as a REST endpoint (PostgREST), so a plain
  // fetch is enough. No SDK needed for one insert.
  const res = await fetch(`${url}/rest/v1/leads`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(lead),
    cache: "no-store",
  });

  if (!res.ok) {
    console.error("[demo-form] insert failed", res.status, await res.text());
    return { status: "error", message: "Sorry, something went wrong. Please try again or email us." };
  }

  return { status: "success" };
}
