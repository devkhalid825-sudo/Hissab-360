import React from "react";
import { Artwork, Action, Heading } from "./UI";
import data from "../content.json";

export function Features() {
  return (
    <section className="features wrap" id="features">
      <Heading title="Everything you need All in one place." />
      <div className="feature-grid">
        {data.features.map(({ icon, lines }, i) => (
          <a
            className="feature-card"
            key={icon}
            href={["#work", "#inventory", "#calculator", "#customers"][i]}
          >
            <span className="icon">
              <Artwork name={icon} />
            </span>
            <h3>{lines[0]}</h3>
            <p>
              {lines.slice(1).map((line) => (
                <span key={line}>{line} </span>
              ))}
            </p>
            <span className="arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
export function GrowingBusinesses() {
  return (
    <section id="customers" className="growing wrap">
      <div className="network">
        <Artwork
          name="business-network"
          loading="lazy"
          alt="Hissab 360 connects retail, inventory, carts and customers"
        />
        <dl className="metrics">
          {[
            ["10+", "Business Types"],
            ["50+", "Core Features"],
            ["1", "Simple System"],
          ].map(([n, t]) => (
            <div key={t}>
              <dt>{n}</dt>
              <dd>{t}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Heading
        title="A POS Built for Growing Businesses"
        description="Manage sales, inventory, customers, and reports — all in one place."
      />
      <Artwork
        className="industries"
        name="industries"
        alt="Retail, Restaurant, Wholesale and Pharmacy"
      />
    </section>
  );
}
export function Inventory() {
  return (
    <section className="inventory wrap" id="inventory">
      <Heading
        title="Every product. Every outlet. In view."
        description="Track stock, spot low quantities and manage transfers from one organised workspace."
      />
      <Artwork
        className="inventory-window"
        name="inventory"
        loading="lazy"
        alt="Inventory overview showing products, outlets, low stock alerts and transfers"
      />
      <div className="inventory-notes">
        {data.inventoryNotes.map(({ icon, lines }) => (
          <article key={icon}>
            <span className="icon">
              <Artwork name={icon} />
            </span>
            <div>
              <h3>{lines[0]}</h3>
              <p>{lines[1]}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function BusinessNeeds({ onDemo }) {
  const rows = [data.work.slice(0, 4), data.work.slice(4, 8)];
  return (
    <section className="needs" id="work">
      <div className="needs-header">
        <p className="eyebrow">Designed around real business needs</p>
        <Heading title="Built for the way you work." />
        <Action variant="white" onClick={onDemo}>
          View demo
        </Action>
      </div>
      <div className="needs-marquee">
        {rows.map((rowItems, rowIndex) => (
          <div className="needs-row" key={rowIndex}>
            <div className="needs-track">
              {[0, 1].map((half) => (
                <div
                  className="needs-group"
                  key={half}
                  aria-hidden={half === 1 ? "true" : undefined}
                >
                  {[0, 1].map((repeat) =>
                    rowItems.map(({ icon, lines }) => (
                      <article
                        className="needs-card"
                        key={`${half}-${repeat}-${icon}`}
                        aria-hidden={
                          half === 0 && repeat === 1 ? "true" : undefined
                        }
                      >
                        <div className="needs-card-head">
                          <span className="needs-card-icon">
                            <Artwork name={icon} />
                          </span>
                          <div className="needs-card-meta">
                            <h3>{lines[0]}</h3>
                            <small>{lines[1]}</small>
                          </div>
                        </div>
                        <p className="needs-card-body">
                          {lines.slice(2).map((line) => (
                            <span key={line}>{line} </span>
                          ))}
                        </p>
                      </article>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
