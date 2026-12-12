import React from "react";
import { Brand } from "./Hero";
import data from "../content.json";
import { CONTACT_PATH, SIGNUP_URL, openDownloads, useSite } from "../lib/site";

const targets = {
  "About Us": "/#home",
  Customers: "/#customers",
  "Help Center": "/#faq",
  "Product Updates": "/#download",
  "POS System": "/#features",
  Inventory: "/#inventory",
  Sales: "/#work",
  Reporting: "/#work",
  "Mobile App": "/#download",
  Overview: "/#home",
  "Multi-Store": "/#customers",
  Retail: "/#customers",
  Wholesale: "/#customers",
  "Small Business": "/#customers",
  "Multi-Outlet": "/#customers",
  FAQs: "/#faq",
  Support: `${CONTACT_PATH}?topic=support`,
  Contact: CONTACT_PATH,
  "Reseller Program": `${CONTACT_PATH}?topic=partnership`,
  "Technology Partners": `${CONTACT_PATH}?topic=partnership`,
  "Solution Partners": `${CONTACT_PATH}?topic=partnership`,
};

export default function Footer({ onDemo }) {
  const site = useSite();
  function start(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    const url = new URL(SIGNUP_URL);
    if (email) url.searchParams.set("email", String(email));
    window.location.assign(url.toString());
  }
  function onLink(e, href) {
    // Download links open the chooser when it is on this page.
    if (href === "/#download" && window.location.pathname === "/") {
      e.preventDefault();
      openDownloads();
    }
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
                    {targets[t] ? (
                      <a href={targets[t]} onClick={(e) => onLink(e, targets[t])}>
                        {t}
                      </a>
                    ) : (
                      t
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <div>
            <Brand href="/#home" />
            <p>A modern POS system built for real business needs.</p>
          </div>
          <div>
            <p>
              Terms of Service　 Privacy Policy　 Cookie Policy　 Manage
              Preferences
            </p>
            <p>© {new Date().getFullYear()} Hissab 360. All rights reserved.</p>
            <p>
              Hissab 360 is designed to simplify everyday business operations.
              <br />
              Manage sales, inventory, customers and reports from one place.
              <br />
              For product information and availability,{" "}
              {site?.support_email ? (
                <a href={`mailto:${site.support_email}`}>{site.support_email}</a>
              ) : (
                <a href={CONTACT_PATH}>contact our team</a>
              )}
              .
            </p>
          </div>
          <div>
            <h3>Hissab 360</h3>
            <p>Connect with our team.</p>
            <a href="/#features">Explore POS</a> ·{" "}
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
              name="email"
              maxLength={150}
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
