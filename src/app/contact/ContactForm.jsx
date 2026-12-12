"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Action } from "../../components/UI";
import { API_URL } from "../../lib/site";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
const TOPICS = [
  ["general", "General question"],
  ["demo", "Book a demo"],
  ["sales", "Pricing & plans"],
  ["support", "Support"],
  ["partnership", "Partnership / reseller"],
];

const empty = { name: "", email: "", phone: "", business_name: "", topic: "general", message: "", website: "" };

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Please enter a valid e-mail address.";
  if (v.phone && !/^[+()\d\s-]{7,30}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (v.message.trim().length < 10) e.message = "Please write at least 10 characters.";
  return e;
}

/**
 * Contact form. Protected by Cloudflare Turnstile (verified again on the
 * server), a hidden honeypot field, client + server validation and
 * server-side rate limits. Messages go to api.hisaab360.com, are stored for
 * the admin panel and e-mailed to the support inbox.
 */
export default function ContactForm({ initialTopic, plan }) {
  const [values, setValues] = useState(() => ({
    ...empty,
    topic: TOPICS.some(([k]) => k === initialTopic) ? initialTopic : "general",
    message: plan ? `I'm interested in the ${plan} plan.\n\n` : "",
  }));
  const [errors, setErrors] = useState({});
  const [state, setState] = useState({ kind: "idle", text: "" });
  const [token, setToken] = useState("");
  const widget = useRef(null);
  const widgetId = useRef(null);

  const renderWidget = useCallback(() => {
    if (!SITE_KEY || !window.turnstile || !widget.current || widgetId.current !== null) return;
    widgetId.current = window.turnstile.render(widget.current, {
      sitekey: SITE_KEY,
      action: "contact",
      theme: "light",
      callback: (t) => setToken(t),
      "expired-callback": () => setToken(""),
      "error-callback": () => setToken(""),
    });
  }, []);

  useEffect(() => {
    renderWidget();
    return () => {
      if (widgetId.current !== null && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [renderWidget]);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  async function submit(e) {
    e.preventDefault();
    if (state.kind === "sending") return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      setState({ kind: "idle", text: "" });
      return;
    }
    if (SITE_KEY && !token) {
      setState({ kind: "err", text: "Please complete the security check." });
      return;
    }
    setState({ kind: "sending", text: "" });
    try {
      const res = await fetch(`${API_URL}/api/v1/public/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, turnstile_token: token }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        const fieldErrors = {};
        (json.errors || []).forEach(({ field, message }) => (fieldErrors[field] = message));
        setErrors(fieldErrors);
        throw new Error(json.message || "Could not send your message.");
      }
      setValues({ ...empty, topic: values.topic });
      setState({ kind: "ok", text: json.message || "Thanks! Our team will contact you shortly." });
    } catch (err) {
      setState({ kind: "err", text: err.message || "Could not send your message. Please try again." });
    } finally {
      // A Turnstile token can be used only once.
      setToken("");
      if (widgetId.current !== null && window.turnstile) window.turnstile.reset(widgetId.current);
    }
  }

  const err = (k) => errors[k] && <span className="field-error" id={`${k}-error`}>{errors[k]}</span>;
  const aria = (k) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-error` } : {});

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      {SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={renderWidget}
        />
      )}
      <div className="row">
        <label>
          Full name
          <input value={values.name} onChange={set("name")} autoComplete="name" maxLength={100} required {...aria("name")} />
          {err("name")}
        </label>
        <label>
          Work e-mail
          <input type="email" value={values.email} onChange={set("email")} autoComplete="email" maxLength={150} required {...aria("email")} />
          {err("email")}
        </label>
      </div>
      <div className="row">
        <label>
          Phone (optional)
          <input type="tel" value={values.phone} onChange={set("phone")} autoComplete="tel" maxLength={30} {...aria("phone")} />
          {err("phone")}
        </label>
        <label>
          Business name (optional)
          <input value={values.business_name} onChange={set("business_name")} autoComplete="organization" maxLength={150} />
        </label>
      </div>
      <label>
        How can we help?
        <select value={values.topic} onChange={set("topic")}>
          {TOPICS.map(([k, label]) => (
            <option key={k} value={k}>{label}</option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea value={values.message} onChange={set("message")} maxLength={2000} required {...aria("message")} />
        {err("message")}
      </label>
      {/* Honeypot: hidden from people, filled by bots. */}
      <div className="hp" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
        </label>
      </div>
      {SITE_KEY && <div ref={widget} className="turnstile" />}
      {state.kind === "ok" && <p className="contact-status ok" role="status">{state.text}</p>}
      {state.kind === "err" && <p className="contact-status err" role="alert">{state.text}</p>}
      <Action type="submit" disabled={state.kind === "sending"}>
        {state.kind === "sending" ? "Sending…" : "Send message"}
      </Action>
      <p className="contact-legal">
        We use your details only to reply to this message. This form is protected by Cloudflare Turnstile.
      </p>
    </form>
  );
}
