"use client";

import React from "react";
import { Brand } from "../../components/Hero";
import Footer from "../../components/Footer";
import ContactForm from "./ContactForm";
import { Artwork } from "../../components/UI";
import { CONTACT_PATH, useSite } from "../../lib/site";

export default function ContactView({ topic, plan }) {
  const site = useSite();
  const whatsapp = site?.support_whatsapp?.replace(/[^\d]/g, "");
  return (
    <div className="contact-page">
      <header className="contact-top">
        <Brand href="/" />
        <a className="back" href="/">← Back to home</a>
      </header>
      <main className="contact-wrap">
        <section className="contact-intro">
          <span className="tag">
            <Artwork name="faq-icon" />
            Contact
          </span>
          <h1>Let&apos;s talk about your business.</h1>
          <p>
            Questions about pricing, a demo for your team, help with the app or
            a partnership: send us a message and the Hissab 360 team will get
            back to you, usually within one business day.
          </p>
          {(site?.support_email || whatsapp) && (
            <ul className="contact-channels">
              {site?.support_email && (
                <li>
                  <small>E-mail</small>
                  <a href={`mailto:${site.support_email}`}>{site.support_email}</a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <small>WhatsApp</small>
                  <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
                    {site.support_whatsapp}
                  </a>
                </li>
              )}
            </ul>
          )}
        </section>
        <section className="contact-card" aria-label="Contact form">
          <ContactForm initialTopic={topic} plan={plan} />
        </section>
      </main>
      <Footer onDemo={() => window.location.assign(`${CONTACT_PATH}?topic=demo`)} />
    </div>
  );
}
