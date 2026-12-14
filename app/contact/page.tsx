
"use client";

import { useState, type FormEvent } from "react";
import SiteLayout from "@/components/SiteLayout";
import Image from "next/image";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const emailSubject = encodeURIComponent(
      subject || "Website Inquiry"
    );

    const emailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href =
      `mailto:JSWAYARD@GMAIL.COM?subject=${emailSubject}&body=${emailBody}`;
  }

  return (
    <SiteLayout>
      <section className="content-panel contact-content">
        <h1>Professional Inquiries Contact</h1>

        <div className="content-divider" />

        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button type="submit" className="contact-submit">
            Send
          </button>
        </form>

        <div className="content-divider" />

        <div className="contact-card">
          <h2>For Appearances</h2>
          {/* <p>
            For appearance bookings and talent representation:
          </p> */}
          <a href="mailto:JEFF@CELEBRITYTALENTBOOKING.COM">
            JEFF@CELEBRITYTALENTBOOKING.COM
          </a>
            {/* <Image
              src="/images/CTB.png"
              alt="Celebrity Talent Booking"
              width={250}
              height={100}
              className="ctb-logo"
            /> */}
        </div>
      </section>
    </SiteLayout>
  );
}
