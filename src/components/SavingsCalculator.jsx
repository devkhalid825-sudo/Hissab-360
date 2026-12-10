import React, { useState } from "react";
import { Heading, Action, Artwork } from "./UI";
const fields = [
  {
    label: "Monthly sales",
    value: 150000,
    max: 300000,
    step: 1000,
    currency: true,
  },
  { label: "Staff doing billing / stock work", value: 3, max: 15, step: 1 },
  {
    label: "Hours each spends on manual work per day",
    value: 2,
    max: 10,
    step: 0.25,
  },
  {
    label: "Average staff cost per hour",
    value: 250,
    max: 1000,
    step: 10,
    currency: true,
  },
];
const money = (n) => "Rs " + Math.round(n).toLocaleString("en-IN");
export default function SavingsCalculator({ onDemo }) {
  const [values, setValues] = useState(fields.map((field) => field.value));
  const [sales, staff, hours, rate] = values;
  const time = staff * hours * rate * 26 * 0.6;
  const stock = sales * 0.015;
  return (
    <section id="calculator" className="savings wrap">
      <Heading
        tag="Cost Savings Calculator"
        title="How much is manual billing costing you?"
        description="Adjust a few details about your business and see how much you could save with our POS."
      />
      <div className="calc-grid">
        <div className="controls">
          {fields.map((field, i) => (
            <label key={field.label}>
              <span className="input-label">
                <Artwork name={"calculator-" + (i + 1)} />
                {field.label}
              </span>
              <output>{field.currency ? money(values[i]) : values[i]}</output>
              <input
                type="range"
                style={{ "--value": (values[i] / field.max) * 100 + "%" }}
                min="0"
                max={field.max}
                step={field.step}
                value={values[i]}
                onChange={(e) =>
                  setValues(
                    values.map((v, j) =>
                      j === i ? Number(e.target.value) : v,
                    ),
                  )
                }
              />
            </label>
          ))}
        </div>
        <div className="summary">
          <small>YOU COULD SAVE AROUND</small>
          <div className="total">
            {money(time + stock)} <small>/month</small>
          </div>
          <div className="breakdown">
            <div>
              <Artwork name="time-saved" />
              <b>{money(time)}</b>
              <span>Staff time saved</span>
            </div>
            <div>
              <Artwork name="stock-saved" />
              <b>{money(stock)}</b>
              <span>Potential stock loss reduction</span>
            </div>
          </div>
          <p>Based on 26 working days per month.</p>
          <Action onClick={onDemo}>Explore your savings — Book a demo</Action>
          <small>
            Illustrative estimate: assumes 60% less manual work and stock loss
            savings equal to 1.5% of monthly sales.
          </small>
        </div>
      </div>
    </section>
  );
}
