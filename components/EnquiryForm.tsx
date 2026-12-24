"use client";

import { useState } from "react";
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/lib/siteConfig";

type EnquiryData = {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  location: string;
  guestCount: string;
  message: string;
};

const FIELDS: (keyof EnquiryData)[] = [
  "name",
  "email",
  "phone",
  "eventDate",
  "location",
  "guestCount",
  "message",
];

// Builds a pre-filled email so a visitor can still send their details
// if the form can't reach the server.
function buildMailto(data: EnquiryData) {
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "Not provided"}`,
    `Event date / timeframe: ${data.eventDate}`,
    `Location: ${data.location}`,
    `Estimated guests: ${data.guestCount || "Not provided"}`,
    "",
    data.message,
  ].join("\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    "Booking enquiry - Elemental Utopia"
  )}&body=${encodeURIComponent(body)}`;
}

export function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fallback, setFallback] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;

    const data = Object.fromEntries(
      FIELDS.map((field) => [
        field,
        ((form.elements.namedItem(field) as HTMLInputElement | null)?.value ?? "").trim(),
      ])
    ) as EnquiryData;

    setStatus("sending");
    setError(null);
    setFallback(buildMailto(data));

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setError(
          result.error ||
            `Something went wrong sending your enquiry. Please try again or email ${CONTACT_EMAIL}.`
        );
      }
    } catch {
      setStatus("error");
      setError(
        `We couldn't reach the server. Please check your connection, or send your details by email instead.`
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="enquiryForm enquirySent" role="status">
        <h3>Enquiry sent</h3>
        <p>
          Thank you for getting in touch. A copy has been sent to your inbox,
          and I&apos;ll come back to you with availability and a tailored quote.
        </p>
        <p>
          Prefer to talk it through? Now that your details are in my inbox, feel
          free to call me on{" "}
          <a href={CONTACT_PHONE_TEL}>{CONTACT_PHONE_DISPLAY}</a> — please just
          mention that you&apos;re calling regarding Elemental Utopia or that
          you sent an email through earlier.
        </p>
        <button
          type="button"
          className="bookingSubmit"
          onClick={() => setStatus("idle")}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form className="enquiryForm" onSubmit={handleSubmit} aria-labelledby="enquiry-form-heading">
      <h3 id="enquiry-form-heading">Send an enquiry</h3>

      <div className="enquiryRow">
        <div className="enquiryField">
          <label htmlFor="enq-name">Name</label>
          <input id="enq-name" name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </div>
        <div className="enquiryField">
          <label htmlFor="enq-email">Email</label>
          <input id="enq-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        </div>
      </div>

      <div className="enquiryRow">
        <div className="enquiryField">
          <label htmlFor="enq-phone">
            Phone <span className="enquiryOptional">(optional)</span>
          </label>
          <input id="enq-phone" name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" />
        </div>
        <div className="enquiryField">
          <label htmlFor="enq-date">Event date or timeframe</label>
          <input id="enq-date" name="eventDate" type="text" placeholder="e.g. 13 March 2027" required />
        </div>
      </div>

      <div className="enquiryRow">
        <div className="enquiryField">
          <label htmlFor="enq-location">Location</label>
          <input id="enq-location" name="location" type="text" placeholder="Venue, town or postcode" required />
        </div>
        <div className="enquiryField">
          <label htmlFor="enq-guests">
            Estimated guests <span className="enquiryOptional">(optional)</span>
          </label>
          <input id="enq-guests" name="guestCount" type="text" inputMode="numeric" placeholder="e.g. 80" />
        </div>
      </div>

      <div className="enquiryField">
        <label htmlFor="enq-message">
          Notes <span className="enquiryOptional">(optional)</span>
        </label>
        <textarea
          id="enq-message"
          name="message"
          rows={4}
          placeholder="Type of event, timings, indoor or outdoor, anything else useful"
        />
      </div>

      {status === "error" && error && (
        <div className="formError" role="alert">
          <p>{error}</p>
          {fallback && (
            <a className="enquiryFallback" href={fallback}>
              Send these details by email instead →
            </a>
          )}
        </div>
      )}

      <button type="submit" className="bookingSubmit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
