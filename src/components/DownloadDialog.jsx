"use client";

import React, { useEffect, useRef, useState } from "react";
import { Action } from "./UI";
import { downloadUrl, formatSize, useDownloads } from "../lib/site";

const PLATFORMS = [
  ["windows", "Windows", "Windows 10 or later · 64-bit installer"],
  ["android", "Android", "Android 8.0 or later · APK"],
];

/**
 * Download chooser for the Windows and Android apps. The buttons point at
 * the backend's /downloads/:platform/latest redirect, so a visitor always
 * gets the newest published release, even from a cached page.
 */
export default function DownloadDialog() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const downloads = useDownloads();
  useEffect(() => {
    const show = () => {
      setOpen(true);
      ref.current?.showModal();
    };
    window.addEventListener("h360:downloads", show);
    return () => window.removeEventListener("h360:downloads", show);
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="download-title"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      {open && (
        <div className="dialog-body download-body">
          <header>
            <h2 id="download-title">Download Hissab 360</h2>
            <form method="dialog">
              <button aria-label="Close downloads">×</button>
            </form>
          </header>
          <ul className="download-list">
            {PLATFORMS.map(([key, name, note]) => {
              const r = downloads?.[key];
              const ready = downloads ? !!r : true;
              const meta = r
                ? [`Version ${r.version}`, formatSize(r.file_size)].filter(Boolean).join(" · ")
                : downloads
                  ? "Coming soon"
                  : "Latest version";
              return (
                <li key={key}>
                  <div>
                    <h3>{name}</h3>
                    <p>{note}</p>
                    <small>{meta}</small>
                  </div>
                  {ready ? (
                    <Action href={downloadUrl(key)} rel="nofollow">
                      Download for {name}
                    </Action>
                  ) : (
                    <Action variant="white" disabled>
                      Not available yet
                    </Action>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </dialog>
  );
}
