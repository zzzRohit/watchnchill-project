"use client";

import Script from "next/script";

export function UmamiAnalytics() {
  const WEBSITE_ID = "a6ee2fc9-44fa-47d9-bf66-f794b3e71582";
  const SCRIPT_SRC = "https://cloud.umami.is/script.js";

  return (
    <Script
      src={SCRIPT_SRC}
      data-website-id={WEBSITE_ID}
      strategy="afterInteractive"
    />
  );
}


