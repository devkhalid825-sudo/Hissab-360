import React, { useState } from "react";
import { Heading, Artwork } from "./UI";
import data from "../content.json";
import { usePlans, useSite } from "../lib/site";
const questions = [data.faq[3], ...data.faq.slice(5)];
const answers = [
  data.faq[4],
  "The POS is designed for retail stores, restaurants, wholesalers and pharmacies.",
  "Confirm device and printer compatibility with the team when booking a demo.",
  "Yes. The Business plan includes support for multiple locations and companies.",
  "The Business plan offers role-based staff access. Ask the team about the security requirements for your business.",
  "Explore the free Starter plan or book a demo to see the product.",
];
export default function FAQ() {
  const [open, setOpen] = useState(0);
  // The trial answer follows the plans and trial length set by the admin.
  const plans = usePlans();
  const site = useSite();
  const free = plans?.find((p) => p.is_free);
  const days = site?.trial_days || free?.duration_days;
  const shown = [...answers];
  if (free) {
    shown[5] = `Yes. Start with the free ${free.label} plan${
      days && days < 3650 ? ` for ${days} days` : ""
    }, download the app, or book a demo to see the product.`;
  }
  return (
    <section className="faq" id="faq">
      <Heading
        tag="FAQs"
        title="Frequently Asked Questions"
        description={data.faq[2]}
      />
      <div className="accordion">
        {questions.map((q, i) => (
          <article key={q}>
            <h3>
              <button
                aria-expanded={open === i}
                aria-controls={"answer-" + i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                <Artwork className="help" name="help" />
                {q}
                <span className="chevron" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 9l6 6 6-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
            </h3>
            <p id={"answer-" + i} hidden={open !== i}>
              {shown[i]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
