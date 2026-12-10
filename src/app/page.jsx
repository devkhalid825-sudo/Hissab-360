"use client";

import React, { useRef } from "react";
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
import { Artwork } from "../components/UI";

export default function HomePage() {
  const dialog = useRef(null);
  function showDemo() {
    if (process.env.NEXT_PUBLIC_DEMO_URL)
      window.location.assign(process.env.NEXT_PUBLIC_DEMO_URL);
    else dialog.current?.showModal();
  }
  return (
    <>
      <a className="skip" href="#features">
        Skip to features
      </a>
      <main>
        <Hero onDemo={showDemo} />
        <ActivityStrip />
        <Features />
        <GrowingBusinesses />
        <Recommendations />
        <Inventory />
        <SavingsCalculator onDemo={showDemo} />
        <BusinessNeeds onDemo={showDemo} />
        <Pricing onDemo={showDemo} />
        <FAQ />
      </main>
      <Footer onDemo={showDemo} />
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
          <Artwork name="dashboard" alt="Hissab 360 sales dashboard" />
          <a href="#inventory" onClick={() => dialog.current.close()}>
            Explore inventory →
          </a>
        </div>
      </dialog>
    </>
  );
}
