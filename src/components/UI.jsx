import React from "react";

export function Artwork({ name, src, alt = "", ...props }) {
  return (
    <img
      src={src || "/assets/" + name + ".svg"}
      alt={alt}
      {...props}
    />
  );
}
export function Action({ children, href, variant = "", ...props }) {
  const className = "action " + variant;
  return href ? (
    <a className={className} href={href} {...props}>
      {children}
    </a>
  ) : (
    <button className={className} type="button" {...props}>
      {children}
    </button>
  );
}
export function Heading({ title, description, tag }) {
  return (
    <header className="section-heading">
      {tag && (
        <span className="tag">
          <Artwork
            name={
              {
                Pricing: "pricing-badge",
                FAQs: "faq-icon",
                "Cost Savings Calculator": "calculator-badge",
              }[tag]
            }
          />
          {tag}
        </span>
      )}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </header>
  );
}
