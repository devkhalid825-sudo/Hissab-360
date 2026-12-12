"use client";

import React, { useEffect, useRef } from "react";
import { Hero, ActivityStrip } from "../components/Hero";
import {
  Features,
  GrowingBusinesses,
  Inventory,
  BusinessNeeds,
} from "../components/ProductSections";
import Recommendations from "../components/Recommendations";
import SavingsCalculator from "../components/SavingsCalculator";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import DownloadDialog from "../components/DownloadDialog";
import { Artwork } from "../components/UI";
import { CONTACT_PATH } from "../lib/site";

export default function HomePage() {
  const dialog = useRef(null);
  // "Book a demo" buttons go to the contact form (or a booking page if set).
  function bookDemo() {
    window.location.assign(
      process.env.NEXT_PUBLIC_DEMO_URL || `${CONTACT_PATH}?topic=demo`,
    );
  }
  // "View demo" shows a real screenshot of the app.
  function showPreview() {
    dialog.current?.showModal();
  }
  useEffect(() => {
    if (window.location.hash === "#download") {
      window.dispatchEvent(new Event("h360:downloads"));
    }
  }, []);
  return (
    <>
      <a className="skip" href="#features">
        Skip to features
      </a>
      <main>
        <Hero onDemo={bookDemo} />
        <ActivityStrip />
        <Features />
        <GrowingBusinesses />
        <Recommendations />
        <Inventory onDemo={bookDemo} onPreview={showPreview} />
        <SavingsCalculator onDemo={bookDemo} />
        <BusinessNeeds onDemo={showPreview} />
        <Pricing />
        <FAQ />
      </main>
      <Footer onDemo={bookDemo} />
      <DownloadDialog />
      <dialog
        ref={dialog}
        aria-labelledby="demo-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="dialog-body">
          <header>
            <h2 id="demo-title">Hissab 360 product preview</h2>
            <form method="dialog">
              <button aria-label="Close preview">×</button>
            </form>
          </header>
          <Artwork
            src="/assets/screens/dashboard.webp"
            width="2824"
            height="1377"
            loading="lazy"
            alt="Hissab 360 sales dashboard"
          />
          <a href="#inventory" onClick={() => dialog.current.close()}>
            Explore inventory →
          </a>
        </div>
      </dialog>
    </>
  );
}
