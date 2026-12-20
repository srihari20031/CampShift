"use server";

import { site } from "@/content/site";

export type FormState = { ok: boolean; error?: string };

const hits = new Map<string, number[]>();

export async function sendInquiry(_: FormState, data: FormData): Promise<FormState> {
  // Honeypot: real users never fill this hidden field.
  if (String(data.get("website") ?? "")) return { ok: true };

  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  const type = String(data.get("type") ?? "");
  const budget = String(data.get("budget") ?? "");
  const timeline = String(data.get("timeline") ?? "");

  if (name.length < 2) return { ok: false, error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Please enter a valid email." };
  if (message.length < 20) return { ok: false, error: "Tell us a little more (20+ characters)." };

  // Naive in-memory rate limit per email. TODO: replace with Upstash/Redis in production.
  const now = Date.now();
  const recent = (hits.get(email) ?? []).filter((t) => now - t < 60_000);
  if (recent.length >= 3) return { ok: false, error: "Too many requests. Try again in a minute." };
  hits.set(email, [...recent, now]);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log("[contact] RESEND_API_KEY not set; inquiry logged only:", { name, email, type, budget, timeline });
    return { ok: true };
  }

  const send = (body: object) =>
    fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

  const from = process.env.RESEND_FROM ?? `${site.name} <onboarding@resend.dev>`;
  const [a] = await Promise.all([
    send({
      from,
      to: process.env.CONTACT_TO ?? site.email,
      subject: `New inquiry: ${name} (${type || "project"})`,
      text: `${message}\n\nFrom: ${name} <${email}>\nType: ${type}\nBudget: ${budget}\nTimeline: ${timeline}`,
    }),
    send({
      from,
      to: email,
      subject: `We got your message, ${name}`,
      text: `Thanks for reaching out. ${site.replyPromise}\n\nThe ${site.name} team`,
    }),
  ]);
  return a.ok ? { ok: true } : { ok: false, error: "Something went wrong. Please email us directly." };
}
