import React from "react";
import { Action, Artwork, Heading } from "./UI";
import data from "../content.json";
import {
  CONTACT_PATH,
  SIGNUP_URL,
  formatRs,
  openDownloads,
  usePlans,
} from "../lib/site";

// The card design has room for this many feature lines per card.
const SLOTS = [4, 5, 4];
const ICONS = ["starter", "business", "enterprise"];

const period = (days) =>
  days === 30 || days === 31
    ? "/month"
    : days === 365
      ? "/year"
      : days > 0 && days < 3650
        ? ` / ${days} days`
        : "";

/**
 * Picks the three plans the design has room for: the entry (free or
 * cheapest) plan, the plan the admin marked "popular", and the top plan.
 */
function pickPlans(plans) {
  if (!plans?.length) return null;
  const sorted = [...plans].sort((a, b) => a.price - b.price);
  const first = sorted.find((p) => p.is_free) || sorted[0];
  const rest = sorted.filter((p) => p !== first);
  const popular =
    rest.find((p) => p.is_popular) || rest[Math.floor((rest.length - 1) / 2)];
  const top = [...rest].reverse().find((p) => p !== popular);
  return [first, popular, top].filter(Boolean);
}

function features(plan, previous, slots) {
  const keys = plan.features.map((f) => f.key);
  if (keys.includes("all")) {
    return [previous ? `Everything in ${previous.label}` : "All features"]
      .concat([
        !(plan.max_users > 0) || plan.max_users >= 100 ? "Unlimited users" : `Up to ${plan.max_users} users`,
        !(plan.max_products > 0) ? "Unlimited products" : `Up to ${plan.max_products.toLocaleString("en-PK")} products`,
        "Priority support",
      ])
      .slice(0, slots);
  }
  const prevKeys = new Set(previous?.features.map((f) => f.key) || []);
  const extra = plan.features.filter((f) => !prevKeys.has(f.key)).map((f) => f.label);
  const lines = previous ? [`Everything in ${previous.label}`, ...extra] : extra;
  if (lines.length <= slots) return lines;
  const shown = lines.slice(0, slots - 1);
  return [...shown, `+${lines.length - shown.length} more features`];
}

function toCards(plans) {
  const picked = pickPlans(plans);
  if (!picked) return null;
  return picked.map((p, i) => ({
    key: p.name,
    icon: ICONS[i],
    badge: p.is_free ? "Free" : p.is_popular ? "Most Popular" : i === 2 ? "Premium" : p.label,
    name: p.label,
    description: p.description || "",
    price: p.is_free ? "Rs. 0" : formatRs(p.price) + period(p.duration_days),
    items: features(p, i > 0 ? picked[i - 1] : null, SLOTS[i]),
    free: p.is_free,
    plan: p.name,
  }));
}

const fallback = data.plans.map(([badge, name, description, price, ...items], i) => ({
  key: name,
  icon: name.toLowerCase(),
  badge,
  name,
  description,
  price,
  items: items.slice(0, -1),
  cta: items.at(-1),
  free: i === 0,
  plan: name.toLowerCase(),
}));

export default function Pricing() {
  const cards = toCards(usePlans()) || fallback;
  const featured = Math.min(1, cards.length - 1);
  return (
    <section className="pricing wrap" id="pricing">
      <Heading
        tag="Pricing"
        title="Simple Plans for Every Business"
        description="Start free, upgrade anytime, and get the right features as you grow."
      />
      <div className="plans">
        {cards.map((card, index) => (
          <article key={card.key} className={index === featured ? "featured" : ""}>
            <div className="card-title">
              <span className="icon">
                <Artwork name={card.icon} />
              </span>
              <div>
                <small className="plan-badge">{card.badge}</small>
                <h3>{card.name}</h3>
                <p title={card.description}>{card.description}</p>
              </div>
            </div>
            <strong>{card.price}</strong>
            <ul>
              {card.items.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            {card.free ? (
              <Action variant="white" onClick={openDownloads}>
                {card.cta || "Download Free"}
              </Action>
            ) : card.cta?.includes("Demo") ? (
              <Action
                variant={index === featured ? "" : "white"}
                href={`${CONTACT_PATH}?topic=demo&plan=${encodeURIComponent(card.plan)}`}
              >
                {card.cta}
              </Action>
            ) : index === featured ? (
              <Action href={SIGNUP_URL}>Get Started</Action>
            ) : (
              <Action
                variant="white"
                href={`${CONTACT_PATH}?topic=sales&plan=${encodeURIComponent(card.plan)}`}
              >
                Talk to Sales
              </Action>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
