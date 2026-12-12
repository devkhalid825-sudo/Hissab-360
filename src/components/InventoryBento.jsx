"use client";

import React from "react";
import { Artwork } from "./UI";

function CornerArrow({ label, href, onClick }) {
  const icon = (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="inv-corner-svg"
    >
      <path
        d="M5 11L11 5M6 5h5v5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  if (onClick) {
    return (
      <button
        type="button"
        className="inv-corner-btn"
        aria-label={label}
        onClick={onClick}
      >
        {icon}
      </button>
    );
  }

  return (
    <a className="inv-corner-btn" href={href} aria-label={label}>
      {icon}
    </a>
  );
}

const MODULE_TILES = [
  { id: "tax", label: "FBR", tone: "blue", faded: true },
  { id: "wa", label: "WhatsApp", tone: "green", faded: false },
  { id: "scan", label: "Barcode", tone: "slate", faded: false },
  { id: "cloud", label: "Cloud", tone: "sky", faded: true },
  { id: "print", label: "Print", tone: "amber", faded: false },
  { id: "brand", label: "Hissab 360", tone: "brand", faded: false },
  { id: "branch", label: "Outlets", tone: "indigo", faded: false },
  { id: "chart", label: "Reports", tone: "violet", faded: true },
  { id: "offline", label: "Offline", tone: "teal", faded: false },
  { id: "alert", label: "Alerts", tone: "rose", faded: false },
  { id: "ledger", label: "Ledger", tone: "emerald", faded: true },
  { id: "sms", label: "SMS", tone: "orange", faded: true },
];

function TileIcon({ id }) {
  switch (id) {
    case "brand":
      return <Artwork name="logo" className="inv-tile-logo" />;
    case "wa":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case "tax":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
          <path d="M9.5 12l1.8 1.8L15 10" />
        </svg>
      );
    case "scan":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2" />
          <path d="M8 8v8M12 8v8M16 8v8" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.5 19H9a5 5 0 0 1-.7-9.95A6 6 0 0 1 19.8 10.5 3.5 3.5 0 0 1 17.5 19z" />
        </svg>
      );
    case "print":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9V4h12v5" />
          <rect x="4" y="9" width="16" height="8" rx="2" />
          <path d="M7 14h10v6H7z" />
        </svg>
      );
    case "branch":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l1.5-5h15L21 9" />
          <path d="M4 9v11h16V9" />
          <path d="M9 20v-6h6v6" />
        </svg>
      );
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 19v-6M12 19V6M18 19v-9" />
        </svg>
      );
    case "offline":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z" />
        </svg>
      );
    case "alert":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8a6 6 0 1 0-12 0c0 7-3 8.5-3 8.5h18S18 15 18 8" />
          <path d="M10.3 20a2 2 0 0 0 3.4 0" />
        </svg>
      );
    case "ledger":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <path d="M9 8h6M9 12h6M9 16h4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
  }
}

export default function InventoryBento({ onDemo, onPreview }) {
  return (
    <section className="inv-bento-section" id="inventory">
      <div className="inv-bento-inner">
        <header className="inv-bento-header">
          <h2 className="inv-bento-heading">
            <span className="inv-heading-primary">
              Every product. Every outlet. In view.
            </span>
            <span className="inv-heading-secondary">
              One workspace for every workflow, working 24/7.
            </span>
          </h2>
          <div className="inv-bento-actions">
            {onDemo ? (
              <button
                type="button"
                className="inv-btn inv-btn-primary"
                onClick={onDemo}
              >
                Book a demo
              </button>
            ) : (
              <a className="inv-btn inv-btn-primary" href="/contact?topic=demo">
                Book a demo
              </a>
            )}
            {onPreview ? (
              <button
                type="button"
                className="inv-btn inv-btn-secondary"
                onClick={onPreview}
              >
                View demo
              </button>
            ) : (
              <a className="inv-btn inv-btn-secondary" href="#work">
                Explore features
              </a>
            )}
          </div>
        </header>

        <div className="inv-bento-grid">
          {/* Card 1: Top-Left (Wide) */}
          <article className="inv-card inv-card-wide inv-card-pos">
            <div className="inv-card-arcs" aria-hidden="true">
              <svg viewBox="0 0 420 340" fill="none" preserveAspectRatio="none">
                <circle
                  cx="350"
                  cy="240"
                  r="175"
                  stroke="#d5d5d0"
                  strokeWidth="1.2"
                  strokeDasharray="2 7"
                />
                <circle
                  cx="350"
                  cy="240"
                  r="205"
                  stroke="#dcdcd7"
                  strokeWidth="1.2"
                  strokeDasharray="2 7"
                />
                <circle
                  cx="350"
                  cy="240"
                  r="235"
                  stroke="#e2e2dd"
                  strokeWidth="1.2"
                  strokeDasharray="2 7"
                />
              </svg>
            </div>

            <div className="inv-card-head">
              <h3>
                <strong>POS &amp; Stock</strong> that update themselves
              </h3>
              <CornerArrow
                label="Preview POS and stock dashboard"
                onClick={onPreview}
                href="#work"
              />
            </div>

            <div className="inv-pos-visual" aria-hidden="true">
              <div className="inv-toast-bubble">
                <div className="inv-toast-row">
                  <span className="inv-toast-badge yellow">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 2.5h8v11l-2-1.3-2 1.3-2-1.3-2 1.3z" />
                      <path d="M6.2 6h3.6M6.2 8.5h2.4" />
                    </svg>
                  </span>
                  <span>
                    <b>Rs. 4,850</b> billed at Main Branch,{" "}
                    <span className="inv-muted">&ldquo;Counter #1&rdquo;</span>.
                  </span>
                </div>
                <div className="inv-toast-row">
                  <span className="inv-toast-badge green">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 2.2l5 2.7v6.2L8 13.8l-5-2.7V4.9z" />
                      <path d="M3 4.9L8 7.6l5-2.7M8 7.6v6.2" />
                    </svg>
                  </span>
                  <span>
                    Stock auto-deducted for 4 items... no manual action!
                  </span>
                </div>
                <div className="inv-toast-row">
                  <span className="inv-toast-badge slate">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3.5 8.2l3 3 6-6.2" />
                    </svg>
                  </span>
                  <span>
                    Ledger synced to{" "}
                    <span className="inv-muted">&ldquo;Daily Sales&rdquo;</span>
                  </span>
                </div>
              </div>

              <div className="inv-dark-card">
                <svg
                  className="inv-dark-card-lines"
                  viewBox="0 0 360 180"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <circle cx="80" cy="185" r="78" stroke="rgba(255,255,255,0.08)" />
                  <circle cx="80" cy="185" r="98" stroke="rgba(255,255,255,0.07)" />
                  <circle cx="80" cy="185" r="118" stroke="rgba(255,255,255,0.06)" />
                  <circle cx="80" cy="185" r="138" stroke="rgba(255,255,255,0.05)" />
                  <circle cx="80" cy="185" r="158" stroke="rgba(255,255,255,0.04)" />
                  <circle cx="80" cy="185" r="178" stroke="rgba(255,255,255,0.03)" />
                </svg>

                <div className="inv-dark-card-top">
                  <span className="inv-dark-brand">
                    <Artwork name="logo" className="inv-dark-logo" />
                    <span>Hissab 360</span>
                  </span>
                  <span className="inv-dark-meta">
                    <strong>POS LIVE</strong>
                    <small>Multi-Outlet Edition</small>
                  </span>
                </div>

                <div className="inv-dark-card-bottom">
                  <div className="inv-dark-stat">
                    <span className="inv-live-dot" />
                    <span>14 items synced</span>
                  </div>
                  <div className="inv-chip" />
                </div>
              </div>
            </div>
          </article>

          {/* Card 2: Top-Right (Wide) */}
          <article className="inv-card inv-card-wide inv-card-window-wrap">
            <div className="inv-card-head">
              <h3>
                <strong>Stock overview</strong> without chasing spreadsheets
              </h3>
              <CornerArrow
                label="Preview live inventory workspace"
                onClick={onPreview}
                href="#work"
              />
            </div>

            <div className="inv-app-window" aria-hidden="true">
              <div className="inv-win-bar">
                <div className="inv-win-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="inv-win-title">Hissab 360 · Products</span>
              </div>

              <div className="inv-win-body">
                <aside className="inv-win-rail">
                  <span className="inv-rail-dot" />
                  <span className="inv-rail-dot" />
                  <span className="inv-rail-dot active" />
                  <span className="inv-rail-dot" />
                  <span className="inv-rail-dot" />
                </aside>

                <div className="inv-win-slip">
                  <span className="inv-slip-line short" />
                  <span className="inv-slip-line" />
                  <span className="inv-slip-line" />
                  <span className="inv-slip-divider" />
                  <span className="inv-slip-line short" />
                  <span className="inv-slip-line" />
                </div>

                <div className="inv-win-main">
                  <div className="inv-win-main-head">
                    <strong>Inventory #OUT-01</strong>
                    <span className="inv-win-pill">14 items</span>
                  </div>
                  <p className="inv-win-label">Line items</p>

                  <div className="inv-line-item">
                    <span className="inv-line-num">01</span>
                    <div className="inv-line-content">
                      <div className="inv-line-inputs">
                        <span className="inv-field-box">Atta 10kg</span>
                        <span className="inv-field-box inv-price">Rs 1,320</span>
                      </div>
                      <div className="inv-line-tags">
                        <span className="inv-tag-cell">
                          <small>Stock</small>
                          <b>14 pcs</b>
                        </span>
                        <span className="inv-tag-cell">
                          <small>Outlet</small>
                          <b>Main Store</b>
                        </span>
                        <span className="inv-tag-cell">
                          <small>Status</small>
                          <b className="ok">In Stock</b>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="inv-line-item">
                    <span className="inv-line-num">02</span>
                    <div className="inv-line-content">
                      <div className="inv-line-inputs">
                        <span className="inv-field-box">Basmati Rice 5kg</span>
                        <span className="inv-field-box inv-price">Rs 1,890</span>
                      </div>
                      <div className="inv-line-tags">
                        <span className="inv-tag-cell">
                          <small>Stock</small>
                          <b>30 pcs</b>
                        </span>
                        <span className="inv-tag-cell">
                          <small>Outlet</small>
                          <b>Main Store</b>
                        </span>
                        <span className="inv-tag-cell">
                          <small>Status</small>
                          <b className="ok">In Stock</b>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="inv-line-item inv-line-item-fade">
                    <span className="inv-line-num">03</span>
                    <div className="inv-line-content">
                      <div className="inv-line-inputs">
                        <span className="inv-field-box">Biscuits Family Pack</span>
                        <span className="inv-field-box inv-price">Rs 220</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 3: Bottom-Left */}
          <article className="inv-card inv-card-sm inv-card-dotted">
            <div className="inv-card-head">
              <h3>
                <strong>Low-stock visibility</strong> eliminates stockout
                madness
              </h3>
              <CornerArrow
                label="See low-stock visibility"
                onClick={onPreview}
                href="#work"
              />
            </div>

            <div className="inv-mini-window" aria-hidden="true">
              <div className="inv-win-bar">
                <div className="inv-win-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="inv-mini-badge warn">6 low stock</span>
              </div>

              <div className="inv-mini-list">
                <div className="inv-mini-row">
                  <div className="inv-mini-meta">
                    <strong>Biscuits Family Pack</strong>
                    <small>6 pcs left · alert at 10</small>
                  </div>
                  <span className="inv-status-pill warn">
                    <span className="inv-pill-dot" />
                    Low Stock
                  </span>
                </div>
                <div className="inv-mini-row">
                  <div className="inv-mini-meta">
                    <strong>Butter 200g</strong>
                    <small>3 pcs left · alert at 10</small>
                  </div>
                  <span className="inv-status-pill crit">
                    <span className="inv-pill-dot" />
                    Reorder
                  </span>
                </div>
                <div className="inv-mini-row">
                  <div className="inv-mini-meta">
                    <strong>Cola 1.5L</strong>
                    <small>48 pcs · healthy</small>
                  </div>
                  <span className="inv-status-pill ok">
                    <span className="inv-pill-dot" />
                    In Stock
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* Card 4: Bottom-Center */}
          <article className="inv-card inv-card-sm inv-card-dotted">
            <div className="inv-card-head">
              <h3>
                <strong>Stock transfers</strong> that move stock across outlets
              </h3>
              <CornerArrow
                label="Explore stock transfers"
                href="#work"
              />
            </div>

            <div className="inv-mini-window" aria-hidden="true">
              <div className="inv-win-bar">
                <div className="inv-win-dots">
                  <span />
                  <span />
                  <span />
                </div>
                <span className="inv-mini-badge ok">Synced</span>
              </div>

              <div className="inv-transfer-box">
                <div className="inv-transfer-route">
                  <span className="inv-branch-pill">Warehouse</span>
                  <span className="inv-route-arrow">→</span>
                  <span className="inv-branch-pill active">Main Outlet</span>
                </div>

                <div className="inv-mini-list compact">
                  <div className="inv-mini-row">
                    <div className="inv-mini-meta">
                      <strong>Cola 1.5L</strong>
                      <small>Transfer #TR-204</small>
                    </div>
                    <span className="inv-qty-pill">+40 pcs</span>
                  </div>
                  <div className="inv-mini-row">
                    <div className="inv-mini-meta">
                      <strong>Atta 10kg</strong>
                      <small>Transfer #TR-205</small>
                    </div>
                    <span className="inv-qty-pill">+25 pcs</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 5: Bottom-Right */}
          <article className="inv-card inv-card-sm inv-card-integrations">
            <div className="inv-card-head">
              <h3>
                <strong>50+ POS tools</strong> built for the workflow you run
              </h3>
              <CornerArrow
                label="Explore all Hissab 360 tools"
                href="#work"
              />
            </div>

            <div className="inv-tiles-stage" aria-hidden="true">
              <div className="inv-tiles-grid">
                {MODULE_TILES.map((tile) => (
                  <div
                    key={tile.id}
                    className={
                      "inv-tile tone-" +
                      tile.tone +
                      (tile.faded ? " is-faded" : "")
                    }
                    title={tile.label}
                  >
                    <TileIcon id={tile.id} />
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
