
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { profile } from "@/lib/site-data";

export function ContactForm() {
  const [notice, setNotice] = useState(
    "Complete the form to prepare an email using Gmail."
  );

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const category = String(
      form.get("category") ?? "General enquiry"
    ).trim();

    const subject =
      String(form.get("subject") ?? "").trim() ||
      "Portfolio enquiry";

    const message = String(form.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setNotice(
        "Please complete your name, email address and message."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotice("Please enter a valid email address.");
      return;
    }

    const emailBody = [
      "Hello Manish,",
      "",
      message,
      "",
      "--------------------------------",
      "ENQUIRY DETAILS",
      `Name: ${name}`,
      `Reply email: ${email}`,
      `Enquiry type: ${category}`,
      "",
      "Sent through your SRE Portfolio.",
    ].join("\n");

    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: profile.email,
      su: subject,
      body: emailBody,
    });

    const gmailUrl =
      `https://mail.google.com/mail/?${params.toString()}`;

    setNotice(
      "Opening Gmail. Review your message and click Send to contact Manish."
    );

    window.location.assign(gmailUrl);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>

      <div className="form-heading">
        <span className="section-kicker">
          PROJECT / CAREER / TECHNICAL QUERY
        </span>

        <h2>
          Send an <span>enquiry.</span>
        </h2>

        <p>
          Share your project ideas, professional opportunities,
          technical questions or collaboration enquiries.
        </p>
      </div>

      <label>
        Full name
        <input
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          required
          maxLength={100}
        />
      </label>

      <label>
        Email address
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          maxLength={180}
        />
      </label>

      <label>
        Enquiry type
        <select
          name="category"
          defaultValue="Professional opportunity"
        >
          <option>Professional opportunity</option>
          <option>Project discussion</option>
          <option>SRE / DevOps technical query</option>
          <option>Collaboration</option>
          <option>Other enquiry</option>
        </select>
      </label>

      <label>
        Subject
        <input
          name="subject"
          placeholder="How can I help?"
          maxLength={140}
        />
      </label>

      <label>
        Message
        <textarea
          name="message"
          rows={6}
          placeholder="Write your message..."
          required
          maxLength={2000}
        />
      </label>

      <div className="contact-privacy-note">
        <strong>Privacy notice:</strong>
        {" "}Your message is prepared in Gmail. This portfolio
        does not store your enquiry or send it automatically.
        Do not include passwords, API keys or confidential
        company information.
      </div>

      <button
        className="button button-primary"
        type="submit"
      >
        Open Gmail Draft <span>↗</span>
      </button>

      <p className="form-notice" aria-live="polite">
        {notice}
      </p>

      <a
        className="form-direct-email"
        href={`mailto:${profile.email}`}
      >
        Or use your default email application: {profile.email}
      </a>

    </form>
  );
}
