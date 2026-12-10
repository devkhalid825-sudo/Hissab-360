import React, { useState } from "react";
import data from "../content.json";

const options = data.recommend.slice(3, 9);
const suggestions = [
  "Transactions",
  "Business reports",
  "Purchases",
  "Business reports",
  "Sales & billing",
  "Business reports",
];
export default function Recommendations() {
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);
  function toggle(label) {
    setResult(null);
    setSelected((current) =>
      current.includes(label)
        ? current.filter((x) => x !== label)
        : [...current, label],
    );
  }
  function submit(event) {
    event.preventDefault();
    setResult(
      selected.length
        ? [
            ...new Set(
              selected.map((label) => suggestions[options.indexOf(label)]),
            ),
          ]
        : [],
    );
  }
  return (
    <section id="recommendations" className="recommend">
      <h2>
        See recommendations
        <br />
        for your business.
      </h2>
      <form onSubmit={submit}>
        <input
          aria-label="Company website"
          placeholder="Company website"
          autoComplete="url"
          name="website"
          required
        />
        <fieldset>
          <legend>{data.recommend[2]}</legend>
          <div className="choices">
            {options.map((label) => (
              <button
                type="button"
                aria-pressed={selected.includes(label)}
                onClick={() => toggle(label)}
                key={label}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <button className="action dark">Get my recommendations</button>
        {result && (
          <div role="status" className="result">
            {result.length ? (
              <>
                Explore <a href="#work">{result.join(" · ")}</a> for your
                business.
              </>
            ) : (
              "Choose at least one activity to see recommendations."
            )}
          </div>
        )}
        <small className="privacy-note">
          Recommendations are based on the activities you select. Your website
          address stays in your browser.
        </small>
      </form>
    </section>
  );
}
