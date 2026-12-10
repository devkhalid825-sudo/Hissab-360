import React from "react";
import { Brand } from "./Hero";
import { Action } from "./UI";
import data from "../content.json";
const targets = {
  "About Us": "#home",
  Customers: "#customers",
  "Help Center": "#faq",
  "POS System": "#features",
  Inventory: "#inventory",
  Sales: "#work",
  Reporting: "#work",
  Overview: "#home",
  "Multi-Store": "#customers",
  Retail: "#customers",
  Wholesale: "#customers",
  "Small Business": "#customers",
  "Multi-Outlet": "#customers",
  FAQs: "#faq",
  Support: "#faq",
  Contact: "#contact",
};
export default function Footer({ onDemo }) {
  function start(e) {
    e.preventDefault();
    const url = process.env.NEXT_PUBLIC_SIGNUP_URL;
    if (url) window.location.assign(url);
    else onDemo();
  }
  return (
    <footer id="contact">
      <div className="footer-inner">
        <div className="footer-groups">
          {data.footerGroups.map(([title, ...links]) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>
                {links.map((t) => (
                  <li key={t}>
                    {targets[t] ? <a href={targets[t]}>{t}</a> : t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <div>
            <Brand />
            <p>A modern POS system built for real business needs.</p>
          </div>
          <div>
            <p>
              Terms of Service　 Privacy Policy　 Cookie Policy　 Manage
              Preferences
            </p>
            <p>© 2026 Hissab 360. All rights reserved.</p>
            <p>
              Hissab 360 is designed to simplify everyday business operations.
              <br />
              Manage sales, inventory, customers and reports from one place.
              <br />
              For product information and availability, contact our team.
            </p>
          </div>
          <div>
            <h3>Hissab 360</h3>
            <p>Connect with our team.</p>
            <a href="#features">Explore POS</a> ·{" "}
            <button className="text-btn" onClick={onDemo}>
              Book a demo
            </button>
            <p>LinkedIn　 X　 Facebook</p>
          </div>
        </div>
        <form className="signup" onSubmit={start}>
          <label htmlFor="signup">
            Simplify your everyday business with Hissab 360.
          </label>
          <div>
            <input
              type="email"
              required
              id="signup"
              placeholder="What's your work email?"
              autoComplete="email"
            />
            <button className="action">Get started for free</button>
          </div>
        </form>
      </div>
    </footer>
  );
}
