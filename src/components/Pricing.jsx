import React from "react";
import { Action, Artwork, Heading } from "./UI";
import data from "../content.json";
export default function Pricing({ onDemo }) {
  return (
    <section className="pricing wrap" id="pricing">
      <Heading
        tag="Pricing"
        title="Simple Plans for Every Business"
        description="Start free, upgrade anytime, and get the right features as you grow."
      />
      <div className="plans">
        {data.plans.map(
          ([badge, name, description, price, ...items], index) => (
            <article key={name} className={index === 1 ? "featured" : ""}>
              <div className="card-title">
                <span className="icon">
                  <Artwork name={name.toLowerCase()} />
                </span>
                <div>
                  <small className="plan-badge">{badge}</small>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
              </div>
              <strong>{price}</strong>
              <ul>
                {items.slice(0, -1).map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              {index === 0 ? (
                <Action
                  variant="white"
                  href={process.env.NEXT_PUBLIC_DOWNLOAD_URL}
                  disabled={!process.env.NEXT_PUBLIC_DOWNLOAD_URL}
                  title={
                    process.env.NEXT_PUBLIC_DOWNLOAD_URL
                      ? undefined
                      : "Download link pending"
                  }
                >
                  {items.at(-1)}
                </Action>
              ) : (
                <Action variant={index === 1 ? "" : "white"} onClick={onDemo}>
                  {items.at(-1)} →
                </Action>
              )}
            </article>
          ),
        )}
      </div>
    </section>
  );
}
