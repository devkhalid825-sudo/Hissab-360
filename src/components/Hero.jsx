import React, { useEffect, useRef, useState } from "react";
import { Action, Artwork } from "./UI";
import DotGridCanvas from "./DotGridCanvas";
import data from "../content.json";

export function Brand({ onClick }) {
  return (
    <a className="brand" href="#home" onClick={onClick}>
      <Artwork name="logo" />
      Hissab 360
    </a>
  );
}
export function Hero({ onDemo }) {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    const mobile = window.matchMedia("(max-width: 760px)");
    function closeOnResize() {
      if (!mobile.matches) setOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", handleEscape);
    mobile.addEventListener("change", closeOnResize);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", handleEscape);
      mobile.removeEventListener("change", closeOnResize);
    };
  }, [open]);
  const links = [
    ["Products", "#features"],
    ["Customers", "#customers"],
    ["Pricing", "#pricing"],
    ["Resources", "#faq"],
  ];
  return (
    <section id="home" className="hero">
      <DotGridCanvas />
      <header className="topbar" ref={header}>
        <div className="nav-wrap">
          <Brand onClick={() => setOpen(false)} />
          <button
            className="menu-toggle"
            ref={toggle}
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
          <nav aria-label="Main navigation" id="navigation" className={open ? "open" : ""}>
            {links.map(([text, href]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {text}
              </a>
            ))}
            {process.env.NEXT_PUBLIC_SIGN_IN_URL ? (
              <a href={process.env.NEXT_PUBLIC_SIGN_IN_URL}>Sign up</a>
            ) : (
              <span aria-disabled="true" title="Sign-up URL has not been configured">Sign up</span>
            )}
            <Action
              onClick={() => {
                setOpen(false);
                if (open) toggle.current?.focus();
                onDemo();
              }}
            >
              Let&apos;s Talk
            </Action>
          </nav>
        </div>
      </header>
      <div className="hero-copy">
        <h1>Simplify Your Business. Grow With Confidence.</h1>
        <p>
          A modern POS to manage sales, inventory, purchases, customers, and
          reports - all in one place.
        </p>
        <div className="actions">
          <Action onClick={onDemo}>Book a Demo</Action>
          <Action variant="white" href="#features">
            Explore Features
          </Action>
        </div>
      </div>
      <div className="hero-preview">
        <Artwork
          className="desktop-board"
          name="dashboard"
          alt="Sales dashboard with weekly revenue, recent sales and top-selling products"
        />
      </div>
    </section>
  );
}
export function ActivityStrip() {
  const [lead, ...items] = data.motion;
  return (
    <aside className="activity" aria-label="Business activity">
      <div className="activity-inner">
        <span className="activity-lead">
          <svg
            className="activity-pulse"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10.25" stroke="#e2e2e2" strokeWidth="1.4" />
            <path
              d="M3.5 12h4l2.2-5 4.1 10 2.2-5h4.5"
              stroke="#181818"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {lead}
        </span>
        <div className="activity-marquee">
          <div className="activity-track">
            {[0, 1].map((half) => (
              <div
                className="activity-group"
                key={half}
                aria-hidden={half === 1 ? "true" : undefined}
              >
                {[0, 1].map((repeat) =>
                  items.map((label) => (
                    <span
                      className="activity-item"
                      key={`${half}-${repeat}-${label}`}
                      aria-hidden={half === 0 && repeat === 1 ? "true" : undefined}
                    >
                      {label}
                    </span>
                  ))
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
