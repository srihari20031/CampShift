"use client";

import { useActionState } from "react";
import { motion } from "framer-motion";
import { sendInquiry, type FormState } from "./actions";

const field =
  "w-full rounded-2xl border border-line bg-surface px-5 py-4 outline-none transition-colors focus:border-[color:var(--sri)]";

export default function ContactForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(sendInquiry, { ok: false });

  if (state.ok)
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="rounded-3xl border border-line bg-surface p-12 text-center">
        <p className="t-h2" style={{ color: "var(--sri)" }}>Sent ✓</p>
        <p className="t-body mt-4 text-muted">Thanks. We&apos;ll reply within 24 hours. A confirmation is on its way.</p>
      </motion.div>
    );

  return (
    <form action={action} className="space-y-4" noValidate>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block"><span className="t-label text-muted">Name</span><input name="name" required className={field} autoComplete="name" /></label>
        <label className="block"><span className="t-label text-muted">Email</span><input name="email" type="email" required className={field} autoComplete="email" /></label>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <label className="block"><span className="t-label text-muted">Project type</span>
          <select name="type" className={field} defaultValue="Website"><option>Website</option><option>Web app</option><option>Interactive / 3D</option><option>Not sure yet</option></select></label>
        <label className="block"><span className="t-label text-muted">Budget</span>
          <select name="budget" className={field} defaultValue="TODO: set ranges"><option>TODO: set ranges</option><option>Under $5k</option><option>$5k–$15k</option><option>$15k+</option></select></label>
        <label className="block"><span className="t-label text-muted">Timeline</span>
          <select name="timeline" className={field} defaultValue="1–2 months"><option>ASAP</option><option>1–2 months</option><option>3+ months</option></select></label>
      </div>
      <label className="block"><span className="t-label text-muted">Message</span><textarea name="message" required rows={6} className={field} /></label>
      {state.error && <p role="alert" className="text-sm" style={{ color: "var(--harish)" }}>{state.error}</p>}
      <button disabled={pending} className="rounded-full px-8 py-4 font-medium text-[color:var(--on-sri)] disabled:opacity-60" style={{ background: "var(--sri)" }}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
