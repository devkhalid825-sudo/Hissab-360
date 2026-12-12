"use client";

import { useEffect, useState } from "react";

/**
 * Live data from the Hissab 360 backend (api.hisaab360.com).
 * Every value falls back to the static copy in content.json while loading
 * or when the API cannot be reached, so the page never renders empty.
 */
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL || "https://api.hisaab360.com"
).replace(/\/$/, "");

export const APP_URL = (
  process.env.NEXT_PUBLIC_APP_URL || "https://app.hisaab360.com"
).replace(/\/$/, "");
export const SIGN_IN_URL = process.env.NEXT_PUBLIC_SIGN_IN_URL || APP_URL;
export const SIGNUP_URL = process.env.NEXT_PUBLIC_SIGNUP_URL || APP_URL;
export const CONTACT_PATH = "/contact";

/** Stable links that the backend redirects to the newest installer. */
export const downloadUrl = (platform) =>
  `${API_URL}/api/v1/public/downloads/${platform}/latest`;

const REFRESH_MS = 60 * 1000;
const cache = new Map(); // path -> { at, data, promise }
const listeners = new Map(); // path -> Set<fn>

async function load(path) {
  const entry = cache.get(path) || {};
  if (entry.promise) return entry.promise;
  const promise = fetch(API_URL + path, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
    .then((json) => {
      const data = json?.data ?? null;
      cache.set(path, { at: Date.now(), data });
      listeners.get(path)?.forEach((fn) => fn(data));
      return data;
    })
    .catch(() => {
      cache.set(path, { ...entry, promise: null });
      return entry.data ?? null;
    });
  cache.set(path, { ...entry, promise });
  return promise;
}

/**
 * Subscribes a component to a public API path. Data refreshes every minute
 * and whenever the tab becomes visible again, so admin changes (new prices,
 * a new release) show up without a redeploy.
 */
export function usePublic(path) {
  const [data, setData] = useState(() => cache.get(path)?.data ?? null);
  useEffect(() => {
    let alive = true;
    const set = listeners.get(path) || new Set();
    const fn = (d) => alive && setData(d);
    set.add(fn);
    listeners.set(path, set);
    const fresh = cache.get(path);
    if (!fresh || Date.now() - (fresh.at || 0) > REFRESH_MS) load(path);
    else if (fresh.data) setData(fresh.data);
    const timer = setInterval(() => load(path), REFRESH_MS);
    const onVisible = () => {
      if (document.visibilityState === "visible") load(path);
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      alive = false;
      set.delete(fn);
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [path]);
  return data;
}

export const usePlans = () => usePublic("/api/v1/public/plans")?.plans ?? null;
export const useDownloads = () =>
  usePublic("/api/v1/public/downloads")?.downloads ?? null;
export const useSite = () => usePublic("/api/v1/public/site")?.site ?? null;
export const useBusinessTypes = () =>
  usePublic("/api/v1/business-types")?.types ?? null;

export const formatRs = (n) =>
  "Rs. " + Math.round(Number(n) || 0).toLocaleString("en-PK");

export const formatSize = (bytes) => {
  const mb = Number(bytes) / (1024 * 1024);
  return mb > 0 ? `${mb.toFixed(mb >= 100 ? 0 : 1)} MB` : "";
};

/** Opens the download chooser (rendered once in page.jsx). */
export function openDownloads() {
  window.dispatchEvent(new Event("h360:downloads"));
}
