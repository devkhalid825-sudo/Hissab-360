import React, { useState } from "react";
import { Heading, Artwork } from "./UI";
import data from "../content.json";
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
                  {open === i ? "⌃" : "⌄"}
                </span>
              </button>
            </h3>
            <p id={"answer-" + i} hidden={open !== i}>
              {answers[i]}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
