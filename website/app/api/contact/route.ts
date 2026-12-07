import { NextResponse } from "next/server";

export const runtime = "nodejs";

const roles = new Set(["parent", "therapist", "centre", "investor", "journalist", "other"]);
const requests = new Map<string, { count: number; resetAt: number }>();

function text(value: unknown) { return typeof value === "string" ? value.trim() : ""; }
function validEmail(value: string) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value); }
function rateLimited(ip: string) {
  const now = Date.now();
  const current = requests.get(ip);
  if (!current || current.resetAt <= now) { requests.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 }); return false; }
  current.count += 1;
  return current.count > 5;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = forwardedFor || request.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 }); }
  if (text(body.company)) return NextResponse.json({ ok: true });

  const payload = { name: text(body.name), email: text(body.email), role: text(body.role), subject: text(body.subject), message: text(body.message) };
  if (payload.name.length < 2 || payload.name.length > 120 || !validEmail(payload.email) || payload.email.length > 254 || !roles.has(payload.role) || payload.subject.length > 200 || payload.message.length < 10 || payload.message.length > 5000) {
    return NextResponse.json({ ok: false, error: "invalid_input" }, { status: 400 });
  }

  const apiBaseUrl = process.env.PRAVNYA_API_BASE_URL ?? "http://localhost:4011/api";
  try {
    const response = await fetch(`${apiBaseUrl.replace(/\/$/, "")}/public/contact-submissions`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), cache: "no-store" });
    if (!response.ok) {
      const error = response.status === 429 ? "rate_limited" : "delivery_failed";
      return NextResponse.json({ ok: false, error }, { status: response.status === 429 ? 429 : 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact submission database delivery failed", error);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
