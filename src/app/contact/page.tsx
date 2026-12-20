import type { Metadata } from "next";
import { site } from "@/content/site";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <main className="mx-auto grid max-w-[1440px] gap-16 px-6 pb-32 pt-40 md:grid-cols-2 md:px-12">
      <div>
        <p className="t-label text-muted">Contact</p>
        <h1 className="t-hero mt-4">Let&apos;s talk.</h1>
        <p className="t-body mt-8 max-w-md text-muted">{site.replyPromise} Tell us what you&apos;re building.</p>
        <div className="mt-10 space-y-2">
          <a href={`mailto:${site.email}`} className="block underline underline-offset-4">{site.email}</a>
          <a href={site.calendarUrl} className="block underline underline-offset-4">Book a call →</a>
        </div>
      </div>
      <ContactForm />
    </main>
  );
}
