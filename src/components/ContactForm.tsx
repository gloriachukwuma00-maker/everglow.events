"use client";

import Link from "next/link";
import { useState } from "react";
import { services, site } from "@/content/site";
import { whatsappLink } from "@/lib/url";

const eventTypes = [
  "Proposal",
  "Birthday",
  "Private dinner",
  "Wedding (traditional, civil or church)",
  "Corporate or large-scale event",
  "Something else",
];

/**
 * Builds the enquiry into a WhatsApp message to Everglow and opens WhatsApp
 * (app on phones, WhatsApp Web on desktop). Nothing is stored by the site.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const line = (label: string, key: string) => {
      const v = String(data.get(key) ?? "").trim();
      return v ? `${label}: ${v}` : null;
    };
    const text = [
      `Hi Everglow! I'd like to plan an event with you.`,
      "",
      line("Name", "name"),
      line("Phone", "phone"),
      line("Event", "event"),
      line("Service", "service"),
      line("Date", "date"),
      line("City", "city"),
      line("Guests", "guests"),
      line("Details", "message"),
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(whatsappLink(site.whatsapp, text), "_blank", "noopener");
    setSent(true);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone (optional)</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="event">The occasion</label>
        <select id="event" name="event" defaultValue={eventTypes[0]}>
          {eventTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="service">Service</label>
        <select id="service" name="service" defaultValue="Full planning & decoration">
          <option>Full planning & decoration</option>
          {services.map((s) => (
            <option key={s.id}>{s.title}</option>
          ))}
          <option>Not sure yet</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor="date">Date (if known)</label>
        <input id="date" name="date" type="date" />
      </div>
      <div className="field">
        <label htmlFor="city">City</label>
        <select id="city" name="city" defaultValue="Lagos">
          {site.cities.map((c) => (
            <option key={c}>{c}</option>
          ))}
          <option>Elsewhere</option>
        </select>
      </div>
      <div className="field full">
        <label htmlFor="guests">Number of guests (roughly)</label>
        <input id="guests" name="guests" inputMode="numeric" placeholder="e.g. 2, 20 or 200" />
      </div>
      <div className="field full">
        <label htmlFor="message">Tell us about it</label>
        <textarea id="message" name="message" placeholder="The vibe, colours, venue, budget, any surprises…" />
      </div>
      <div className="field full">
        <button type="submit" className="btn btn-plum">
          Send on WhatsApp
        </button>
      </div>
      <p className="form-note" aria-live="polite">
        {sent ? (
          "WhatsApp should now be open with your message ready. Just press send."
        ) : (
          <>
            Your enquiry opens in WhatsApp, ready to send to us. See our{" "}
            <Link href="/privacy">privacy policy</Link>.
          </>
        )}
      </p>
    </form>
  );
}
