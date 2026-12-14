"use client";

import Link from "next/link";
import { useState } from "react";
import { practicesByName } from "@/data/practices";
import { site } from "@/data/site";

const field = "mt-1.5 block h-12 w-full rounded-sm border border-line bg-white px-4 text-base outline-none transition focus:border-navy-900";

/**
 * Submits to Netlify Forms, which emails each enquiry to the firm (the
 * recipient is set in Netlify: Forms → Form notifications). Netlify registers
 * the form from public/__forms.html at deploy time, so this only works on the
 * deployed site, not in `next dev`.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  if (status === "sent")
    return (
      <div className="rounded-sm border border-navy-900/20 bg-navy-50 p-8" role="status">
        <p className="font-semibold tracking-tight text-3xl text-navy-900">Thank you.</p>
        <p className="mt-2 text-muted">Your enquiry has been sent. A member of our team will reply within one working day.</p>
        <button onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-navy-900 underline decoration-gold underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );

  return (
    <form
      name="contact"
      onSubmit={async (e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        data.set("form-name", "contact");
        setStatus("sending");
        try {
          const res = await fetch("/__forms.html", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
          });
          setStatus(res.ok ? "sent" : "error");
        } catch {
          setStatus("error");
        }
      }}
      className="grid gap-5 sm:grid-cols-2"
    >
      {/* Honeypot: hidden from people, filled in by spam bots, which Netlify then discards. */}
      <p hidden>
        <label>
          Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <label className="text-sm font-semibold text-navy-900">
        Full name *
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-semibold text-navy-900">
        Organisation
        <input name="org" autoComplete="organization" className={field} />
      </label>
      <label className="text-sm font-semibold text-navy-900">
        Email *
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="text-sm font-semibold text-navy-900">
        Phone
        <input name="phone" type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="text-sm font-semibold text-navy-900 sm:col-span-2">
        How can we help?
        <select name="area" className={field} defaultValue="">
          <option value="">Select a practice area (optional)</option>
          {practicesByName.map((p) => (
            <option key={p.slug}>{p.name}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-semibold text-navy-900 sm:col-span-2">
        Message *
        <textarea name="message" required rows={5} className={`${field} h-auto py-3`} />
      </label>
      <p className="text-xs leading-relaxed text-muted sm:col-span-2">
        Please don’t include confidential information until we have confirmed we can act for you. Sending an enquiry does not create a lawyer–client relationship. We use your details only to respond to your enquiry, as
        explained in our{" "}
        <Link href="/privacy" className="font-semibold text-navy-900 underline decoration-gold underline-offset-4">
          privacy notice
        </Link>
        .
      </p>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            Sorry, your enquiry could not be sent. Please try again, or email us at{" "}
            <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">
              {site.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
