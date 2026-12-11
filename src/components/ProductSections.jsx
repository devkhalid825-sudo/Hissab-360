import React, { useEffect, useState } from "react";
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
const ICON_PATHS = {
  store: (
    <>
      <path d="M3 9l1.5-5h15L21 9" />
      <path d="M4 9v11h16V9" />
      <path d="M9 20v-6h6v6" />
      <path d="M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3" />
    </>
  ),
  heart: <path d="M12 20s-7-4.4-9-9.2C1.8 7.6 3.6 4.5 6.8 4.5c2 0 3.5 1.1 5.2 3 1.7-1.9 3.2-3 5.2-3 3.200 0 5 3.100 3.800 6.300C19 15.600 12 20 12 20z" />,
  receipt: (
    <>
      <path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  box: (
    <>
      <path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z" />
      <path d="M4 7.500l8 4.500 8-4.500M12 12v9" />
    </>
  ),
  cart: (
    <>
      <circle cx="9.500" cy="19.700" r="1.400" />
      <circle cx="18" cy="19.700" r="1.400" />
      <path d="M2.500 3h2.300l2.400 11.100a2 2 0 0 0 2 1.600h9.100a2 2 0 0 0 2-1.600L21.800 7H6" />
    </>
  ),
  bars: <path d="M6 20v-6M12 20V6M18 20v-10" />,
  people: (
    <>
      <circle cx="12" cy="8" r="3.500" />
      <path d="M5 20c0-3.900 3.100-6 7-6s7 2.100 7 6" />
    </>
  ),
  check: <path d="M5 12.500l4.500 4.500L19 7.500" />,
  utensils: (
    <>
      <path d="M6 3v7a2.500 2.500 0 0 0 5 0V3M8.500 3v18" />
      <path d="M17 21V3c-2.200 1.500-3.500 4-3.500 7 0 2 1 3.200 3.500 3.200" />
    </>
  ),
  pill: (
    <>
      <path d="M10.500 20.500a4.950 4.950 0 0 1-7-7l10-10a4.950 4.950 0 0 1 7 7z" />
      <path d="M8.500 8.500l7 7" />
    </>
  ),
};
function NetIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}
const OUTER_ITEMS = [
  { icon: "store", label: "Retail", tone: "yellow" },
  { icon: "heart", label: "+24", tone: "orange" },
  { icon: "receipt", label: "+36", tone: "plain" },
  { icon: "utensils", label: "Restaurant", tone: "yellow" },
  { icon: "bars", label: "+18", tone: "plain" },
  { icon: "box", label: "Wholesale", tone: "yellow" },
  { icon: "check", label: "Synced", tone: "green" },
  { icon: "people", label: "+12", tone: "plain" },
  { icon: "pill", label: "Pharmacy", tone: "yellow" },
];
const INNER_ITEMS = [
  { icon: "cart", tone: "yellow" },
  { icon: "bars", label: "+18", tone: "plain" },
  { icon: "people", tone: "yellow" },
  { icon: "check", tone: "green" },
  { icon: "box", tone: "yellow" },
  { icon: "receipt", tone: "plain" },
  { icon: "heart", tone: "orange" },
];
function NetChip({ item }) {
  const [shown, setShown] = useState(item);
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (item === shown) return;
    setOut(true);
    const swap = setTimeout(() => {
      setShown(item);
      setOut(false);
    }, 700);
    return () => clearTimeout(swap);
  }, [item, shown]);
  return (
    <span className={"net-chip " + shown.tone + (out ? " is-out" : "")}>
      <span className="net-chip-icon">
        <NetIcon name={shown.icon} />
      </span>
      {shown.label && <b>{shown.label}</b>}
    </span>
  );
}
function Orbit({ items, repeat, className, tick = 0 }) {
  const total = items.length * repeat;
  return (
    <div className={"net-orbit " + className}>
      <span className="net-ring" />
      {Array.from({ length: total }, (_, i) => {
        // each chip swaps its content every ~10s, staggered between neighbours
        const item = items[(i + Math.floor((tick + (i % 5)) / 5)) % items.length];
        const angle = (360 / total) * i;
        return (
          <span className="net-slot" key={i} style={{ "--a": angle + "deg" }}>
            <span className="net-arm">
              <span className="net-unrot">
                <span className="net-counter">
                  <NetChip item={item} />
                </span>
              </span>
            </span>
          </span>
        );
      })}
    </div>
  );
}
export function NetworkAnimation() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 2000);
    return () => clearInterval(id);
  }, []);
  return (
    <div
      className="network-art"
      role="img"
      aria-label="Hissab 360 connects retail, inventory, carts and customers"
    >
      <div className="net-stage">
        <Orbit items={OUTER_ITEMS} repeat={2} className="outer" tick={tick} />
        <Orbit items={INNER_ITEMS} repeat={2} className="inner" tick={tick} />
      </div>
      <span className="net-float net-badge">
        <span className="net-badge-dot">
          <NetIcon name="check" />
        </span>
        Inventory Updated
      </span>
      <span className="net-ripple" />
      <span className="net-ripple r2" />
      <span className="net-ripple r3" />
      <span className="net-logo">
        <Artwork name="logo" />
      </span>
    </div>
  );
}
export function GrowingBusinesses() {
  return (
    <section id="customers" className="growing wrap">
      <div className="network">
        <NetworkAnimation />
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
      <ul className="industries" aria-label="Industries">
        {[
          ["store", "Retail"],
          ["utensils", "Restaurant"],
          ["box", "Wholesale"],
          ["pill", "Pharmacy"],
        ].map(([icon, label]) => (
          <li key={label}>
            <NetIcon name={icon} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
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
